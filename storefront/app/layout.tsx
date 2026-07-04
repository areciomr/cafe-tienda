import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Café Tienda - Compra en Línea',
  description: 'Tienda en línea de café y comidas para restaurante/café',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="es">
      <body>
        <header className="header">
          <div className="container">
            <h1 className="logo">☕ Café Tienda</h1>
            <nav className="nav">
              <a href="/">Inicio</a>
              <a href="/products">Productos</a>
              <a href="/cart">Carrito</a>
            </nav>
          </div>
        </header>
        <main className="main">
          {children}
        </main>
        <footer className="footer">
          <p>&copy; 2026 Café Tienda. Todos los derechos reservados.</p>
        </footer>
      </body>
    </html>
  );
}
