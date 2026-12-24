export const PROJECT_PAGE_SIZE = 6;

export function nextProjectLimit(current: number, total: number) {
  return Math.min(current + PROJECT_PAGE_SIZE, total);
}
