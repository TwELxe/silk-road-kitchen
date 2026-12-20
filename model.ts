export const tables = [2, 2, 4, 6, 8].map((seats, i) => ({
  seats,
  number: i + 1,
}));
export const hours = Array.from({ length: 11 }, (_, i) => 11 + i);
export type Booking = {
  id: string;
  slot: number;
  guests: number;
  table: number;
  name: string;
  phone: string;
  status: "confirmed" | "cancelled" | "requested";
  order?: {
    items: { name: string; quantity: number }[];
    total: number;
    start: number;
  };
};
export function free(slot: number, guests: number, list: Booking[]) {
  if (slot <= Date.now()) return;
  return tables.find(
    (t) =>
      t.seats >= guests &&
      !list.some(
        (b) =>
          b.status === "confirmed" && b.table === t.number && b.slot === slot,
      ),
  );
}
export function at(day: number, hour: number) {
  const date = new Date(day);
  return date.setHours(hour, 0, 0, 0);
}
export const dateLabel = (slot: number) =>
  new Date(slot).toLocaleDateString("en-US", {
    weekday: "short",
    month: "short",
    day: "numeric",
  });
export const when = (slot: number) =>
  dateLabel(slot) + " / " + new Date(slot).getHours() + ":00";
export const canOrder = (slot: number) => slot - Date.now() >= 7200000;
