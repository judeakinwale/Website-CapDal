"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import Filter from "@/components/sp/shared/Filter";
import CustomTable, {
  CustomTableProps,
  TableColumn,
} from "@/components/sp/shared/Table";
import { useDeleteItem, useGetItems } from "@/hooks";
import { Inquiry } from "@/types/inquiry";
import { confirmDelete, errorAlert, successAlert } from "@/utils/alert";
import { getTableActions, TableActionConfig } from "@/utils/table";
import { inquiryColumns } from "./columns";
import CustomSheet from "@/components/common/custom-sheet";
import { AdminButton } from "@/components/common/admin-button";
import InquiryForm from "./inquiry-form";
import { logError } from "@/utils/fetch";

type TableProps = {
  relativePath?: string;
  columns?: TableColumn[];
  showFilters?: boolean;
  simpleView?: boolean;
};

const InquiryTable = ({
  relativePath = "/inquiry",
  columns = inquiryColumns,
  showFilters = true,
  simpleView = false,
}: TableProps) => {
  const [filteredItems, setFilteredItems] = useState<Inquiry[]>([]);
  const [showForm, setShowForm] = useState(false);
  const [isFormDisabled, setIsFormDisabled] = useState(false);
  const [selectedItem, setSelectedItem] = useState<Inquiry | undefined>(
    undefined,
  );

  const { data = [], refetch } = useGetItems<Inquiry>(relativePath);
  const { mutateAsync: deleteAsync, reset } = useDeleteItem(
    relativePath,
    false,
  );

  const actionsConfig: TableActionConfig = useMemo(
    () => ({
      View: {
        onClick: (rowData: Inquiry) => {
          setShowForm(true);
          setIsFormDisabled(true);
          setSelectedItem(rowData);
        },
        index: 1,
        hidden: () => false,
      },
      Edit: {
        onClick: (rowData: Inquiry) => {
          setShowForm(true);
          setIsFormDisabled(false);
          setSelectedItem(rowData);
        },
        index: 2,
        hidden: () => simpleView || false,
      },
      Delete: {
        onClick: async (rowData: Inquiry) => {
          const shouldProceed = await confirmDelete();
          if (shouldProceed) {
            deleteAsync(rowData.id)
              .then(() => successAlert("Inquiry deleted successfully"))
              .catch(errorAlert)
              .finally(() => reset());
          }
        },
        index: 3,
        hidden: () => simpleView || false,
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
        {!simpleView && (
          <div className="flex items-center justify-end gap-8">
            <AdminButton variant="primary" onClick={openForm}>
              Create
            </AdminButton>
          </div>
        )}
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
        title={<span>Inquiry</span>}
        content={
          <InquiryForm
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

export default InquiryTable;
