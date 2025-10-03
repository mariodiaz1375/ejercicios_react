import React from 'react'
import ProductoItem from './ejercicio4.item';

function ProductCatalogo() {
  const productos = [
    { sku: 'PROD-001', nombre: 'Laptop Pro', categoria: 'Electrónica', precio: 1200 },
    { sku: 'PROD-002', nombre: 'Taza de Café', categoria: 'Hogar', precio: 15 },
    { sku: 'PROD-003', nombre: 'Libro de React', categoria: 'Libros', precio: 45 },
  ];
  return (
    <div style={{ padding: '20px', border: '2px solid #ccc', borderRadius: '10px' }}>
      <h2>Nuestros Productos</h2>
      <ul style={{ padding: 0 }}>
        {productos.map(item => (
          <ProductoItem key={item.sku} producto={item} />
        ))}
      </ul>
    </div>
  );
}

export default ProductCatalogo;