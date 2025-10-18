require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');

const app = express();
const PORT = process.env.PORT || 5000;

app.use(express.json());

mongoose.connect(process.env.DATABASE_URL)
  .then(() => {
    console.log('Lidhja me MongoDB u realizua me sukses.');
    app.listen(PORT, () => {
      console.log(`Serveri eshte duke degjuar ne portin ${PORT}`);
    });
  })
  .catch((err) => {
    console.error('Gabim ne lidhjen me MongoDB:', err.message);
  });

const tableRoutes = require('./routes/table.routes');
app.use('/api/tables', tableRoutes);


const productRoutes = require('./routes/product.routes');
app.use('/api/products', productRoutes);

const orderRoutes = require('./routes/order.routes');
app.use('/api/orders', orderRoutes);

app.get('/', (req, res) => {
  res.send('Serveri i POS eshte aktiv dhe i lidhur me DB!');
});