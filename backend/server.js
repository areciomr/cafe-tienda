const http = require('http');
const url = require('url');

const PORT = process.env.PORT || 9000;

// Datos de productos
const PRODUCTS = [
  {
    id: "prod_cafe_americano",
    title: "Café Americano",
    description: "Espresso diluido en agua caliente",
    category: "Bebidas Calientes",
    image: "https://via.placeholder.com/300x300?text=Cafe+Americano",
    options: [
      {
        id: "opt_size",
        title: "Tamaño",
        values: [
          { id: "val_small", value: "Pequeño (8oz)" },
          { id: "val_medium", value: "Mediano (12oz)" },
          { id: "val_large", value: "Grande (16oz)" },
        ],
      },
      {
        id: "opt_temperature",
        title: "Temperatura",
        values: [
          { id: "val_hot", value: "Caliente" },
          { id: "val_cold", value: "Frío" },
        ],
      },
    ],
    variants: [
      { id: "var_americano_small_hot", title: "Pequeño Caliente", sku: "CAFE-AM-S-H", price: 2.50, options: { size: "Pequeño (8oz)", temperature: "Caliente" } },
      { id: "var_americano_medium_hot", title: "Mediano Caliente", sku: "CAFE-AM-M-H", price: 3.00, options: { size: "Mediano (12oz)", temperature: "Caliente" } },
      { id: "var_americano_large_hot", title: "Grande Caliente", sku: "CAFE-AM-L-H", price: 3.50, options: { size: "Grande (16oz)", temperature: "Caliente" } },
      { id: "var_americano_small_cold", title: "Pequeño Frío", sku: "CAFE-AM-S-C", price: 3.00, options: { size: "Pequeño (8oz)", temperature: "Frío" } },
      { id: "var_americano_medium_cold", title: "Mediano Frío", sku: "CAFE-AM-M-C", price: 3.50, options: { size: "Mediano (12oz)", temperature: "Frío" } },
      { id: "var_americano_large_cold", title: "Grande Frío", sku: "CAFE-AM-L-C", price: 4.00, options: { size: "Grande (16oz)", temperature: "Frío" } },
    ],
    modifiers: [
      { id: "mod_extra_shot", title: "Extra Shot de Espresso", price: 0.75 },
      { id: "mod_vanilla_syrup", title: "Jarabe de Vainilla", price: 0.50 },
      { id: "mod_caramel_syrup", title: "Jarabe de Caramelo", price: 0.50 },
    ],
  },
  {
    id: "prod_cappuccino",
    title: "Cappuccino",
    description: "Espresso con leche vaporizada y espuma",
    category: "Bebidas Calientes",
    image: "https://via.placeholder.com/300x300?text=Cappuccino",
    options: [
      {
        id: "opt_size",
        title: "Tamaño",
        values: [
          { id: "val_small", value: "Pequeño (8oz)" },
          { id: "val_medium", value: "Mediano (12oz)" },
          { id: "val_large", value: "Grande (16oz)" },
        ],
      },
      {
        id: "opt_milk",
        title: "Tipo de Leche",
        values: [
          { id: "val_whole", value: "Entera" },
          { id: "val_skim", value: "Descremada" },
          { id: "val_almond", value: "Almendra" },
          { id: "val_oat", value: "Avena" },
        ],
      },
    ],
    variants: [
      { id: "var_cappuccino_small_whole", title: "Pequeño Leche Entera", sku: "CAPU-S-W", price: 3.50, options: { size: "Pequeño (8oz)", milk: "Entera" } },
      { id: "var_cappuccino_medium_whole", title: "Mediano Leche Entera", sku: "CAPU-M-W", price: 4.00, options: { size: "Mediano (12oz)", milk: "Entera" } },
      { id: "var_cappuccino_large_whole", title: "Grande Leche Entera", sku: "CAPU-L-W", price: 4.50, options: { size: "Grande (16oz)", milk: "Entera" } },
      { id: "var_cappuccino_small_almond", title: "Pequeño Leche de Almendra", sku: "CAPU-S-A", price: 4.00, options: { size: "Pequeño (8oz)", milk: "Almendra" } },
      { id: "var_cappuccino_medium_almond", title: "Mediano Leche de Almendra", sku: "CAPU-M-A", price: 4.50, options: { size: "Mediano (12oz)", milk: "Almendra" } },
      { id: "var_cappuccino_large_almond", title: "Grande Leche de Almendra", sku: "CAPU-L-A", price: 5.00, options: { size: "Grande (16oz)", milk: "Almendra" } },
    ],
    modifiers: [
      { id: "mod_extra_shot", title: "Extra Shot de Espresso", price: 0.75 },
      { id: "mod_chocolate", title: "Polvo de Chocolate", price: 0.50 },
      { id: "mod_cinnamon", title: "Canela", price: 0.25 },
    ],
  },
  {
    id: "prod_croissant",
    title: "Croissant",
    description: "Croissant francés recién horneado",
    category: "Pasteles",
    image: "https://via.placeholder.com/300x300?text=Croissant",
    options: [
      {
        id: "opt_type",
        title: "Tipo",
        values: [
          { id: "val_plain", value: "Natural" },
          { id: "val_chocolate", value: "Chocolate" },
          { id: "val_almond", value: "Almendra" },
        ],
      },
    ],
    variants: [
      { id: "var_croissant_plain", title: "Croissant Natural", sku: "CROI-P", price: 2.50, options: { type: "Natural" } },
      { id: "var_croissant_chocolate", title: "Croissant de Chocolate", sku: "CROI-C", price: 3.00, options: { type: "Chocolate" } },
      { id: "var_croissant_almond", title: "Croissant de Almendra", sku: "CROI-A", price: 3.50, options: { type: "Almendra" } },
    ],
    modifiers: [
      { id: "mod_butter", title: "Mantequilla Extra", price: 0.50 },
      { id: "mod_jam", title: "Mermelada", price: 0.75 },
    ],
  },
  {
    id: "prod_sandwich",
    title: "Sándwich de Jamón y Queso",
    description: "Sándwich tostado con jamón, queso y vegetales frescos",
    category: "Comidas",
    image: "https://via.placeholder.com/300x300?text=Sandwich",
    options: [
      {
        id: "opt_bread",
        title: "Tipo de Pan",
        values: [
          { id: "val_white", value: "Blanco" },
          { id: "val_wheat", value: "Integral" },
          { id: "val_rye", value: "Centeno" },
        ],
      },
      {
        id: "opt_toasted",
        title: "Tostado",
        values: [
          { id: "val_yes", value: "Sí" },
          { id: "val_no", value: "No" },
        ],
      },
    ],
    variants: [
      { id: "var_sandwich_white_toasted", title: "Pan Blanco Tostado", sku: "SAND-W-T", price: 5.50, options: { bread: "Blanco", toasted: "Sí" } },
      { id: "var_sandwich_white_plain", title: "Pan Blanco Sin Tostar", sku: "SAND-W-P", price: 5.00, options: { bread: "Blanco", toasted: "No" } },
      { id: "var_sandwich_wheat_toasted", title: "Pan Integral Tostado", sku: "SAND-I-T", price: 5.75, options: { bread: "Integral", toasted: "Sí" } },
      { id: "var_sandwich_wheat_plain", title: "Pan Integral Sin Tostar", sku: "SAND-I-P", price: 5.25, options: { bread: "Integral", toasted: "No" } },
    ],
    modifiers: [
      { id: "mod_bacon", title: "Tocino Extra", price: 1.00 },
      { id: "mod_avocado", title: "Aguacate", price: 1.50 },
      { id: "mod_extra_cheese", title: "Queso Extra", price: 0.75 },
      { id: "mod_tomato", title: "Tomate", price: 0.50 },
    ],
  },
  {
    id: "prod_iced_tea",
    title: "Té Helado",
    description: "Té refrescante con hielo",
    category: "Bebidas Frías",
    image: "https://via.placeholder.com/300x300?text=Iced+Tea",
    options: [
      {
        id: "opt_size",
        title: "Tamaño",
        values: [
          { id: "val_small", value: "Pequeño (12oz)" },
          { id: "val_large", value: "Grande (16oz)" },
        ],
      },
      {
        id: "opt_flavor",
        title: "Sabor",
        values: [
          { id: "val_lemon", value: "Limón" },
          { id: "val_peach", value: "Durazno" },
          { id: "val_berry", value: "Frutos Rojos" },
        ],
      },
    ],
    variants: [
      { id: "var_tea_small_lemon", title: "Pequeño Limón", sku: "TEA-S-L", price: 2.50, options: { size: "Pequeño (12oz)", flavor: "Limón" } },
      { id: "var_tea_large_lemon", title: "Grande Limón", sku: "TEA-L-L", price: 3.00, options: { size: "Grande (16oz)", flavor: "Limón" } },
      { id: "var_tea_small_peach", title: "Pequeño Durazno", sku: "TEA-S-P", price: 2.50, options: { size: "Pequeño (12oz)", flavor: "Durazno" } },
      { id: "var_tea_large_peach", title: "Grande Durazno", sku: "TEA-L-P", price: 3.00, options: { size: "Grande (16oz)", flavor: "Durazno" } },
    ],
    modifiers: [
      { id: "mod_honey", title: "Miel", price: 0.50 },
      { id: "mod_mint", title: "Menta", price: 0.25 },
    ],
  },
];

