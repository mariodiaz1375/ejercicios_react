// 1. Importaciones
import React from 'react';
 // Importación de CSS
// 2. Definición del Componente Funcional (y props)

function MiComponenteSimple({ nombreUsuario }) {
 // 3. Lógica de JavaScript (variables, funciones, etc.)
    const saludo = "Bienvenido a nuestra página,";
    const anioActual = new Date().getFullYear();
    const generarMensajeCompleto = (nombre) => {
        return `${saludo} ${nombre}. Estamos en el año ${anioActual}.`;
   };
    function miFuncion() {
        alert("¡Llamaste a miFuncion!");
    }
 // 4. El Retorno con JSX (HTML con CSS y reutilización de variables)

 return (
    <div className="contenedor-simple">
    {/* Reutilización de una expresión (llamada a una función) */}
      <h1>{generarMensajeCompleto(nombreUsuario)}</h1>
      {/* Reutilización de una variable simple */}
      <p>Año: {anioActual}</p>
      {/* Botón que llama a la nueva función */}
      <button onClick={miFuncion}>Llamar a miFuncion</button>
    </div>
 );
}
// 5. Exportación del Componente
export default MiComponenteSimple;