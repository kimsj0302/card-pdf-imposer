export function cardInfoPairs(rows) {
  const byId = new Map(rows.map(row => [row.card_id, row]));
  return rows
    .filter(row => !row.card_id?.endsWith('_back') || !byId.has(row.card_id.slice(0, -5)))
    .map(row => ({ row, backRow: byId.get(`${row.card_id}_back`) || null }));
}