const server = http.createServer((req, res) => {
  // CORS headers
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET, POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');
  res.setHeader('Content-Type', 'application/json');

  if (req.method === 'OPTIONS') {
    res.writeHead(200);
    res.end();
    return;
  }

  const parsedUrl = url.parse(req.url, true);
  const pathname = parsedUrl.pathname;

  // Health check
  if (pathname === '/health') {
    res.writeHead(200);
    res.end(JSON.stringify({ status: 'ok', timestamp: new Date().toISOString() }));
    return;
  }

  // Get all products
  if (pathname === '/api/products' && req.method === 'GET') {
    res.writeHead(200);
    res.end(JSON.stringify(PRODUCTS));
    return;
  }

  // Get single product
  if (pathname.startsWith('/api/products/') && req.method === 'GET') {
    const productId = pathname.split('/')[3];
    const product = PRODUCTS.find(p => p.id === productId);
    if (product) {
      res.writeHead(200);
      res.end(JSON.stringify(product));
    } else {
      res.writeHead(404);
      res.end(JSON.stringify({ error: 'Product not found' }));
    }
    return;
  }

  // 404
  res.writeHead(404);
  res.end(JSON.stringify({ error: 'Not found' }));
});

server.listen(PORT, () => {
  console.log(`🚀 Backend running on http://localhost:${PORT}`);
  console.log(`📊 Health check: http://localhost:${PORT}/health`);
  console.log(`📦 Products API: http://localhost:${PORT}/api/products`);
});
