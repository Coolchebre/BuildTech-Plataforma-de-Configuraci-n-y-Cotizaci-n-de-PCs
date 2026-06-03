const express = require("express");
const cors = require("cors");

const productosRoutes = require("./routes/productosRoutes");

const app = express();

app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
  res.json({
    proyecto: "BuildTech",
    estado: "API funcionando"
  });
});

app.use("/api/productos", productosRoutes);

const PORT = 3000;

app.listen(PORT, () => {
  console.log(`Servidor ejecutándose en puerto ${PORT}`);
});
