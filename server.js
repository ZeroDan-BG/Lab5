const express = require('express');
const path = require('path');
const cors = require('cors');
const loggerMiddleware = require('./middleware/logger');
const productRoutes = require('./routes/productRoutes');

require('dotenv').config();
const app = express();
const PORT = process.env.PORT || 3000;

//middlewares globaux integres a express(remplace body-parser)
app.use(express.json()); //permet de parser le corps des requetes en JSON
app.use(cors());

//application de notre middleware personalise
app.use(loggerMiddleware);

//pages statiques
app.use('/assets', express.static(path.join(__dirname, 'assets')));
app.use('/data_src', express.static(path.join(__dirname, 'data_src')));
app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'index.html'));
});

//appication du routeur classique avec le prefixe '/api'
app.use('/api', productRoutes);

//demarrage du serveur
app.listen(PORT, () => {
    console.log(`Serveur démarré sur le port ${PORT}`);
});
