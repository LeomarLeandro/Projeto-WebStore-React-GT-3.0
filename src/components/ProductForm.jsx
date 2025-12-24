import { useState } from "react";
import { InputText } from "primereact/inputtext";
import { Button } from "primereact/button";

export default function ProductForm({ onAdd, onClose }) {
  const [title, setTitle] = useState("");
  const [price, setPrice] = useState("");
  const [image, setImage] = useState("");

  function handleSubmit(e) {
    e.preventDefault();

    const newProduct = {
      id: Date.now(),
      title,
      price,
      description: "Produto adicionado manualmente",
      image,
      category: "custom"
    };

    onAdd(newProduct);
    onClose();
  }

  return (
    <form onSubmit={handleSubmit} className="p-fluid">
      <div className="field mb-3">
        <label>Nome</label>
        <InputText value={title} onChange={(e) => setTitle(e.target.value)} />
      </div>

      <div className="field mb-3">
        <label>Preço</label>
        <InputText value={price} onChange={(e) => setPrice(e.target.value)} />
      </div>

      <div className="field mb-3">
        <label>Imagem (URL)</label>
        <InputText value={image} onChange={(e) => setImage(e.target.value)} />
      </div>

      <Button label="Salvar Produto" icon="pi pi-check" />
    </form>
  );
}
