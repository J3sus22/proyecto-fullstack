import React, { useState } from 'react';
import axios from 'axios';
import './App.css';

function App() {
  // Estado para guardar los datos del formulario
  const [formData, setFormData] = useState({
    nombre: '',
    precio: '',
    categoria: '',
  });
  // Estado para mostrar mensajes al usuario
  const [message, setMessage] = useState('');

  // Actualiza el estado cuando el usuario escribe en un campo
  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  // Se ejecuta al enviar el formulario
  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage('');

    // Validación simple
    if (!formData.nombre.trim() || !formData.precio.trim()) {
      setMessage(' Nombre y precio son obligatorios.');
      return;
    }

    try {
      // Petición POST al backend con Axios
      const response = await axios.post('http://localhost:8080/api/products', formData);
      
      setMessage(` ${response.data.message}`);
      setFormData({ nombre: '', precio: '', categoria: '' }); // Limpia el formulario

    } catch (error) {
      // Manejo de errores
      const errorMsg = error.response ? error.response.data.message : 'Error de conexión con el servidor.';
      setMessage(`Error: ${errorMsg}`);
    }
  };

  return (
    <div className="form-container">
      <h1>Registrar Nuevo Producto</h1>
      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label htmlFor="nombre">Nombre del Producto</label>
          <input type="text" id="nombre" name="nombre" value={formData.nombre} onChange={handleChange} required />
        </div>
        <div className="form-group">
          <label htmlFor="precio">Precio</label>
          <input type="number" step="0.01" id="precio" name="precio" value={formData.precio} onChange={handleChange} required />
        </div>
        <div className="form-group">
          <label htmlFor="categoria">Categoría</label>
          <input type="text" id="categoria" name="categoria" value={formData.categoria} onChange={handleChange} />
        </div>
        <button type="submit">Registrar Producto</button>
      </form>
      {message && <p className="message">{message}</p>}
    </div>
  );
}

export default App;