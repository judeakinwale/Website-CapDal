"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import Filter, { FilterField } from "@/components/sp/shared/Filter";
import CustomTable, {
  CustomTableProps,
  TableColumn,
} from "@/components/sp/shared/Table";
import { useDeleteItem, useGetItems } from "@/hooks";
import { defaultNavLinks } from "@/sample-data";
import { NavLink, NavLinkContentDisplay } from "@/types/links";
import { confirmDelete, errorAlert, successAlert } from "@/utils/alert";
import { getTableActions, TableActionConfig } from "@/utils/table";
import { navLinkColumns } from "./columns";
import CustomSheet from "@/components/common/custom-sheet";
import { AdminButton } from "@/components/common/admin-button";
import NavLinkForm from "./nav-link-form";
import { logError } from "@/utils/fetch";
import { enumToOptions } from "./cms-form-helpers";

type TableProps = {
  relativePath?: string;
  columns?: TableColumn[];
  showFilters?: boolean;
};

const contentDisplayOptions = enumToOptions(NavLinkContentDisplay);

const NavLinkTable = ({
  relativePath = "/nav-link",
  columns = navLinkColumns,
  showFilters = true,
}: TableProps) => {
  const [filteredItems, setFilteredItems] = useState<NavLink[]>([]);
  const [showForm, setShowForm] = useState(false);
  const [isFormDisabled, setIsFormDisabled] = useState(false);
  const [selectedItem, setSelectedItem] = useState<NavLink | undefined>(
    undefined,
  );

  const { data = defaultNavLinks, refetch } =
    useGetItems<NavLink>(relativePath);
  const { mutateAsync: deleteAsync, reset } = useDeleteItem(
    relativePath,
    false,
  );

  const extraFilters: FilterField[] = useMemo(
    () => [
      {
        name: "Display",
        internalName: "contentDisplay",
        type: "select",
        defaultText: "All Displays",
        options: contentDisplayOptions,
      },
    ],
    [],
  );

  const actionsConfig: TableActionConfig = useMemo(
    () => ({
      View: {
        onClick: (rowData: NavLink) => {
          setShowForm(true);
          setIsFormDisabled(true);
          setSelectedItem(rowData);
        },
        index: 1,
        hidden: () => false,
      },
      Edit: {
        onClick: (rowData: NavLink) => {
          setShowForm(true);
          setIsFormDisabled(false);
          setSelectedItem(rowData);
        },
        index: 2,
        hidden: () => false,
      },
      Delete: {
        onClick: async (rowData: NavLink) => {
          const shouldProceed = await confirmDelete();
          if (shouldProceed) {
            deleteAsync(rowData.id)
              .then(() => successAlert("Navigation link deleted successfully"))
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
          <Filter
            items={data}
            extraFilters={extraFilters}
            setFilteredItems={setFilteredItems}
          />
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
        title={<span>Navigation Link</span>}
        content={
          <NavLinkForm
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

export default NavLinkTable;
