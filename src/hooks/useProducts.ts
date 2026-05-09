import { useEffect, useMemo, useState } from "react"
import { supabase } from "../lib/supabaseClient"
import type { Product, ProductCategory, ProductFormData } from "../types/Product"

type SortOption = "nombre-az" | "precio-asc" | "precio-desc";

export function useProducts() {
  const [products, setProducts] = useState<Product[]>([]);
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);
  const [search, setSearch] = useState("");
  const [categoryFilter, setCategoryFilter] = useState<ProductCategory | "todas">("todas");
  const [sortOption, setSortOption] = useState<SortOption>("nombre-az");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const getProducts = async () => {
    setLoading(true);
    setError("");

    const { data, error } = await supabase
      .from("productos")
      .select("*")
      .order("nombre", { ascending: true });

    if (error) {
      setError("No se pudieron cargar los productos.");
      console.error(error);
    } else {
      setProducts(data || []);
    }

    setLoading(false);
  };

  const addProduct = async (formData: ProductFormData) => {
    setError("");

    const { data, error } = await supabase
      .from("productos")
      .insert({
        nombre: formData.nombre.trim(),
        descripcion: formData.descripcion.trim(),
        precio: Number(formData.precio),
        categoria: formData.categoria,
      })
      .select()
      .single();

    if (error) {
      setError("No se pudo agregar el producto.");
      console.error(error);
      return;
    }

    if (data) {
      setProducts((prevProducts) => [...prevProducts, data]);
    }
  };

  const updateProduct = async (formData: ProductFormData) => {
    if (!editingProduct) return;

    setError("");

    const { data, error } = await supabase
      .from("productos")
      .update({
        nombre: formData.nombre.trim(),
        descripcion: formData.descripcion.trim(),
        precio: Number(formData.precio),
        categoria: formData.categoria,
      })
      .eq("id", editingProduct.id)
      .select()
      .single();

    if (error) {
      setError("No se pudo actualizar el producto.");
      console.error(error);
      return;
    }

    if (data) {
      setProducts((prevProducts) =>
        prevProducts.map((product) =>
          product.id === editingProduct.id ? data : product
        )
      );
      setEditingProduct(null);
    }
  };

  const deleteProduct = async (id: number) => {
    const confirmDelete = window.confirm("¿Seguro que deseas eliminar este producto?");

    if (!confirmDelete) return;

    setError("");

    const { error } = await supabase
      .from("productos")
      .delete()
      .eq("id", id);

    if (error) {
      setError("No se pudo eliminar el producto.");
      console.error(error);
      return;
    }

    setProducts((prevProducts) => prevProducts.filter((product) => product.id !== id));
  };

  useEffect(() => {
    getProducts();
  }, []);

  const filteredProducts = useMemo(() => {
    let result = [...products];

    if (categoryFilter !== "todas") {
      result = result.filter((product) => product.categoria === categoryFilter);
    }

    if (search.trim() !== "") {
      result = result.filter((product) =>
        product.nombre.toLowerCase().includes(search.toLowerCase())
      );
    }

    if (sortOption === "nombre-az") {
      result.sort((a, b) => a.nombre.localeCompare(b.nombre));
    }

    if (sortOption === "precio-asc") {
      result.sort((a, b) => Number(a.precio) - Number(b.precio));
    }

    if (sortOption === "precio-desc") {
      result.sort((a, b) => Number(b.precio) - Number(a.precio));
    }

    return result;
  }, [products, search, categoryFilter, sortOption]);

  const totalProducts = products.length;

  const averagePrice =
    products.length === 0
      ? 0
      : products.reduce((total, product) => total + Number(product.precio), 0) /
        products.length;

  return {
    products,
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
  };
}