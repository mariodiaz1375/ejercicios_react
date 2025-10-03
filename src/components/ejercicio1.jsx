 import React from 'react';
 
 function UserList() {
    const usuarios = [
        { id: 'usr1', nombre: 'Laura Gómez', rol: 'Desarrolladora Frontend' },
        { id: 'usr2', nombre: 'Marcos Díaz', rol: 'Diseñador UX/UI' },
        { id: 'usr3', nombre: 'Javier Núñez', rol: 'Líder de Proyecto' },
        { id: 'usr4', nombre: 'Javier Milei', rol: 'Presidente' },
    ];
    return (
        <div style={div_style}>
            <h2>Lista de Miembros del Equipo</h2>
            <ul style={{ listStyleType: 'none', padding: 0, display: 'flex', flexDirection: 'column', alignItems: 'center'}}>
                {usuarios.map(usuario => (
                    <li
                        key={usuario.id}
                        style={li_style}
                    >
                        <strong style={{ display: 'block', fontSize: '1.1em', color: '#333' }}>
                            {usuario.nombre}
                        </strong>
                            <span style={{ color: '#6c757d' }}>
                                {usuario.rol}
                            </span>
                    </li>
                ))}
            </ul>
        </div>
    );
 }

const div_style = { 
    padding: '20px', 
    border: '2px solid #67f309ff', 
    borderRadius: '10px' 
}


 const li_style =   {
    backgroundColor: '#c0f3b9ff',
    border: '2px solid #17f703ff',
    borderRadius: '8px',
    padding: '15px',
    marginBottom: '10px',
    width: '30%',
}

 export default UserList;