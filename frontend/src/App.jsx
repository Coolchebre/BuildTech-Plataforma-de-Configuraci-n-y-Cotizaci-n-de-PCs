import { useEffect, useState } from "react";
import axios from "axios";

function App() {
  const [pagina, setPagina] = useState("inicio");
  const [productos, setProductos] = useState([]);
  const [carrito, setCarrito] = useState([]);

  useEffect(() => {
    axios
      .get("http://localhost:3000/api/productos")
      .then((response) => {
        setProductos(response.data);
      })
      .catch((error) => {
        console.error(error);
      });
  }, []);

  const agregarCarrito = (producto) => {
    setCarrito([...carrito, producto]);
  };

  const eliminarCarrito = (index) => {
    const nuevoCarrito = [...carrito];
    nuevoCarrito.splice(index, 1);
    setCarrito(nuevoCarrito);
  };

  const total = carrito.reduce(
    (acc, item) => acc + Number(item.precio),
    0
  );

  const renderPagina = () => {
    switch (pagina) {
      case "inicio":
        return (
          <div>
            <h1>BuildTech</h1>
            <h2>Arma tu PC ideal</h2>
            <p>
              Plataforma para configuración, cotización y compra simulada de
              componentes de computador.
            </p>
          </div>
        );

      case "catalogo":
        return (
          <div>
            <h1>Catálogo</h1>

            <p>
              <strong>Productos disponibles:</strong> {productos.length}
            </p>

            {productos.map((producto) => (
              <div
                key={producto.id}
                style={{
                  border: "1px solid #ccc",
                  padding: "15px",
                  marginBottom: "10px",
                  borderRadius: "8px",
                }}
              >
                <h3>{producto.nombre}</h3>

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

                <button onClick={() => agregarCarrito(producto)}>
                  Agregar al carrito
                </button>
              </div>
            ))}
          </div>
        );

      case "carrito":
        return (
          <div>
            <h1>Carrito</h1>

            {carrito.length === 0 ? (
              <p>No hay productos en el carrito.</p>
            ) : (
              <>
                {carrito.map((producto, index) => (
                  <div
                    key={index}
                    style={{
                      border: "1px solid #ccc",
                      padding: "10px",
                      marginBottom: "10px",
                    }}
                  >
                    <h4>{producto.nombre}</h4>

                    <p>
                      $
                      {Number(producto.precio).toLocaleString("es-CO")}
                    </p>

                    <button onClick={() => eliminarCarrito(index)}>
                      Eliminar
                    </button>
                  </div>
                ))}

                <h2>
                  Total: ${total.toLocaleString("es-CO")}
                </h2>
              </>
            )}
          </div>
        );

      case "checkout":
        return (
          <div>
            <h1>Checkout</h1>

            <input
              type="text"
              placeholder="Nombre"
              style={{
                display: "block",
                marginBottom: "10px",
              }}
            />

            <input
              type="email"
              placeholder="Correo"
              style={{
                display: "block",
                marginBottom: "10px",
              }}
            />

            <select
              style={{
                display: "block",
                marginBottom: "10px",
              }}
            >
              <option>Tarjeta</option>
              <option>PSE</option>
              <option>Nequi</option>
              <option>Daviplata</option>
            </select>

            <button
              onClick={() =>
                alert("Pago realizado correctamente")
              }
            >
              Finalizar compra
            </button>
          </div>
        );

      case "asesoria":
        return (
          <div>
            <h1>Asesoría</h1>

            <p>WhatsApp: +57 300 123 4567</p>
            <p>Telegram: @BuildTech</p>
            <p>Correo: soporte@buildtech.com</p>
          </div>
        );

      default:
        return <h1>BuildTech</h1>;
    }
  };

  return (
    <div style={{ padding: "20px" }}>
      <nav style={{ marginBottom: "20px" }}>
        <button onClick={() => setPagina("inicio")}>
          Inicio
        </button>

        <button onClick={() => setPagina("catalogo")}>
          Catálogo
        </button>

        <button onClick={() => setPagina("carrito")}>
          Carrito ({carrito.length})
        </button>

        <button onClick={() => setPagina("checkout")}>
          Checkout
        </button>

        <button onClick={() => setPagina("asesoria")}>
          Asesoría
        </button>
      </nav>

      {renderPagina()}
    </div>
  );
}

export default App;
