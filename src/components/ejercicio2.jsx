import React from "react";

function ProductCatalog() {
    const productos = [
        { sku: 'PROD-001', nombre: 'Laptop Pro', categoria: 'Electrónica', precio: 1200 },
        { sku: 'PROD-002', nombre: 'Taza de Café', categoria: 'Hogar', precio: 15 },
        { sku: 'PROD-003', nombre: 'Libro de React', categoria: 'Libros', precio: 45 },
    ];
    return (
        <div style={{ 
        padding: '20px', 
        border: '2px solid #ccc', 
        borderRadius: '10px',
        margin: '10px', 
        backgroundColor: '#9ce3f8ff',}}>
            <h2>Nuestros Productos</h2>
            <ul style={{ listStyleType: 'none', padding: 0,}}>
                {productos.map(producto => (
                    <li
                        key={producto.sku}
                        style={{
                            backgroundColor: '#f8c7f2ff', 
                            border: '2px solid #ff0077ff', 
                            borderRadius: '8px', 
                            padding: '15px', 
                            marginBottom: '10px',
                        }}
                    >
                        <div style={{ 
                            display: 'flex', 
                            justifyContent: 'space-between', 
                            alignItems: 'center' 
                            }}>
                            <div>
                                <strong style={{ fontSize: '1.1em', color: '#333' }}>
                                    {producto.nombre}
                                </strong>
                                <span style={{ display: 'block', color: '#6c757d' }}>
                                    {producto.categoria}
                                </span>
                            </div>
                            <span style={{ fontSize: '1.2em', fontWeight: 'bold', color: '#0498faff' }}>
                                ${producto.precio}
                            </span>
                        </div>
                    </li>
                ))}
            </ul>
        </div>
    );
}
export default ProductCatalog;