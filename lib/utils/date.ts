export function formatDate(date: Date | string) {
  return new Date(date).toLocaleDateString("en-IN");
}

export function formatDateTime(date: Date | string) {
  return new Date(date).toLocaleString("en-IN");
}