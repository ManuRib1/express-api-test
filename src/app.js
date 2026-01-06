const express = require('express');
const morgan = require('morgan');
const routes = require('./routes');
const logger = require('./middlewares/logger.middleware');


const app = express();

app.use(express.json());
app.use(logger);
app.use(morgan('dev'));

app.use(morgan(function (tokens, req, res) {
    return [
        tokens.method(req, res),
        tokens.url(req, res),
        tokens.status(req, res),
        tokens['response-time'](req, res), 'ms',
        JSON.stringify(req.body)
    ].join(' ');
}));

app.use('/api', routes);

module.exports = app;
