interface Product { id: number; name: string; quantity: number; }

const products: Product[] = [
  { id: 1, name: "Товар A", quantity: 10 },
  { id: 2, name: "Товар B", quantity: 0 },
  { id: 3, name: "Товар C", quantity: 3 },
  { id: 4, name: "Товар D", quantity: 7 },
  { id: 5, name: "Товар E", quantity: 0 },
];

function WarehouseStats({ total, available, ended, low }: { total: number, available: number, ended: number, low: number }) {
  return (
    <div style={{ display: "flex", gap: 10, marginTop: 20, padding: 16, background: "white", border: "1px solid #ccc" }}>
      <div>Всего: {total}</div>
      <div>В наличии: {available}</div>
      <div>Закончились: {ended}</div>
      <div>Мало: {low}</div>
    </div>
  );
}

export function WarehouseStatsDemo() {
  const total = products.length;
  const available = products.filter(p => p.quantity > 0).length;
  const ended = products.filter(p => p.quantity === 0).length;
  const low = products.filter(p => p.quantity > 0 && p.quantity <= 5).length;

  return <WarehouseStats total={total} available={available} ended={ended} low={low} />;
}