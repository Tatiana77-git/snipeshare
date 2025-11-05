import { useEffect, useState } from "react";
import "./Accueil.css";

interface Snippet {
  id_snippet: number;
  titre: string;
  contenu: string;
  langage: string;
  etiquette: string;
}

function Accuiel() {
  const [snippets, setSnippets] = useState<Snippet[]>([]);
  const [search, setSearch] = useState("");
  const [language, setLanguage] = useState("");
  const [tag, setTag] = useState("");

  // Загружаем все сниппеты один раз
  useEffect(() => {
    fetch("http://localhost:3002/snippets")
      .then((res) => res.json())
      .then((data) => setSnippets(data))
      .catch((err) => console.error("Erreur:", err));
  }, []);

  // Фильтр по поиску + языке + этикетке
  const filteredSnippets = snippets.filter((s) => {
    const matchSearch =
      s.titre.toLowerCase().includes(search.toLowerCase()) ||
      s.contenu.toLowerCase().includes(search.toLowerCase());

    const matchLang = language ? s.langage === language : true;

    const matchTag = tag ? s.etiquette === tag : true;

    return matchSearch && matchLang && matchTag;
  });

  return (
    <div className="accueil-container">
      <h2 className="accueil-title">SnipShare</h2>

      <div className="accueil-links">
        <a href="/connexion">Connexion</a>
        <a href="/inscription">Inscription</a>
      </div>

      <input
        className="accueil-search"
        type="text"
        placeholder="Rechercher un Snippet..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      <select
        className="accueil-select"
        value={language}
        onChange={(e) => setLanguage(e.target.value)}
      >
        <option value="">Langage</option>
        <option value="javascript">JavaScript</option>
        <option value="react">React</option>
        <option value="python">Python</option>
      </select>

      <select
        className="accueil-select"
        value={tag}
        onChange={(e) => setTag(e.target.value)}
      >
        <option value="">Etiquette</option>
        <option value="frontend">Frontend</option>
        <option value="backend">Backend</option>
      </select>

      <a href="/creer-snippet" className="accueil-button">
        Créer un Snippet
      </a>

      <ul className="accueil-list">
        {filteredSnippets.length === 0 ? (
          <p>Aucun snippet trouvé.</p>
        ) : (
          filteredSnippets.map((s) => (
            <li key={s.id_snippet} className="accueil-item">
              <strong>{s.titre}</strong>
              <pre>{s.contenu}</pre>
            </li>
          ))
        )}
      </ul>
    </div>
  );
}

export default Accuiel;
