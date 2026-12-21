"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import Filter, { FilterField } from "@/components/sp/shared/Filter";
import CustomTable, {
  CustomTableProps,
  TableColumn,
} from "@/components/sp/shared/Table";
import { useDeleteItem, useGetItems } from "@/hooks";
import { defaultProjectCategories, defaultProjects } from "@/sample-data";
import { Project, ProjectCategory } from "@/types/project";
import { confirmDelete, errorAlert, successAlert } from "@/utils/alert";
import { getOptionsFromItems } from "@/utils/data";
import { getTableActions, TableActionConfig } from "@/utils/table";
import { projectColumns } from "./columns";
import CustomSheet from "@/components/common/custom-sheet";
import { AdminButton } from "@/components/common/admin-button";
import ProjectForm from "./project-form";
import { logError } from "@/utils/fetch";

type TableProps = {
  relativePath?: string;
  columns?: TableColumn[];
  showFilters?: boolean;
};

const ProjectTable = ({
  relativePath = "/project",
  columns = projectColumns,
  showFilters = true,
}: TableProps) => {
  const [filteredItems, setFilteredItems] = useState<Project[]>([]);
  const [showForm, setShowForm] = useState(false);
  const [isFormDisabled, setIsFormDisabled] = useState(false);
  const [selectedItem, setSelectedItem] = useState<Project | undefined>(
    undefined,
  );

  const { data = defaultProjects, refetch } =
    useGetItems<Project>(relativePath);
  const { data: categories = defaultProjectCategories } =
    useGetItems<ProjectCategory>("/project-category");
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
        name: "Completed At",
        internalName: "completedAt",
        type: "date",
      },
    ],
    [categories],
  );

  const actionsConfig: TableActionConfig = useMemo(
    () => ({
      View: {
        onClick: (rowData: Project) => {
          setShowForm(true);
          setIsFormDisabled(true);
          setSelectedItem(rowData);
        },
        index: 1,
        hidden: () => false,
      },
      Edit: {
        onClick: (rowData: Project) => {
          setShowForm(true);
          setIsFormDisabled(false);
          setSelectedItem(rowData);
        },
        index: 2,
        hidden: () => false,
      },
      Delete: {
        onClick: async (rowData: Project) => {
          const shouldProceed = await confirmDelete();
          if (shouldProceed) {
            deleteAsync(rowData.id)
              .then(() => successAlert("Project deleted successfully"))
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
        title={<span>Project</span>}
        content={
          <ProjectForm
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

export default ProjectTable;
