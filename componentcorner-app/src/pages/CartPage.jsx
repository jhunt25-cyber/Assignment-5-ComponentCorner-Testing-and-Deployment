import CartItem from "../components/CartItem";

function CartPage({ cart, removeFromCart }) {
  const cartTotal = cart.reduce(
    (total, product) => total + product.price,
    0
  );

  return (
    <main className="cart-page">
      <h1>Shopping Cart</h1>

      {cart.length === 0 ? (
        <p>Your cart is empty. Start shopping!</p>
      ) : (
        <>
          {cart.map((product) => (
            <CartItem
              key={product.id}
              product={product}
              onRemove={removeFromCart}
            />
          ))}

          <h2>Total: ${cartTotal.toFixed(2)}</h2>
        </>
      )}
    </main>
  );
}

export default CartPage;