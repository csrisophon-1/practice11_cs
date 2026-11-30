const express = require('express');
const path = require('path');

const app = express();
// Render and Elastic Beanstalk assign the port through an environment variable
const PORT = process.env.PORT || 3000;

app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));

// Practice 9: GET route
app.get('/api/message', (req, res) => {
  res.json({ message: 'Hello from your first Express API!' });
});

// Practice 10: POST route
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
