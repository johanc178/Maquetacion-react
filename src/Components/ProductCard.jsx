function ProductCard({ nombre, material, precio }) {
  return (
    <div className="product-card">
      <div className="product-image">
        <span className="product-placeholder">👕</span>
      </div>
      <div className="product-info">
        <h3>{nombre}</h3>
        <p className="material">{material}</p>
        <p className="precio">{precio}</p>
        <button className="btn-add">AÑADIR</button>
      </div>
    </div>
  );
}

export default ProductCard;
