const express = require('express');
const mongoose = require('mongoose');
require('dotenv').config();

const blogRoutes = require('./routes/blogRoutes');

const app = express();

app.use(express.json());

// routes
app.use(express.json());
app.use(express.static('public'));
app.use('/blogs', blogRoutes);

// test
app.get('/', (req, res) => {
  res.send('Blog API is running');
});

// db
mongoose
  .connect(process.env.MONGO_URI)
  .then(() => console.log('MongoDB connected'))
  .catch((err) => console.error(err));

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});