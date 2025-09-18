export default function Cart({ cart, updateCart }) {
  const totalPrice = cart.reduce((acc, item) => acc + item.price * item.quantity, 0);

  const increment = (id) => {
    updateCart(cart.map(item => item.id === id ? { ...item, quantity: item.quantity + 1 } : item));
  };

  const decrement = (id) => {
    updateCart(
      cart
        .map(item => item.id === id ? { ...item, quantity: item.quantity - 1 } : item)
        .filter(item => item.quantity > 0)
    );
  };

  const removeItem = (id) => {
    updateCart(cart.filter(item => item.id !== id));
  };

  return (
    <div className="border-t pt-4 mt-6">
      <h2 className="text-2xl font-bold mb-4">Cart</h2>
      {cart.length === 0 ? (
        <p>No items in cart.</p>
      ) : (
        <ul className="space-y-2">
          {cart.map((item) => (
            <li key={item.id} className="flex justify-between items-center border p-2 rounded">
              <div>
                <p className="font-semibold">{item.name}</p>
                <p className="text-gray-600">Price: ${item.price}</p>
                <p className="text-gray-600">Quantity: {item.quantity}</p>
              </div>
              <div className="flex gap-2">
                <button
                  onClick={() => increment(item.id)}
                  className="bg-green-500 text-white px-2 rounded hover:bg-green-600"
                >
                  +
                </button>
                <button
                  onClick={() => decrement(item.id)}
                  className="bg-yellow-500 text-white px-2 rounded hover:bg-yellow-600"
                >
                  -
                </button>
                <button
                  onClick={() => removeItem(item.id)}
                  className="bg-red-500 text-white px-2 rounded hover:bg-red-600"
                >
                  Remove
                </button>
              </div>
            </li>
          ))}
        </ul>
      )}
      <p className="mt-4 font-bold text-xl">Total: ${totalPrice}</p>
    </div>
  );
}
