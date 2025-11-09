import React, { useContext, useState } from 'react';
import { CartContext } from '../context/CartContext.jsx';
import CartItem from '../components/CartItem.jsx';
import emailjs from 'emailjs-com';

const Cart = () => {
  const { cart, totalPrice, clearCart } = useContext(CartContext);
  const [checkoutForm, setCheckoutForm] = useState({ name: '', email: '', address: '' });
  const [checkoutSuccess, setCheckoutSuccess] = useState(false);
  const [errors, setErrors] = useState({});

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setCheckoutForm({ ...checkoutForm, [name]: value });
    setErrors({ ...errors, [name]: '' });
  };

  const validateForm = () => {
    const newErrors = {};
    if (!checkoutForm.name.trim()) newErrors.name = 'Name is required';
    if (!checkoutForm.email.trim()) newErrors.email = 'Email is required';
    else if (!/\S+@\S+\.\S+/.test(checkoutForm.email)) newErrors.email = 'Invalid email';
    if (!checkoutForm.address.trim()) newErrors.address = 'Address is required';
    return newErrors;
  };

  const handleCheckout = () => {
    const formErrors = validateForm();
    if (Object.keys(formErrors).length > 0) {
      setErrors(formErrors);
      return;
    }

    // Send confirmation email using EmailJS
    emailjs
      .send(
        'service_yhqkxxl', // Replace with your EmailJS Service ID
        'template_72c6mv6', // Replace with your EmailJS Template ID
        {
          name: checkoutForm.name,
          email: checkoutForm.email,
          total: totalPrice,
        },
        '1e-lCG8amcKzmPA9q' // Replace with your EmailJS Public Key
      )
      .then(() => console.log('Email sent!'))
      .catch((err) => console.error('Email failed:', err));

    setCheckoutSuccess(true);
    clearCart();
  };

  if (checkoutSuccess) {
    return (
      <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '2rem', textAlign: 'center' }}>
        <h1 style={{ fontSize: '2rem' }}>Checkout Complete</h1>
        <p>Thank you, {checkoutForm.name}, for your purchase!</p>
        <p>Confirmation sent to {checkoutForm.email}.</p>
      </div>
    );
  }

  if (cart.length === 0) {
    return <h2 style={{ textAlign: 'center', padding: '2rem' }}>Your cart is empty</h2>;
  }

  return (
    <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '1rem' }}>
      <h1 style={{ fontSize: '2rem' }}>Shopping Cart</h1>
      {cart.map(item => <CartItem key={item.id} item={item} />)}
      <h2 style={{ fontSize: '1.5rem', marginTop: '1rem' }}>Total: ${totalPrice}</h2>
      <h3 style={{ fontSize: '1.5rem', marginTop: '2rem' }}>Checkout</h3>
      <div style={{ marginTop: '1rem' }}>
        <div style={{ marginBottom: '1rem' }}>
          <label style={{ display: 'block', marginBottom: '0.5rem' }}>Name</label>
          <input
            type="text"
            name="name"
            value={checkoutForm.name}
            onChange={handleInputChange}
            style={{ padding: '0.5rem', width: '100%', maxWidth: '400px' }}
          />
          {errors.name && <p style={{ color: '#dc3545', fontSize: '0.9rem' }}>{errors.name}</p>}
        </div>
        <div style={{ marginBottom: '1rem' }}>
          <label style={{ display: 'block', marginBottom: '0.5rem' }}>Email</label>
          <input
            type="email"
            name="email"
            value={checkoutForm.email}
            onChange={handleInputChange}
            style={{ padding: '0.5rem', width: '100%', maxWidth: '400px' }}
          />
          {errors.email && <p style={{ color: '#dc3545', fontSize: '0.9rem' }}>{errors.email}</p>}
        </div>
        <div style={{ marginBottom: '1rem' }}>
          <label style={{ display: 'block', marginBottom: '0.5rem' }}>Address</label>
          <input
            type="text"
            name="address"
            value={checkoutForm.address}
            onChange={handleInputChange}
            style={{ padding: '0.5rem', width: '100%', maxWidth: '400px' }}
          />
          {errors.address && <p style={{ color: '#dc3545', fontSize: '0.9rem' }}>{errors.address}</p>}
        </div>
        <button
          onClick={handleCheckout}
          style={{
            padding: '0.5rem 1rem',
            backgroundColor: '#007bff',
            color: '#fff',
            border: 'none',
            cursor: 'pointer',
          }}
        >
          Complete Purchase
        </button>
      </div>
    </div>
  );
};

export default Cart;