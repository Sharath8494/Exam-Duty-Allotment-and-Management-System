const express = require('express');
const authRoutes = require('./routes/authRoutes');
const examRoutes = require('./routes/examRoutes');
const db=require('./config/db');
const app = express();
const port = 3000;
const cors = require('cors');
const bodyParser = require('body-parser');
const userRoutes = require('./routes/userRoutes');
const path = require('path');


app.use(express.static(path.join(__dirname, 'uploads')));

app.use((req, res, next) => {
    console.log(`${req.method} ${req.originalUrl}`);
    next();
  });
  
app.use(cors());
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true })); 

app.use('/api/v1/users', userRoutes);
app.use('/api/v1/auth', authRoutes);
app.use("/api/v1/exam", examRoutes);

app.get('/', (req, res) => {
    res.send('Hello World!');
    });

app.listen(port, () => {
    console.log(`Example app listening on port ${port}`);
});
