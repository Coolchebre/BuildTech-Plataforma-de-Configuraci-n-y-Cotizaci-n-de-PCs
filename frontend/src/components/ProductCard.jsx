function ProductCard({ producto }) {
  return (
    <div
      style={{
        border: "1px solid #ddd",
        padding: "15px",
        borderRadius: "10px"
      }}
    >
      <h3>{producto.nombre}</h3>

      <p>{producto.categoria}</p>

      <p>
        $
        {Number(producto.precio)
          .toLocaleString("es-CO")}
      </p>

      <button>
        Agregar al carrito
      </button>
    </div>
  );
}

export default ProductCard;

