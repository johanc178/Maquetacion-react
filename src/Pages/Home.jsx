
import Card from "../Components/Card";
import Navbar from "../Components/NavBar";
import Footer from "../Components/Footer";
function Home() {
    return (
        <div>
            <Navbar />

            <div className="center">
                <h1>
                    <span className="blanco">ESTILO URBANO</span> <br />
                     <span className="amarillo">REDEFINIDO</span>
                </h1>
            
                <p>Descubre nuestra colección exclusiva de ropa urbana minimalista</p>
                <button className="Boton">EXPLORAR COLECCIÓN</button>

            </div>

            <div className="cards-container">
                <Card titulo="DISEÑO ÚNICO" descripcion="Piezas exclusivas con estética urbana y minimalista"
                />

                <Card titulo="CALIDAD PREMIUM" descripcion="Materiales de alta calidad para máxima durabilidad."
                />

                <Card titulo="ENVÍO RÁPIDO" descripcion="Entrega express en 24-48 horas."
                />
            </div>

            <Footer />

        </div>
    );
}

export default Home;    