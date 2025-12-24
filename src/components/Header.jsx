import { useContext } from "react";
import { CartContext } from "../context/CartContext";
import { Button } from "primereact/button";
import { Badge } from "primereact/badge";
import { useNavigate } from "react-router-dom";

export default function Header() {
  const { cart } = useContext(CartContext);
  const navigate = useNavigate();

  return (
    <div className="flex justify-content-between align-items-center mb-4">
      <h2>🛒 Loja Virtual</h2>

      <Button
        icon="pi pi-shopping-cart"
        label="Carrinho"
        className="p-button-outlined"
        onClick={() => navigate("/cart")}
      >
        <Badge value={cart.length} severity="info" className="ml-2" />
      </Button>
    </div>
  );
}
