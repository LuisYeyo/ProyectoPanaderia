interface ProductStatsProps {
  totalProducts: number;
  averagePrice: number;
}

export function ProductStats({ totalProducts, averagePrice }: ProductStatsProps) {
  return (
    <section className="stats">
      <div className="stat-card">
        <span>Total de productos</span>
        <strong>{totalProducts}</strong>
      </div>

      <div className="stat-card">
        <span>Precio promedio</span>
        <strong>${averagePrice.toFixed(2)}</strong>
      </div>
    </section>
  );
}