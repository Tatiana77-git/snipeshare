
import { useEffect, useState } from "react";
import "./Accueil.css";

const API_URL = "http://localhost:3002";

function Accueil() {
  const [snippets, setSnippets] = useState([]);
  const [tags, setTags] = useState([]);
  const [search, setSearch] = useState("");
  const [language, setLanguage] = useState("");
  const [tag, setTag] = useState("");

  useEffect(() => {
    let url = `${API_URL}/snippets`;
    const params: string[] = [];

    if (search) params.push(`search=${search}`);
    if (language) params.push(`language=${language}`);
    if (tag) params.push(`tag=${tag}`);

    if (params.length > 0) url += `?${params.join("&")}`;

    fetch(url)
      .then((res) => res.json())
      .then((data) => setSnippets(data))
      .catch((err) => console.error(err));
  }, [search, language, tag]);

  useEffect(() => {
  fetch(`${API_URL}/snippets-tags`)
    .then((res) => res.json())
    .then((data) => setTags(data))
    .catch((err) => console.error(err));
}, []);


  return (
    <div className="accueil-page">
      <h1 className="title">SnipShare</h1>

      <div className="auth-links">
        <a href="/connexion">Connexion</a>
        <a href="/inscription">Inscription</a>
      </div>

      <div className="form">
        <input
          type="text"
          placeholder="Rechercher un Snippet…"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        <select value={language} onChange={(e) => setLanguage(e.target.value)}>
          <option value="">Langage</option>
          <option value="1">JavaScript</option>
          <option value="2">Python</option>
          <option value="3">SQL</option>
        </select>

        <select value={tag} onChange={(e) => setTag(e.target.value)}>
          <option value="">Étiquette</option>
          <option value="1">Frontend</option>
          <option value="2">Backend</option>
        </select>

        <button>Créer un Snippet</button>
      </div>


      <ul className="snippet-list">
  {snippets.map((s: any) => {
    const snippetTags = tags
      .filter((t: any) => t.id_snippet === s.id_snippet)
      .map((t: any) => t.etiquette)
      .join(", ");

    return (
      <li key={s.id_snippet}>
        <span className="dot">•</span> <strong>{s.titre}</strong> — {s.contenu}
        <br />
        <span className="snippet-tags">{snippetTags}</span>
      </li>
    );
  })}
</ul>

    </div>
  );
}

export default Accueil;
