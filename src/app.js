const express = require('express');
const path = require('path');
const bodyParser = require('body-parser');
const brainrotRouter = require('./routes/brainrotRouter');

const app = express();

app.set('views', path.join(__dirname, 'views'));
app.set('view engine', 'ejs');

app.use(express.static(path.join(__dirname, 'public'))); 
app.use(bodyParser.urlencoded({ extended: true }));
app.use(bodyParser.json());

app.use('/', brainrotRouter);

app.use((req, res) => {
    res.status(404).render('pages/error', { message: 'Strona nie została znaleziona (404)' });
});

module.exports = app;