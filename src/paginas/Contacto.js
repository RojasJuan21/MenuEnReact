import { useState, React } from 'react';

const Contacto = () => {
  // Inicialización de estados para el nombre y el email
  const [nombre, setNombre] = useState('');
  const [email, setEmail] = useState('');

  // Función que maneja el envío del formulario
  const handleSubmit = (e) => {
    e.preventDefault(); // Evita que la página se recargue al enviar el formulario
    
    // Muestra los datos por consola (para propósitos de depuración)
    console.log('Formulario enviado:', { nombre, email });
    
    // Muestra una alerta con los datos enviados
    alert(`Hola ${nombre}, tu email es ${email}`);

    // Opcional: Limpiar los campos después del envío
    // setNombre('');
    // setEmail('');
  };

  return (
    <div>
      <h1>Contacto</h1><br />
      
      {/* El formulario llama a handleSubmit al ser enviado */}
      <form onSubmit={handleSubmit}>
        
        {/* Campo para el Nombre */}
        <div>
          <label htmlFor="nombre">Nombre:</label>
          <input 
            type="text" 
            id="nombre" 
            value={nombre} 
            onChange={(e) => setNombre(e.target.value)} 
          />
        </div>
        
        {/* Campo para el Email */}
        <div>
          <label htmlFor="email">Email:</label>
          <input 
            type="email" 
            id="email" 
            value={email} 
            onChange={(e) => setEmail(e.target.value)} 
          />
        </div>
        
        {/* Botón de Envío */}
        <button type="submit">Enviar</button>
      </form>
    </div>
  );
}

export default Contacto;