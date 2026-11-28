import { format } from "date-fns";

export function formatDate(value: string | Date, pattern = "PPp"): string {
  return format(new Date(value), pattern);
}
