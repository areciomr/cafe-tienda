'use client';

import { useState, useEffect } from 'react';
import { Product } from '@/lib/api';

export default function ProductDetail({ params }: { params: { id: string } }) {
  const [product, setProduct] = useState<Product | null>(null);
  const [loading, setLoading] = useState(true);
  const [selectedOptions, setSelectedOptions] = useState<Record<string, string>>({});
  const [selectedModifiers, setSelectedModifiers] = useState<Set<string>>(new Set());
  const [quantity, setQuantity] = useState(1);
  const [cartMessage, setCartMessage] = useState('');

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        const res = await fetch(`${process.env.NEXT_PUBLIC_BACKEND_URL}/api/products/${params.id}`);
        if (res.ok) {
          const data = await res.json();
          setProduct(data);
          // Initialize selected options
          const initialOptions: Record<string, string> = {};
          data.options.forEach((opt: any) => {
            initialOptions[opt.title] = opt.values[0].value;
          });
          setSelectedOptions(initialOptions);
        }
      } catch (error) {
        console.error('Error fetching product:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchProduct();
  }, [params.id]);

  const handleOptionChange = (optionTitle: string, value: string) => {
    setSelectedOptions(prev => ({
      ...prev,
      [optionTitle]: value,
    }));
  };

  const handleModifierChange = (modifierId: string) => {
    const newModifiers = new Set(selectedModifiers);
    if (newModifiers.has(modifierId)) {
      newModifiers.delete(modifierId);
    } else {
      newModifiers.add(modifierId);
    }
    setSelectedModifiers(newModifiers);
  };

  const calculatePrice = () => {
    if (!product) return 0;

    const variant = product.variants.find(v =>
      Object.entries(selectedOptions).every(([key, value]) => v.options[key] === value)
    );

    let total = (variant?.price || 0) * quantity;

    // Add modifiers price
    selectedModifiers.forEach(modId => {
      const modifier = product.modifiers.find(m => m.id === modId);
      if (modifier) {
        total += modifier.price * quantity;
      }
    });

    return total;
  };

  const handleAddToCart = () => {
    const cartItem = {
      productId: product?.id,
      title: product?.title,
      variant: selectedOptions,
      modifiers: Array.from(selectedModifiers).map(id => {
        const mod = product?.modifiers.find(m => m.id === id);
        return { id, title: mod?.title, price: mod?.price };
      }),
      quantity,
      price: calculatePrice() / quantity,
      total: calculatePrice(),
    };

    // Save to localStorage
    const cart = JSON.parse(localStorage.getItem('cart') || '[]');
    cart.push(cartItem);
    localStorage.setItem('cart', JSON.stringify(cart));

    setCartMessage('✓ Producto agregado al carrito');
    setTimeout(() => setCartMessage(''), 3000);
  };

  if (loading) {
    return <div className="container"><p>Cargando...</p></div>;
  }

  if (!product) {
    return <div className="container"><p>Producto no encontrado</p></div>;
  }

  return (
    <div className="container">
      <div className="product-detail">
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '30px' }}>
          <div>
            <div className="product-detail-image">
              <img
                src={product.image}
                alt={product.title}
                style={{ width: '100%', height: '100%', objectFit: 'cover', borderRadius: '8px' }}
              />
            </div>
          </div>

          <div className="product-detail-info">
            <div className="category">{product.category}</div>
            <h1>{product.title}</h1>
            <p className="description">{product.description}</p>

            <div className="options">
              {product.options.map(option => (
                <div key={option.id} className="option-group">
                  <label>{option.title}</label>
                  <div className="option-values">
                    {option.values.map(value => (
                      <button
                        key={value.id}
                        className={`option-value ${selectedOptions[option.title] === value.value ? 'selected' : ''}`}
                        onClick={() => handleOptionChange(option.title, value.value)}
                      >
                        {value.value}
                      </button>
                    ))}
                  </div>
                </div>
              ))}
            </div>

            {product.modifiers.length > 0 && (
              <div className="modifiers">
                <h3>Agregar Extras</h3>
                {product.modifiers.map(modifier => (
                  <div key={modifier.id} className="modifier-item">
                    <label className="modifier-label">
                      <input
                        type="checkbox"
                        checked={selectedModifiers.has(modifier.id)}
                        onChange={() => handleModifierChange(modifier.id)}
                      />
                      {modifier.title}
                    </label>
                    <span className="modifier-price">+${modifier.price.toFixed(2)}</span>
                  </div>
                ))}
              </div>
            )}

            <div style={{ marginTop: '30px' }}>
              <div style={{ display: 'flex', gap: '10px', marginBottom: '20px', alignItems: 'center' }}>
                <label>Cantidad:</label>
                <input
                  type="number"
                  min="1"
                  max="10"
                  value={quantity}
                  onChange={(e) => setQuantity(parseInt(e.target.value))}
                  style={{ width: '60px', padding: '8px', borderRadius: '4px', border: '1px solid #ddd' }}
                />
              </div>

              <div style={{ fontSize: '24px', fontWeight: 'bold', marginBottom: '20px', color: '#27ae60' }}>
                Total: ${calculatePrice().toFixed(2)}
              </div>

              <button className="btn btn-primary" onClick={handleAddToCart} style={{ padding: '15px' }}>
                Agregar al Carrito
              </button>

              {cartMessage && (
                <div style={{ marginTop: '10px', padding: '10px', backgroundColor: '#d4edda', color: '#155724', borderRadius: '4px' }}>
                  {cartMessage}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
