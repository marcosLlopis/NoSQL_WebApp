const express = require("express");
const cors = require("cors");
const bodyParser = require("body-parser");
const app = express();

// Permite llamadas del front (en desarrollo permitimos todas las origin)
// Si prefieres restringir a un puerto específico, cambia a: cors({ origin: 'http://localhost:3000' })
app.use(cors());
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));

// Rutas API
require("./app/routes/course.routes")(app);

// Ping simple
app.get("/", (_req, res) => res.json({ message: "Welcome to the NoSQL application." }));

// Conexión Mongo
const db = require("./app/models");
db.mongoose
  .connect(db.url, { useNewUrlParser: true, useUnifiedTopology: true })
  .then(() => console.log("Connected to the database!"))
  .catch(err => { console.error("Cannot connect to the database!", err); process.exit(1); });

const PORT = process.env.PORT || 8080;
app.listen(PORT, () => console.log(`Server is running on port ${PORT}.`));
