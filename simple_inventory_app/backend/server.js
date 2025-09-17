require('dotenv').config();
const express = require('express');
const cors = require('cors');
const productsRoutes = require('./routes/products');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 4000;

app.use(cors());
app.use(express.json());

app.use('/api/products', productsRoutes);

app.get('/api/health', (req, res) => res.json({ status: 'ok' }));

const distPath = path.join(__dirname, '..', 'frontend', 'dist');
app.use(express.static(distPath));
app.get('/', (req, res) => res.sendFile(path.join(distPath, 'index.html')));

app.listen(PORT, () => console.log(`Backend running at http://localhost:${PORT}`));