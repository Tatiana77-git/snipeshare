
CREATE TABLE Utilisateur (
    id_utilisateur SERIAL PRIMARY KEY,
    nom VARCHAR(50) NOT NULL,
    email VARCHAR(100) NOT NULL UNIQUE,
    mot_de_passe VARCHAR(100) NOT NULL
);


CREATE TABLE Etiquette (
    id_etiquette SERIAL PRIMARY KEY,
    nom VARCHAR(50) NOT NULL
);


CREATE TABLE Langage (
    id_langage SERIAL PRIMARY KEY,
    nom VARCHAR(50) NOT NULL
);

CREATE TABLE Snippet (
    id_snippet SERIAL PRIMARY KEY,
    titre VARCHAR(100) NOT NULL,
    contenu TEXT NOT NULL,
    visibilite VARCHAR(20) NOT NULL CHECK (visibilite IN ('public', 'prive')),
    date_creation TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    id_utilisateur INTEGER NOT NULL REFERENCES Utilisateur(id_utilisateur),
    id_langage INTEGER NOT NULL REFERENCES Langage(id_langage)
);

CREATE TABLE Aimer (
    id_utilisateur INTEGER NOT NULL REFERENCES Utilisateur(id_utilisateur),
    id_snippet INTEGER NOT NULL REFERENCES Snippet(id_snippet),
    PRIMARY KEY (id_utilisateur, id_snippet)
);


CREATE TABLE Commenter (
    id_commentaire SERIAL PRIMARY KEY,
    contenu TEXT NOT NULL,
    date_commentaire TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    id_utilisateur INTEGER NOT NULL REFERENCES Utilisateur(id_utilisateur),
    id_snippet INTEGER NOT NULL REFERENCES Snippet(id_snippet)
);


CREATE TABLE Associer (
    id_snippet INTEGER NOT NULL REFERENCES Snippet(id_snippet),
    id_etiquette INTEGER NOT NULL REFERENCES Etiquette(id_etiquette),
    PRIMARY KEY (id_snippet, id_etiquette)
);








