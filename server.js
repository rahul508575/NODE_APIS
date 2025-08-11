const express = require('express');
const app = express();
const userRoutes = require('./routes/userRoutes');
const logger = require('./middleware/logger');

app.use(express.json());         // Body parser middleware
app.use(logger);                 // Custom middleware

app.use('/users', userRoutes);   // Route mount

app.listen(3000, () => {
  console.log('Server started on port 3000');
});
