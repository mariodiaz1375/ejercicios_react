import React from 'react'

export default function Ejercicio3() {
    const publicaciones = [
        { id: 501, autor: 'Ana', contenido: '¡Qué buen día para aprender React!' },
        { id: 502, autor: 'Juan', contenido: 'Las keys en las listas son muy importantes.'},
        { id: 503, autor: 'Maria', contenido: 'Terminando mi primer componente. ' },
    ];
  return (
    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center',
        padding: '20px', border: '1px solid #ccc', borderRadius: '10px' }}>
        <h2>Feed</h2>
        <div>
            {publicaciones.map(publicacion =>(
                <div 
                key={publicacion.id}
                style={{ display: 'flex', alignItems:'center',backgroundColor: '#b9dff8ff', 
                border: '2px solid #090df7ff', 
                borderRadius: '10px', padding: '15px', marginBottom: '12px', width: '250px'}}>
                    <h2 style={{ color: '#ee9e53ff', margin: '10px' }}>
                        <strong>
                            {publicacion.autor}
                        </strong>
                    </h2>
                    <p style={{margin: '5px'}}>
                        {publicacion.contenido}
                    </p>
                </div>
            ))}
        </div>
    </div>
  )
}
