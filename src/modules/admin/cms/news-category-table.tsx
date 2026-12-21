"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import Filter from "@/components/sp/shared/Filter";
import CustomTable, {
  CustomTableProps,
  TableColumn,
} from "@/components/sp/shared/Table";
import { useDeleteItem, useGetItems } from "@/hooks";
import { defaultNewsCategories } from "@/sample-data";
import { NewsCategory } from "@/types/news";
import { confirmDelete, errorAlert, successAlert } from "@/utils/alert";
import { getTableActions, TableActionConfig } from "@/utils/table";
import { newsCategoryColumns } from "./columns";
import CustomSheet from "@/components/common/custom-sheet";
import { AdminButton } from "@/components/common/admin-button";
import NewsCategoryForm from "./news-category-form";
import { logError } from "@/utils/fetch";

type TableProps = {
  relativePath?: string;
  columns?: TableColumn[];
  showFilters?: boolean;
};

const NewsCategoryTable = ({
  relativePath = "/news-category",
  columns = newsCategoryColumns,
  showFilters = true,
}: TableProps) => {
  const [filteredItems, setFilteredItems] = useState<NewsCategory[]>([]);
  const [showForm, setShowForm] = useState(false);
  const [isFormDisabled, setIsFormDisabled] = useState(false);
  const [selectedItem, setSelectedItem] = useState<NewsCategory | undefined>(
    undefined,
  );

  const { data = defaultNewsCategories, refetch } =
    useGetItems<NewsCategory>(relativePath);
  const { mutateAsync: deleteAsync, reset } = useDeleteItem(
    relativePath,
    false,
  );

  const actionsConfig: TableActionConfig = useMemo(
    () => ({
      View: {
        onClick: (rowData: NewsCategory) => {
          setShowForm(true);
          setIsFormDisabled(true);
          setSelectedItem(rowData);
        },
        index: 1,
        hidden: () => false,
      },
      Edit: {
        onClick: (rowData: NewsCategory) => {
          setShowForm(true);
          setIsFormDisabled(false);
          setSelectedItem(rowData);
        },
        index: 2,
        hidden: () => false,
      },
      Delete: {
        onClick: async (rowData: NewsCategory) => {
          const shouldProceed = await confirmDelete();
          if (shouldProceed) {
            deleteAsync(rowData.id)
              .then(() => successAlert("News category deleted successfully"))
              .catch(errorAlert)
              .finally(() => reset());
          }
        },
        index: 3,
        hidden: () => false,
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
    setSelectedItem(undefined);
    setIsFormDisabled(false);
    setShowForm(true);
  }, []);

  const closeForm = useCallback(() => {
    setSelectedItem(undefined);
    setIsFormDisabled(false);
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
          <Filter items={data} setFilteredItems={setFilteredItems} />
        )}

        <CustomTable
          columns={columns}
          data={filteredItems}
          selectID="id"
          actions={actions}
          reverseAction={true}
          actionsStyle="icons"
        />
      </div>

      <CustomSheet
        open={showForm}
        onOpenChange={toggleForm}
        title={<span>News Category</span>}
        content={
          <NewsCategoryForm
            relativePath={relativePath}
            existingData={selectedItem}
            disabled={isFormDisabled}
            onSuccess={closeForm}
          />
        }
      />
    </div>
  );
};

export default NewsCategoryTable;
