import Navbar from "../Components/NavBar";
import Footer from "../Components/Footer";
import { useState } from "react";

function Contact() {
  const [formData, setFormData] = useState({
    nombre: "",
    apellidos: "",
    email: "",
    asunto: "",
    mensaje: ""
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    alert("Formulario de demostración. Los datos no se enviarán realmente.");
    setFormData({
      nombre: "",
      apellidos: "",
      email: "",
      asunto: "",
      mensaje: ""
    });
  };

  const contactInfo = [
    {
      titulo: "DIRECCIÓN",
      contenido: "Calle Urban Style 123\n28001 Madrid, España",
      icono: "📍"
    },
    {
      titulo: "TELÉFONO",
      contenido: "+34 91 123 45 67",
      icono: "☎️"
    },
    {
      titulo: "EMAIL",
      contenido: "info@urbanthreads.com",
      icono: "✉️"
    },
    {
      titulo: "HORARIO",
      contenido: "Lun - Vie: 9:00 - 18:00\nSáb: 10:00 - 14:00",
      icono: "⏰"
    }
  ];

  return (
    <div>
      <Navbar />
      <div className="contact-header">
        <h1>CONTACTO</h1>
        <p>¿Tienes alguna pregunta? Nos encantaría escucharte</p>
      </div>

      <div className="contact-container">
        <div className="contact-info-grid">
          {contactInfo.map((info, index) => (
            <div key={index} className="contact-info-item">
              <div className="contact-icon">{info.icono}</div>
              <div className="contact-text">
                <h3>{info.titulo}</h3>
                <p>{info.contenido}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="contact-form-section">
          <h2>ENVÍANOS UN MENSAJE</h2>
          <p className="form-demo">Demo: Este es un formulario de demostración. Los mensajes no se enviarán realmente.</p>

          <form onSubmit={handleSubmit} className="contact-form">
            <div className="form-row">
              <div className="form-group">
                <label htmlFor="nombre">NOMBRE</label>
                <input
                  type="text"
                  id="nombre"
                  name="nombre"
                  value={formData.nombre}
                  onChange={handleChange}
                  required
                />
              </div>
              <div className="form-group">
                <label htmlFor="apellidos">APELLIDOS</label>
                <input
                  type="text"
                  id="apellidos"
                  name="apellidos"
                  value={formData.apellidos}
                  onChange={handleChange}
                  required
                />
              </div>
            </div>

            <div className="form-row">
              <div className="form-group full-width">
                <label htmlFor="email">EMAIL</label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                />
              </div>
            </div>

            <div className="form-row">
              <div className="form-group full-width">
                <label htmlFor="asunto">ASUNTO</label>
                <select
                  id="asunto"
                  name="asunto"
                  value={formData.asunto}
                  onChange={handleChange}
                  required
                >
                  <option value="">Selecciona un asunto</option>
                  <option value="consulta">Consulta General</option>
                  <option value="pedido">Problema con Pedido</option>
                  <option value="devolucion">Devolución</option>
                  <option value="colaboracion">Colaboración</option>
                  <option value="otro">Otro</option>
                </select>
              </div>
            </div>

            <div className="form-row">
              <div className="form-group full-width">
                <label htmlFor="mensaje">MENSAJE</label>
                <textarea
                  id="mensaje"
                  name="mensaje"
                  value={formData.mensaje}
                  onChange={handleChange}
                  rows="6"
                  required
                ></textarea>
              </div>
            </div>

            <button type="submit" className="btn-submit">ENVIAR MENSAJE</button>
          </form>
        </div>
      </div>

      <Footer />
    </div>
  );
}

export default Contact;
