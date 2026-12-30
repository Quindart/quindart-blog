// A fixed time zone, so the server and the browser write the same date.
const format = new Intl.DateTimeFormat("en-GB", {
  day: "2-digit",
  month: "short",
  year: "numeric",
  timeZone: "Asia/Ho_Chi_Minh",
});

export const formatDate = (date: Date) => format.format(date);
