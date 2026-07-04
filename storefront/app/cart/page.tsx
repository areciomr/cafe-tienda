'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';

interface CartItem {
  productId: string;
  title: string;
  variant: Record<string, string>;
  modifiers: Array<{ id: string; title: string; price: number }>;
  quantity: number;
  price: number;
  total: number;
}

export default function CartPage() {
  const [cart, setCart] = useState<CartItem[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const cartData = JSON.parse(localStorage.getItem('cart') || '[]');
    setCart(cartData);
    setLoading(false);
  }, []);

  const removeItem = (index: number) => {
    const newCart = cart.filter((_, i) => i !== index);
    setCart(newCart);
    localStorage.setItem('cart', JSON.stringify(newCart));
  };

  const updateQuantity = (index: number, newQuantity: number) => {
    if (newQuantity <= 0) {
      removeItem(index);
      return;
    }
    const newCart = [...cart];
    newCart[index].quantity = newQuantity;
    newCart[index].total = newCart[index].price * newQuantity;
    setCart(newCart);
    localStorage.setItem('cart', JSON.stringify(newCart));
  };

  const calculateTotal = () => {
    return cart.reduce((sum, item) => sum + item.total, 0);
  };

  if (loading) {
    return <div className="container"><p>Cargando carrito...</p></div>;
  }

  if (cart.length === 0) {
    return (
      <div className="container">
        <div className="cart-empty">
          <h1>Tu carrito está vacío</h1>
          <p style={{ marginTop: '20px', marginBottom: '20px', color: '#666' }}>
            Comienza a agregar productos a tu carrito
          </p>
          <Link href="/products" className="btn btn-primary" style={{ display: 'inline-block' }}>
            Continuar Comprando
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="container">
      <h1 style={{ marginBottom: '30px', fontSize: '32px' }}>Tu Carrito</h1>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 350px', gap: '30px' }}>
        <div className="cart-items">
          {cart.map((item, index) => (
            <div key={index} className="cart-item" style={{ display: 'grid', gridTemplateColumns: '1fr auto', gap: '20px', alignItems: 'start' }}>
              <div>
                <h3 style={{ marginBottom: '5px' }}>{item.title}</h3>
                <div style={{ fontSize: '14px', color: '#666', marginBottom: '10px' }}>
                  {Object.entries(item.variant).map(([key, value]) => (
                    <div key={key}>{key}: {value}</div>
                  ))}
                  {item.modifiers.length > 0 && (
                    <div style={{ marginTop: '5px' }}>
                      <strong>Extras:</strong>
                      {item.modifiers.map(mod => (
                        <div key={mod.id}>- {mod.title} (+${mod.price.toFixed(2)})</div>
                      ))}
                    </div>
                  )}
                </div>
                <div style={{ display: 'flex', gap: '10px', alignItems: 'center' }}>
                  <button
                    onClick={() => updateQuantity(index, item.quantity - 1)}
                    style={{ padding: '5px 10px', cursor: 'pointer' }}
                  >
                    −
                  </button>
                  <input
                    type="number"
                    value={item.quantity}
                    onChange={(e) => updateQuantity(index, parseInt(e.target.value) || 1)}
                    style={{ width: '50px', padding: '5px', textAlign: 'center' }}
                  />
                  <button
                    onClick={() => updateQuantity(index, item.quantity + 1)}
                    style={{ padding: '5px 10px', cursor: 'pointer' }}
                  >
                    +
                  </button>
                </div>
              </div>
              <div style={{ textAlign: 'right' }}>
                <div style={{ fontSize: '18px', fontWeight: 'bold', color: '#27ae60', marginBottom: '10px' }}>
                  ${item.total.toFixed(2)}
                </div>
                <button
                  onClick={() => removeItem(index)}
                  style={{
                    padding: '8px 12px',
                    backgroundColor: '#e74c3c',
                    color: 'white',
                    border: 'none',
                    borderRadius: '4px',
                    cursor: 'pointer',
                  }}
                >
                  Eliminar
                </button>
              </div>
            </div>
          ))}
        </div>

        <div className="cart-summary">
          <h2 style={{ marginBottom: '20px' }}>Resumen</h2>
          <div style={{ marginBottom: '10px', display: 'flex', justifyContent: 'space-between' }}>
            <span>Subtotal:</span>
            <span>${calculateTotal().toFixed(2)}</span>
          </div>
          <div style={{ marginBottom: '10px', display: 'flex', justifyContent: 'space-between' }}>
            <span>Impuestos (16%):</span>
            <span>${(calculateTotal() * 0.16).toFixed(2)}</span>
          </div>
          <div style={{ marginBottom: '20px', paddingTop: '10px', borderTop: '1px solid #ddd', display: 'flex', justifyContent: 'space-between', fontWeight: 'bold', fontSize: '18px' }}>
            <span>Total:</span>
            <span>${(calculateTotal() * 1.16).toFixed(2)}</span>
          </div>
          <button className="btn btn-primary" style={{ padding: '12px' }}>
            Proceder al Pago
          </button>
          <Link href="/products" className="btn" style={{ padding: '12px', marginTop: '10px', display: 'block', textAlign: 'center', textDecoration: 'none' }}>
            Continuar Comprando
          </Link>
        </div>
      </div>
    </div>
  );
}
