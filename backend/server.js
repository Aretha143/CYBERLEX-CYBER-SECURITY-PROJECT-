const express = require('express');

const bodyParser = require('body-parser');

const mongoose = require('mongoose');

const cors = require('cors');

const app = express();

const port = process.env.PORT || 5000;

// Use CORS and bodyParser middleware

app.use(cors());

app.use(bodyParser.json());

// Connect to MongoDB

const dbURI = 'mongodb://localhost:27017/cyberlaws';

mongoose.connect(dbURI, { useNewUrlParser: true, useUnifiedTopology: true })

.then(() => console.log('MongoDB connected'))
.catch(err => console.log(err));
// Use routes

const newsRouter = require('./routes/news');

const lawsRouter = require('./routes/laws');

const pressReleasesRouter = require('./routes/pressReleases');

app.use('/api/news', newsRouter);

app.use('/api/laws', lawsRouter);

app.use('/api/press-releases', pressReleasesRouter);

// Start server

app.listen(port, () => {

console.log(`Server running on port ${port}`);
});