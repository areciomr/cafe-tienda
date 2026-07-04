import Link from 'next/link';
import { fetchProducts } from '@/lib/api';

export default async function ProductsPage() {
  let products = [];
  try {
    products = await fetchProducts();
  } catch (error) {
    console.error('Error fetching products:', error);
  }

  return (
    <div className="container">
      <h1 style={{ marginBottom: '30px', fontSize: '32px' }}>Nuestro Menú</h1>
      <div className="products-grid">
        {products.map(product => (
          <Link key={product.id} href={`/products/${product.id}`}>
            <div className="product-card">
              <div className="product-image">
                <img
                  src={product.image}
                  alt={product.title}
                  style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                />
              </div>
              <div className="product-info">
                <div className="product-category">{product.category}</div>
                <div className="product-title">{product.title}</div>
                <div className="product-description">{product.description}</div>
                <div className="product-price">
                  Desde ${product.variants[0]?.price.toFixed(2) || '0.00'}
                </div>
                <button className="btn">Ver Detalles</button>
              </div>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
