const express = require('express');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;
// Set GREETING on the deployment platform; falls back to the default when it isn't set
const greeting = process.env.GREETING || 'Hello from your deployed app!';

app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));

app.get('/api/message', (req, res) => {
  res.json({ message: greeting });
});

app.post('/api/notes', (req, res) => {
  const { name, note } = req.body;
  if (!name || !note) {
    return res.status(400).json({ error: 'Both name and note are required.' });
  }
  res.status(201).json({ message: 'Note received!', data: { name, note } });
});

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
