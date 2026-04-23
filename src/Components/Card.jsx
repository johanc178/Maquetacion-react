function Card({ titulo, descripcion }) {
  const getIcon = (titulo) => {
    switch (titulo) {
      case "DISEÑO ÚNICO":
        return "✨";
      case "CALIDAD PREMIUM":
        return "⭐";
      case "ENVÍO RÁPIDO":
        return "🚚";
      default:
        return "📦";
    }
  };

  return (
    <div className="card">
      <div className="card-icon">{getIcon(titulo)}</div>
      <h3>{titulo}</h3>
      <p>{descripcion}</p>
    </div>
  );
}

export default Card;