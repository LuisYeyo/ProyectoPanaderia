import type { Product } from "../types/Product";

interface ProductCardProps {
  product: Product;
  onEdit: (product: Product) => void;
  onDelete: (id: number) => void;
}

export function ProductCard({ product, onEdit, onDelete }: ProductCardProps) {
  return (
    <article className="product-card">
      <div className="product-card-header">
        <h3>{product.nombre}</h3>
        <span>{product.categoria}</span>
      </div>

      <p>{product.descripcion || "Sin descripción."}</p>

      <strong className="price">${Number(product.precio).toFixed(2)}</strong>

      <div className="card-buttons">
        <button onClick={() => onEdit(product)}>Editar</button>
        <button className="delete-button" onClick={() => onDelete(product.id)}>
          Eliminar
        </button>
      </div>
    </article>
  );
}