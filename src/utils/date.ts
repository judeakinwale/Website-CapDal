export function formatDateToLocale(
  dateString: string,
  includeTime?: boolean,
): string {
  if (!dateString) return "";
  if (includeTime) return new Date(dateString).toLocaleString();
  return new Date(dateString).toLocaleDateString();
}

export const formatDateToWords = (
  dateString?: string | Date,
  fullDate: boolean = false,
  options?: Intl.DateTimeFormatOptions,
): string => {
  if (!dateString) return "";
  return new Date(dateString)?.toLocaleString("en-NG", {
    day: fullDate ? "numeric" : "2-digit",
    month: fullDate ? "long" : "short",
    year: fullDate ? "numeric" : "2-digit",
    hour12: true,
    hour: "numeric",
    minute: "numeric",
    ...options,
  });
};

// return time as a string of the form 10 mins ago, 2 hrs ago, 3 days ago
export const getTimeSince = (date: string | Date): string => {
  if (!date) return "N/A";

  const now = new Date();
  const past = new Date(date);
  const diffMs = now.getTime() - past.getTime();

  const seconds = Math.floor(diffMs / 1000);
  if (seconds < 60) return `${seconds} sec${seconds !== 1 ? "s" : ""} ago`;

  const minutes = Math.floor(seconds / 60);
  if (minutes < 60) return `${minutes} min${minutes !== 1 ? "s" : ""} ago`;

  const hours = Math.floor(minutes / 60);
  if (hours < 24) return `${hours} hr${hours !== 1 ? "s" : ""} ago`;

  const days = Math.floor(hours / 24);
  if (days < 30) return `${days} day${days !== 1 ? "s" : ""} ago`;

  const months = Math.floor(days / 30);
  if (months < 12) return `${months} month${months !== 1 ? "s" : ""} ago`;

  const years = Math.floor(months / 12);
  return `${years} year${years !== 1 ? "s" : ""} ago`;
};

export const monthMap: Record<number, string> = {
  0: "January",
  1: "February",
  2: "March",
  3: "April",
  4: "May",
  5: "June",
  6: "July",
  7: "August",
  8: "September",
  9: "October",
  10: "November",
  11: "December",
};
