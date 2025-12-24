import { useContext } from "react";
import { CartContext } from "../context/CartContext";
import { Card } from "primereact/card";
import { Button } from "primereact/button";

export default function ProductCard({ product }) {
  const { addToCart } = useContext(CartContext);

  const header = (
    <div
      className="flex justify-content-center align-items-center"
      style={{ height: "180px" }}
    >
      <img
        src={product.image}
        alt={product.title}
        style={{
          maxHeight: "160px",
          maxWidth: "100%",
          objectFit: "contain",
        }}
      />
    </div>
  );

  return (
    <Card
      header={header}
      className="h-full flex flex-column"
    >
      {/* TÍTULO */}
      <h4
        className="mb-2"
        style={{
          overflow: "hidden",
          display: "-webkit-box",
          WebkitLineClamp: 2,
          WebkitBoxOrient: "vertical",
          minHeight: "3em",
        }}
      >
        {product.title}
      </h4>

      {/* PREÇO */}
      <strong className="mb-2">$ {product.price}</strong>

      {/* DESCRIÇÃO */}
      <p
        className="text-sm mb-3"
        style={{
          overflow: "hidden",
          display: "-webkit-box",
          WebkitLineClamp: 3,
          WebkitBoxOrient: "vertical",
          minHeight: "4.5em",
        }}
      >
        {product.description}
      </p>

      {/* BOTÃO FIXO EMBAIXO */}
      <div className="mt-auto">
        <Button
          label="Adicionar"
          icon="pi pi-shopping-cart"
          className="w-full"
          onClick={() => addToCart(product)}
        />
      </div>
    </Card>
  );
}
