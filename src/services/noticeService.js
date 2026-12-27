// TODO: replace with real API/JWT/MQTT call for room-scoped notice CRUD.
export function upsert(list, notice) {
  if (notice.id) return list.map((n) => (n.id === notice.id ? notice : n));
  return [{ ...notice, id: crypto.randomUUID() }, ...list];
}
export const removeNotice = (list, id) => list.filter((n) => n.id !== id);
