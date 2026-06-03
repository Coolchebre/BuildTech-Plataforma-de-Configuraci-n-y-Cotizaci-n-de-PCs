const db = require("../config/db");

const obtenerProductos = (req, res) => {
  const sql = "SELECT * FROM productos";

  db.query(sql, (err, results) => {
    if (err) {
      return res.status(500).json({
        error: err.message
      });
    }

    res.json(results);
  });
};

module.exports = {
  obtenerProductos
};

