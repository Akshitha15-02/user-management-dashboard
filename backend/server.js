const express = require('express');
const cors = require('cors');
const db = require('./database');
const userRoutes = require('./routes/users');

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

app.use('/api/users', userRoutes);

app.get('/', (req, res) => {
  res.json({ message: 'User Management API is running' });
});

app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
