import type { ProductCategory } from "../types/Product";

interface ProductFiltersProps {
  search: string;
  categoryFilter: ProductCategory | "todas";
  sortOption: string;
  onSearchChange: (value: string) => void;
  onCategoryChange: (value: ProductCategory | "todas") => void;
  onSortChange: (value: "nombre-az" | "precio-asc" | "precio-desc") => void;
}

export function ProductFilters({
  search,
  categoryFilter,
  sortOption,
  onSearchChange,
  onCategoryChange,
  onSortChange,
}: ProductFiltersProps) {
  return (
    <section className="filters">
      <div>
        <label>Buscar por nombre</label>
        <input
          type="text"
          value={search}
          onChange={(event) => onSearchChange(event.target.value)}
          placeholder="Buscar producto..."
        />
      </div>

      <div>
        <label>Filtrar por categoría</label>
        <select
          value={categoryFilter}
          onChange={(event) =>
            onCategoryChange(event.target.value as ProductCategory | "todas")
          }
        >
          <option value="todas">Todas</option>
          <option value="pan">Pan</option>
          <option value="pastel">Pastel</option>
          <option value="galletas">Galletas</option>
          <option value="bebida">Bebida</option>
        </select>
      </div>

      <div>
        <label>Ordenar</label>
        <select
          value={sortOption}
          onChange={(event) =>
            onSortChange(event.target.value as "nombre-az" | "precio-asc" | "precio-desc")
          }
        >
          <option value="nombre-az">Nombre A-Z</option>
          <option value="precio-asc">Precio menor a mayor</option>
          <option value="precio-desc">Precio mayor a menor</option>
        </select>
      </div>
    </section>
  );
}