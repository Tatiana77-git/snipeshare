import { Request, Response } from "express";
import pool from "../config/db";

export async function getSnippets(req: Request, res: Response) {
  try {
    const search = req.query.search ? String(req.query.search) : "";
    const language = req.query.language ? Number(req.query.language) : null;
    const tag = req.query.tag ? Number(req.query.tag) : null;

    const result = await pool.query(
      `
      SELECT DISTINCT s.id_snippet, s.titre, s.contenu, l.nom AS langage, e.nom AS etiquette
      FROM Snippet s
      JOIN Langage l ON s.id_langage = l.id_langage
      LEFT JOIN Associer a ON s.id_snippet = a.id_snippet
      LEFT JOIN Etiquette e ON a.id_etiquette = e.id_etiquette
      WHERE s.titre ILIKE '%' || $1 || '%'
        AND ($2::int IS NULL OR s.id_langage = $2)
        AND ($3::int IS NULL OR e.id_etiquette = $3)
      ORDER BY s.id_snippet DESC
      `,
      [search, language, tag]
    );

    res.json(result.rows);
  } catch (err) {
    console.error(err);
    res.status(500).send("Erreur serveur");
  }
}
