import React from 'react'

function ProductoItem({ producto }) {
  return (
    <li 
      style={{
        backgroundColor: '#ffd2d2ff',
        border: '2px solid #ff0808ff',
        borderRadius: '8px',
        padding: '15px',
        marginBottom: '10px',
        listStyle: 'none'
      }}
    >
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <div>
                <strong style={{ fontSize: '1.1em', color: '#333' }}>
                    {producto.nombre}
                </strong>
                <span style={{ display: 'block', color: '#6c757d' }}>
                    {producto.categoria}
                </span>
            </div>
            <span style={{ fontSize: '1.2em', fontWeight: 'bold', color: '#28a745' }}>
                ${producto.precio}
            </span>
        </div>
    </li>
  );
}
export default ProductoItem;
