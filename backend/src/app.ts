import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import { Pool } from "pg";

dotenv.config();

export const app = express();

app.use(cors());
app.use(express.json());


const pool = new Pool({
  user: process.env.POSTGRES_USER,
  host: process.env.POSTGRES_HOST,
  database: process.env.POSTGRES_DB,
  password: process.env.POSTGRES_PASSWORD,
  port: 5432,
});

pool.connect()
  .then(() => console.log("✅ Connecté à PostgreSQL"))
  .catch((err) => console.error("❌ Erreur de connexion PostgreSQL :", err));



app.get("/", (req, res) => {
  res.send("✅ SnipShare backend est en marche");
});

app.get("/snippets", async (req, res) => {
  const { search, language, tag } = req.query;

  try {
    if (search) {
      const result = await pool.query(
        "SELECT * FROM Snippet WHERE titre ILIKE $1 OR contenu ILIKE $1 ORDER BY id_snippet ASC",
        [`%${search}%`]
      );
      return res.json(result.rows);
    }

    if (tag) {
      const result = await pool.query(
        `SELECT s.*
         FROM Snippet s
         JOIN Associer a ON s.id_snippet = a.id_snippet
         WHERE a.id_etiquette = $1
         ORDER BY s.id_snippet ASC`,
        [tag]
      );
      return res.json(result.rows);
    }

    if (language) {
      const result = await pool.query(
        "SELECT * FROM Snippet WHERE id_langage = $1 ORDER BY id_snippet ASC",
        [language]
      );
      return res.json(result.rows);
    }

    const result = await pool.query("SELECT * FROM Snippet ORDER BY id_snippet ASC");
    res.json(result.rows);

  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Erreur lors du filtrage" });
  }
});

app.get("/snippets-tags", async (req, res) => {
  try {
    const result = await pool.query(
      `SELECT a.id_snippet, e.nom AS etiquette
       FROM Associer a
       JOIN Etiquette e ON e.id_etiquette = a.id_etiquette
       ORDER BY a.id_snippet ASC`
    );
    res.json(result.rows);
  } catch (err) {
    console.error("Erreur lors du chargement des tags:", err);
    res.status(500).json({ error: "Erreur lors du chargement des tags" });
  }
});
