import ProductCard from "../Components/ProductCard";
import Navbar from "../Components/NavBar";
import Footer from "../Components/Footer";

function Products() {
  const productos = [
    {
      id: 1,
      nombre: "Camiseta Básica Urban",
      material: "Algodón 100% orgánico",
      precio: "€29"
    },
    {
      id: 2,
      nombre: "Jeans Slim Fit",
      material: "Denim premium stretch",
      precio: "€89"
    },
    {
      id: 3,
      nombre: "Sudadera Oversize",
      material: "Algodón French Terry",
      precio: "€65"
    },
    {
      id: 4,
      nombre: "Chaqueta Bomber",
      material: "Nylon resistente al agua",
      precio: "€120"
    },
    {
      id: 5,
      nombre: "Gorra Snapback",
      material: "Bordado premium",
      precio: "€35"
    },
    {
      id: 6,
      nombre: "Zapatillas Urban",
      material: "Suela de goma antideslizante",
      precio: "€95"
    }
  ];

  return (
    <div>
      <Navbar />
      <div className="products-header">
        <h1>NUESTRA COLECCIÓN</h1>
        <p>Descubre nuestros productos de calidad premium</p>
      </div>
      <div className="products-container">
        {productos.map((producto) => (
          <ProductCard
            key={producto.id}
            nombre={producto.nombre}
            material={producto.material}
            precio={producto.precio}
          />
        ))}
      </div>
      <Footer />
    </div>
  );
}

export default Products;
