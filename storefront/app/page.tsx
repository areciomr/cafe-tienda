import Link from 'next/link';
import { fetchProducts } from '@/lib/api';

export default async function Home() {
  let products = [];
  try {
    products = await fetchProducts();
  } catch (error) {
    console.error('Error fetching products:', error);
  }

  const categories = [...new Set(products.map(p => p.category))];

  return (
    <div className="container">
      <section className="hero" style={{ textAlign: 'center', marginBottom: '40px' }}>
        <h1 style={{ fontSize: '40px', marginBottom: '10px' }}>Bienvenido a Café Tienda</h1>
        <p style={{ fontSize: '18px', color: '#666', marginBottom: '20px' }}>
          Descubre nuestras deliciosas bebidas y comidas frescas
        </p>
        <Link href="/products" className="btn btn-primary" style={{ display: 'inline-block', padding: '12px 30px' }}>
          Ver Menú Completo
        </Link>
      </section>

      {categories.map(category => (
        <section key={category} style={{ marginBottom: '50px' }}>
          <h2 style={{ fontSize: '24px', marginBottom: '20px', borderBottom: '2px solid #3498db', paddingBottom: '10px' }}>
            {category}
          </h2>
          <div className="products-grid">
            {products
              .filter(p => p.category === category)
              .slice(0, 3)
              .map(product => (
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
        </section>
      ))}
    </div>
  );
}
