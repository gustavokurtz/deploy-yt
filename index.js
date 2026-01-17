import express from 'express';

const app = express();
const PORT = 3000;

app.get('/health', (req, res) => {
  res.json({ status: 'ok' });
});

app.get('/search', (req, res) => {
  const { q } = req.query;
  res.json({ query: q || null, message: q ? `Você buscou: ${q}` : 'Nenhuma query fornecida' });
});

app.listen(PORT, () => {
  console.log(`Servidor rodando em http://localhost:${PORT}`);
});
