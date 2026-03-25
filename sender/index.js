const express = require('express');
const app = express();
const port = 8080;

app.use(express.urlencoded({ extended: true }));

app.get('/', (req, res) => {
  res.send(`
    <html>
    <head><title>Forum Anonyme - Écriture</title></head>
    <body style="font-family: sans-serif; padding: 20px;">
      <h1>Écrire un message</h1>
      <form action="/send" method="POST" style="display: flex; flex-direction: column; width: 300px;">
        <input type="text" name="pseudo" placeholder="Votre pseudonyme unique" required style="margin-bottom: 10px; padding: 5px;" />
        <textarea name="content" placeholder="Votre message" required style="margin-bottom: 10px; padding: 5px; height: 100px;"></textarea>
        <button type="submit" style="padding: 10px; cursor: pointer;">Publier</button>
      </form>
    </body>
    </html>
  `);
});

app.post('/send', async (req, res) => {
  const { pseudo, content } = req.body;
  
  try {
    await fetch(`${process.env.API_URL}/messages`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ pseudo, content })
    });
    
    res.send(`
      <p>Message envoyé avec succès !</p>
      <a href="/">Écrire un autre message</a>
    `);
  } catch (error) {
    console.error(error);
    res.status(500).send("Erreur lors de l'envoi du message à l'API.");
  }
});

app.listen(port, () => console.log(`Service Sender en écoute sur le port ${port}`));