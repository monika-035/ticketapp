const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');

const app = express();


app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));


mongoose.connect('mongodb://127.0.0.1:27017/ticketDB')
  .then(() => console.log('MongoDB connected...'))
  .catch(err => console.log(err));


const ticketroute = require('./route/Ticketroutes');
app.use('/api/tickets', ticketroute);


app.listen(5000, () => {
  console.log('Server is running on port 5000');
});