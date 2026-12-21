import { useGetItems } from "@/hooks";
import { DefaultLinkItem } from "@/types/default";
import { X } from "lucide-react";
import { useState } from "react";

const Announcement = () => {
  // TODO: maybe update announcements have a date range and a link or links
  const { data: announcements = [] } =
    useGetItems<DefaultLinkItem>("/announcement");

  const current = announcements.find((x) => x.isActive);

  const [showBanner, setShowBanner] = useState(false);

  if (!showBanner || !current) return <></>;

  return (
    <div className="fixed top-0 left-0 z-50 w-full flex items-center bg-primary p-1 text-white text-xs">
      {current.title}
      <X
        className="absolute top-1 right-1 w-4 h-4 cursor-pointer"
        onClick={() => setShowBanner(false)}
      />
    </div>
  );
};

export default Announcement;
