const express = require('express');
const app = express();
const port = 80;

app.get('/', async (req, res) => {
    try {
      const response = await fetch(`${process.env.API_URL}/messages`);
      const messages = await response.json();
  
      // AJOUT : On vérifie si la réponse est bien un tableau
      if (!Array.isArray(messages)) {
        console.error("L'API a renvoyé une erreur :", messages);
        return res.status(500).send("L'API a rencontré un problème avec la base de données. Vérifie les logs du terminal.");
      }
  
      let html = `
        <html>
        <head><title>Forum Anonyme - Lecture</title></head>
        <body style="font-family: sans-serif; padding: 20px;">
          <h1>Messages du forum</h1>
          <hr>
      `;
  
      if (messages.length === 0) {
        html += `<p>Aucun message pour le moment.</p>`;
      } else {
        messages.forEach(msg => {
          const date = new Date(msg.created_at).toLocaleString('fr-FR');
          html += `
            <div style="background: #f4f4f4; padding: 10px; margin-bottom: 10px; border-radius: 5px;">
              <strong>${msg.pseudo}</strong> <em>(${date})</em>
              <p>${msg.content}</p>
            </div>
          `;
        });
      }
  
      html += `</body></html>`;
      res.send(html);
  
    } catch (error) {
      console.error("Erreur de communication avec l'API :", error);
      res.status(500).send("Erreur lors de la connexion à l'API.");
    }
  });

app.listen(port, () => console.log(`Service Thread en écoute sur le port ${port}`));