const express = require('express');
const cors = require('cors');
const mongoose = require('mongoose');
require('dotenv').config();
const app = express();
app.use(cors());
app.use(express.json());

const PORT = process.env.PORT || 5000;
mongoose.connect(process.env.MONGO_URI || 'mongodb://localhost/e-commerce', {
  useNewUrlParser: true,
  useUnifiedTopology: true,
}).then(()=>console.log('MongoDB connected')).catch(err=>console.error(err));

const productsRouter = require('./routes/products');
app.use('/api/products', productsRouter);

app.get('/', (req, res) => {
  res.send('E-commerce API is running');
});

app.listen(PORT, () => console.log(`Server listening on port ${PORT}`));
