import React from 'react';
// Asegúrate de que esta ruta sea correcta en tu proyecto
import escudo from '../assets/img/laravel.jpg'; 

export const Inicio = () => {
  return (
    <div>
      <h1>Inicio</h1>
      <img src={escudo} alt="escudo" height={300} width={400}/>
    </div>
  );
}
// Nota: El componente de la imagen usa 'export const Inicio', 
// no 'export default Inicio', aunque puedes cambiarlo si lo deseas.