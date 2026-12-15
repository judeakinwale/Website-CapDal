"use client";

import { cmsMapping } from "@/modules/admin/cms/mapping";
import NewsTable from "@/modules/admin/cms/news-table";
import { useParams } from "next/navigation";

const ViewAllClient = () => {
  const { section } = useParams();
  const cleanedSection = (Array.isArray(section) ? section[0] : section) || "";
  const data = cmsMapping[cleanedSection];

  return (
    <div>
      ViewAll section details
      {data}
      <NewsTable />
    </div>
  );
};

export default ViewAllClient;
