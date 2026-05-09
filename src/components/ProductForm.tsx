import { useEffect, useState } from "react"
import type { Product, ProductFormData } from "../types/Product"

interface ProductFormProps {
  editingProduct: Product | null;
  onAddProduct: (formData: ProductFormData) => void;
  onUpdateProduct: (formData: ProductFormData) => void;
  onCancelEdit: () => void;
}

const emptyForm: ProductFormData = {
  nombre: "",
  descripcion: "",
  precio: "",
  categoria: "pan",
};

export function ProductForm({
  editingProduct,
  onAddProduct,
  onUpdateProduct,
  onCancelEdit,
}: ProductFormProps) {
  const [formData, setFormData] = useState<ProductFormData>(emptyForm);
  const [error, setError] = useState("");

  useEffect(() => {
    if (editingProduct) {
      setFormData({
        nombre: editingProduct.nombre,
        descripcion: editingProduct.descripcion || "",
        precio: String(editingProduct.precio),
        categoria: editingProduct.categoria,
      });
    } else {
      setFormData(emptyForm);
    }
  }, [editingProduct]);

  const handleChange = (
    event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    const { name, value } = event.target;

    setFormData({
      ...formData,
      [name]: value,
    });
  };

  const validateForm = () => {
    if (formData.nombre.trim() === "") {
      return "El nombre del producto es obligatorio.";
    }

    if (Number(formData.precio) <= 0 || formData.precio === "") {
      return "El precio debe ser mayor que 0.";
    }

    return "";
  };

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const validationError = validateForm();

    if (validationError) {
      setError(validationError);
      return;
    }

    if (editingProduct) {
      onUpdateProduct(formData);
    } else {
      onAddProduct(formData);
    }

    setFormData(emptyForm);
    setError("");
  };

  return (
    <form className="product-form" onSubmit={handleSubmit}>
      <h2>{editingProduct ? "Editar producto" : "Agregar producto"}</h2>

      {error && <p className="error-message">{error}</p>}

      <label>
        Nombre del producto
        <input
          type="text"
          name="nombre"
          value={formData.nombre}
          onChange={handleChange}
          placeholder="Ej. Concha, pastel, café..."
        />
      </label>

      <label>
        Descripción
        <textarea
          name="descripcion"
          value={formData.descripcion}
          onChange={handleChange}
          placeholder="Descripción opcional del producto"
        />
      </label>

      <label>
        Precio
        <input
          type="number"
          name="precio"
          value={formData.precio}
          onChange={handleChange}
          placeholder="Ej. 25"
          min="1"
          step="0.01"
        />
      </label>

      <label>
        Categoría
        <select name="categoria" value={formData.categoria} onChange={handleChange}>
          <option value="pan">Pan</option>
          <option value="pastel">Pastel</option>
          <option value="galletas">Galletas</option>
          <option value="bebida">Bebida</option>
        </select>
      </label>

      <div className="form-buttons">
        <button type="submit">
          {editingProduct ? "Guardar cambios" : "Agregar producto"}
        </button>

        {editingProduct && (
          <button type="button" className="secondary-button" onClick={onCancelEdit}>
            Cancelar
          </button>
        )}
      </div>
    </form>
  );
}