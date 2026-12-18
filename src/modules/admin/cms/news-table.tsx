import Filter, { FilterField } from "@/components/sp/shared/Filter";
import CustomTable, {
  CustomTableProps,
  TableColumn,
} from "@/components/sp/shared/Table";
import { useDeleteItem, useGetItems } from "@/hooks";
import {
  defaultNews,
  defaultNewsCategories,
  defaultNewsTags,
} from "@/sample-data";
import { News, NewsCategory, NewsTag } from "@/types/news";
import { confirmDelete, errorAlert, successAlert } from "@/utils/alert";
import { getOptionsFromItems } from "@/utils/data";
import { getTableActions, TableActionConfig } from "@/utils/table";
import { useCallback, useEffect, useMemo, useState } from "react";
import { newsColumns } from "./columns";
import CustomSheet from "@/components/common/custom-sheet";
import { AdminButton } from "@/components/common/admin-button";
import NewsForm from "./news-form";
import { logError } from "@/utils/fetch";

type FormProps = {
  relativePath?: string;
  columns?: TableColumn[];
  showFilters?: boolean;
};

const NewsTable = ({
  relativePath = "/news",
  columns = newsColumns,
  showFilters = true,
}: FormProps) => {
  const [filteredItems, setFilteredItems] = useState<News[]>([]);

  const [showForm, setShowForm] = useState(false);
  const [isFormDisbled, setIsFormDisbled] = useState(false);
  const [selectedNews, setSelectedNews] = useState<News | undefined>(undefined);

  const {
    data = defaultNews,
    isFetching,
    refetch,
  } = useGetItems<News>(relativePath);
  // -----
  const { data: categories = defaultNewsCategories } =
    useGetItems<NewsCategory>("/news-category");
  const { data: tags = defaultNewsTags } = useGetItems<NewsTag>("/news-tag");
  // -----
  const { mutateAsync: deleteAsync, reset } = useDeleteItem(
    relativePath,
    false,
  );

  const extraFilters: FilterField[] = useMemo(
    () => [
      {
        name: "Category",
        internalName: "category",
        type: "select",
        defaultText: "All Categories",

        options: getOptionsFromItems(categories),
      },
      {
        name: "Tag",
        internalName: "tag",
        type: "select",
        defaultText: "All Tags",
        options: getOptionsFromItems(tags),
      },
      {
        name: "Published At",
        internalName: "publishedAt",
        type: "date",
        // defaultText: "All Tags",
        // options: getOptionsFromItems(tags),
      },
    ],
    [categories, tags],
  );

  const canNotView = (item: News) => false;
  const canNotEdit = (item: News) => false;
  const canNotDelete = (item: News) => false;

  const actionsConfig: TableActionConfig = useMemo(
    () => ({
      View: {
        onClick: (rowData: News) => {
          setShowForm(true);
          setIsFormDisbled(true);
          setSelectedNews(rowData);
        },
        index: 1,
        hidden: canNotView,
      },
      Edit: {
        onClick: (rowData: News) => {
          setShowForm(true);
          setIsFormDisbled(false);
          setSelectedNews(rowData);
        },
        index: 2,
        hidden: canNotEdit,
      },
      Delete: {
        onClick: async (rowData: News) => {
          const shouldProceed = await confirmDelete();
          if (shouldProceed) {
            deleteAsync(rowData.id)
              .then(() => successAlert("Logistics entry deleted successfully"))
              .catch(errorAlert)
              .finally(() => reset());
          }
        },
        index: 3,
        hidden: canNotDelete,
      },
    }),
    [deleteAsync, reset],
  );

  const actions: CustomTableProps["actions"] = useCallback(
    (_: any) => getTableActions([], actionsConfig),
    [actionsConfig],
  );

  useEffect(() => {
    if (!data.length) return;
    setFilteredItems(data);
  }, [data]);

  const toggleForm = useCallback(() => {
    setShowForm((prev) => !prev);
  }, []);

  const openForm = useCallback(() => {
    setSelectedNews(undefined);
    setIsFormDisbled(false);
    setShowForm(true);
  }, []);

  const closeForm = useCallback(() => {
    setSelectedNews(undefined);
    setIsFormDisbled(false);
    setShowForm(false);
    refetch().catch(logError);
  }, []);

  return (
    <div>
      <div className="flex flex-col gap-4 bg-white p-8 animate-slide-up">
        <div className="flex items-center justify-end gap-8">
          <AdminButton variant="primary" onClick={openForm}>
            Create
          </AdminButton>
        </div>

        {showFilters && (
          <Filter
            items={data}
            extraFilters={extraFilters}
            setFilteredItems={setFilteredItems}
          />
        )}

        {/* table */}
        <CustomTable
          columns={columns}
          data={filteredItems}
          // paperOrientation="landscape"
          // paperSize="a0"
          selectID="id"
          actions={actions}
          reverseAction={true}
          actionsStyle="icons"
          // filter={
          //   showFilters && (
          //     <Filter
          //       items={data}
          //       extraFilters={extraFilters}
          //       setFilteredItems={setFilteredItems}
          //     />
          //   )
          // }
        />
      </div>

      {/* sheet containing form */}
      <CustomSheet
        open={showForm}
        onOpenChange={toggleForm}
        title={<span>News</span>}
        content={
          <>
            <NewsForm
              relativePath={relativePath}
              existingData={selectedNews}
              disabled={isFormDisbled}
              onSuccess={closeForm}
            />
          </>
        }
      />
    </div>
  );
};

export default NewsTable;
