import React, { useContext } from 'react';
import { CartContext } from '../context/CartContext.jsx';

const CartItem = ({ item }) => {
  const { removeFromCart, updateQuantity } = useContext(CartContext);

  return (
    <div style={{ display: 'flex', alignItems: 'center', borderBottom: '1px solid #ddd', padding: '1rem' }}>
      <img src={item.thumbnail} alt={item.title} style={{ width: '50px', marginRight: '1rem' }} />
      <div>
        <h4 style={{ fontSize: '1rem' }}>{item.title}</h4>
        <p>${item.price} x {item.quantity} = ${(item.price * item.quantity).toFixed(2)}</p>
        <button onClick={() => updateQuantity(item.id, item.quantity - 1)} style={{ marginRight: '0.5rem' }}>-</button>
        <span>{item.quantity}</span>
        <button onClick={() => updateQuantity(item.id, item.quantity + 1)} style={{ marginLeft: '0.5rem', marginRight: '0.5rem' }}>+</button>
        <button onClick={() => removeFromCart(item.id)} style={{ color: '#dc3545' }}>Remove</button>
      </div>
    </div>
  );
};

export default CartItem;