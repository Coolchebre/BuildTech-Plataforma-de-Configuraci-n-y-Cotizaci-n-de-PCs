function Navbar() {
  return (
    <nav
      style={{
        background: "#111",
        color: "white",
        padding: "15px",
        display: "flex",
        justifyContent: "space-between"
      }}
    >
      <h2>BuildTech</h2>

      <div>
        Inicio | Catálogo | Carrito
      </div>
    </nav>
  );
}

export default Navbar;
