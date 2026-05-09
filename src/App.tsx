import { ProductFilters } from "./components/ProductFilters"
import { ProductForm } from "./components/ProductForm"
import { ProductList } from "./components/ProductList"
import { ProductStats } from "./components/ProductStats"
import { useProducts } from "./hooks/useProducts"
import "./styles/App.css"

function App() {
  const {
    filteredProducts,
    editingProduct,
    search,
    categoryFilter,
    sortOption,
    totalProducts,
    averagePrice,
    loading,
    error,
    setSearch,
    setCategoryFilter,
    setSortOption,
    setEditingProduct,
    addProduct,
    updateProduct,
    deleteProduct,
  } = useProducts();

  return (
    <main className="app">
      <header className="hero">
        <div>
          <p className="tag">Sistema de gestión conectado a Supabase</p>
          <h1>Panadería Luigi's Bakery</h1>
          <p>
            Aplicación web para administrar productos de panadería artesanal,
            con CRUD, búsqueda, filtros, ordenamiento y estadísticas de precios.
          </p>
        </div>
      </header>

      {error && <p className="error-message">{error}</p>}

      <ProductStats totalProducts={totalProducts} averagePrice={averagePrice} />

      <section className="layout">
        <ProductForm
          editingProduct={editingProduct}
          onAddProduct={addProduct}
          onUpdateProduct={updateProduct}
          onCancelEdit={() => setEditingProduct(null)}
        />

        <div className="products-section">
          <ProductFilters
            search={search}
            categoryFilter={categoryFilter}
            sortOption={sortOption}
            onSearchChange={setSearch}
            onCategoryChange={setCategoryFilter}
            onSortChange={setSortOption}
          />

          {loading ? (
            <p className="empty-message">Cargando productos...</p>
          ) : (
            <ProductList
              products={filteredProducts}
              onEdit={setEditingProduct}
              onDelete={deleteProduct}
            />
          )}
        </div>
      </section>
    </main>
  );
}

export default App;