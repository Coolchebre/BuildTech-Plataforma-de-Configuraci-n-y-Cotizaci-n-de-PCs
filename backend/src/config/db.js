const mysql = require("mysql2");

const connection = mysql.createConnection({
  host: "localhost",
  user: "buildtech",
  password: "buildtech123",
  database: "buildtech"
});

connection.connect((err) => {
  if (err) {
    console.error("Error de conexión:", err);
    return;
  }

  console.log("Conectado a MariaDB");
});

module.exports = connection;