
// import express from "express";
// import cors from "cors";
// import dotenv from "dotenv";
// import { Pool } from "pg";


// dotenv.config();

// const app = express();

// const PORT = process.env.PORT || 3002;

// app.use(cors()); 
// app.use(express.json());

// const pool = new Pool({
//   user: process.env.POSTGRES_USER,       
//   host: process.env.POSTGRES_HOST,      
//   database: process.env.POSTGRES_DB,     
//   password: process.env.POSTGRES_PASSWORD, 
//   port: 5432,                            
// });

// pool.connect()
//   .then(() => console.log("Connected to PostgreSQL"))
//   .catch((err) => console.error("Database connection error:", err));


// app.get("/", (req, res) => {
//   res.send("SnipShare backend is running");
// });

// app.get("/snippets", async (req, res) => {
//   try {
//     const result = await pool.query("SELECT * FROM Snippet");
//     res.json(result.rows);
//   } catch (error) {
//     console.error("Erreur lors de la récupération des snippets:", error);
//     res.status(500).json({ error: "Erreur serveur" });
//   }
// });


// app.listen(PORT, () => {
//   console.log(`Server is running on port ${PORT}`);
// });


import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import { Pool } from "pg";

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3002;

app.use(cors());
app.use(express.json());

// Подключение к базе PostgreSQL
const pool = new Pool({
  user: process.env.POSTGRES_USER,
  host: process.env.POSTGRES_HOST,
  database: process.env.POSTGRES_DB,
  password: process.env.POSTGRES_PASSWORD,
  port: 5432,
});

// Проверка соединения
pool
  .connect()
  .then(() => console.log("✅ Connecté à PostgreSQL"))
  .catch((err) => console.error("❌ Erreur de connexion PostgreSQL :", err));

// --- ROUTES ---

// Проверка, что сервер работает
app.get("/", (req, res) => {
  res.send("✅ SnipShare backend est en marche");
});

// Получить все snippets
app.get("/snippets", async (req, res) => {
  try {
    const result = await pool.query("SELECT * FROM Snippet ORDER BY id_snippet ASC");
    res.json(result.rows);
  } catch (err) {
    console.error("Erreur lors du chargement des snippets:", err);
    res.status(500).json({ error: "Erreur lors du chargement des snippets" });
  }
});

// --- LANCEMENT DU SERVEUR ---
app.listen(PORT, () => {
  console.log(`🚀 Serveur en marche sur le port ${PORT}`);
});