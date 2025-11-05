
TRUNCATE TABLE aimer, associer, commenter, snippet, etiquette, langage, utilisateur RESTART IDENTITY CASCADE;


INSERT INTO utilisateur (nom, email, mot_de_passe)
VALUES 
  ('Tatiana', 'tatiana@example.com', '12345'),
  ('Alex', 'alex@example.com', 'password'),
  ('Marie', 'marie@example.com', 'azerty');


INSERT INTO langage (nom)
VALUES 
  ('JavaScript'),
  ('Python'),
  ('HTML'),
  ('CSS');


INSERT INTO snippet (titre, contenu, visibilite, id_utilisateur, id_langage)
VALUES
  ('Premier snippet', 'console.log("Bonjour le monde!");', 'public', 1, 1),
  ('Deuxième snippet', 'print("Hello world!")', 'public', 2, 2),
  ('Troisième snippet', '<h1>Hello!</h1>', 'public', 3, 3);


INSERT INTO commenter (id_utilisateur, id_snippet, contenu)
VALUES
  (2, 1, 'Super code !'),
  (3, 1, 'Très utile, merci !'),
  (1, 2, 'Cool !');

INSERT INTO etiquette (nom)
VALUES 
  ('Frontend'),
  ('Backend'),
  ('Fullstack');


INSERT INTO associer (id_snippet, id_etiquette)
VALUES
  (1, 1),
  (2, 2),
  (3, 3);


INSERT INTO aimer (id_utilisateur, id_snippet)
VALUES
  (1, 2),
  (2, 1),
  (3, 1);