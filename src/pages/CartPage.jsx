import { useContext } from "react";
import { CartContext } from "../context/CartContext";
import { Button } from "primereact/button";
import { Card } from "primereact/card";

export default function CartPage() {
  const { cart, removeFromCart, clearCart } = useContext(CartContext);

  const total = cart.reduce((sum, item) => sum + Number(item.price), 0);

  if (cart.length === 0) {
    return <h3>Seu carrinho está vazio 🛒</h3>;
  }

  return (
    <div>
      <h2>Carrinho</h2>

      <div className="grid">
        {cart.map((item) => (
          <div key={item.id} className="col-12 md:col-6">
            <Card title={item.title} subTitle={`$ ${item.price}`}>
              <Button
                label="Remover"
                icon="pi pi-trash"
                className="p-button-danger mt-2"
                onClick={() => removeFromCart(item.id)}
              />
            </Card>
          </div>
        ))}
      </div>

      <h3 className="mt-4">Total: $ {total.toFixed(2)}</h3>

      <Button
        label="Limpar Carrinho"
        icon="pi pi-times"
        className="p-button-warning mt-2"
        onClick={clearCart}
      />
    </div>
  );
}
