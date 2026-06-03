import { useEffect, useState } from "react";
import axios from "axios";

function Catalogo() {
  const [productos, setProductos] = useState([]);
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    axios
    .get("http://localhost:3000/api/productos")
    .then((response) => {
      console.log("Productos recibidos:", response.data);
      setProductos(response.data);
      setCargando(false);
    })
    .catch((error) => {
      console.error(error);
      setError("No se pudieron cargar los productos");
      setCargando(false);
    });
  }, []);

  if (cargando) {
    return (
      <div style={{ padding: "20px" }}>
      <h1>BuildTech</h1>
      <p>Cargando productos...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div style={{ padding: "20px" }}>
      <h1>BuildTech</h1>
      <p>{error}</p>
      </div>
    );
  }

  return (
    <div style={{ padding: "20px" }}>
    <h1>Catálogo BuildTech</h1>

    <p>
    <strong>Total productos:</strong> {productos.length}
    </p>

    {productos.map((producto) => (
      <div
      key={producto.id}
      style={{
        border: "1px solid #ccc",
        borderRadius: "8px",
        padding: "15px",
        marginBottom: "15px",
      }}
      >
      <h2>{producto.nombre}</h2>

      <p>
      <strong>Categoría:</strong> {producto.categoria}
      </p>

      <p>
      <strong>Marca:</strong> {producto.marca}
      </p>

      <p>
      <strong>Precio:</strong> $
      {Number(producto.precio).toLocaleString("es-CO")}
      </p>

      <p>
      <strong>Stock:</strong> {producto.stock}
      </p>
      </div>
    ))}
    </div>
  );
}

export default Catalogo;
