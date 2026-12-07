export const splitTitle = (text: string): string[] => {
  // split text by special characters like , & : ;
  const reg = /[,&:;]/i;
  return text?.split(reg);
};

export const joinTitle = (text: string[]): string => {
  // join text with "&"
  return text?.join(" & ");
};

export const truncateText = (
  text: string,
  length: number = 100,
  type: "inc" | "exc" = "exc", // should the ... be included in the final length
): string => {
  const _length = type === "inc" ? length - 3 : length;
  if (text.length > length) {
    return text.slice(0, _length) + "...";
  }
  return text;
};
