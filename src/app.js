const express = require('express');
const morgan = require('morgan');
const routes = require('./routes');
const logger = require('./middlewares/logger.middleware');
const rateLimit = require('express-rate-limit');

const globalLimiter = rateLimit({
    windowMs: 60 * 60 * 1000, // 1 heure
    max: 100,
    message: { message: "Trop de requêtes depuis cette IP, réessayez plus tard." }
});

const loginLimiter = rateLimit({
    windowMs: 15 * 60 * 1000, // 15 minutes
    max: 5, // max 5 tentatives
    message: { message: "Trop de tentatives de login. Réessayez dans 15 minutes." },
    standardHeaders: true,
    legacyHeaders: false,
});

const app = express();

app.use(express.json());
app.use(globalLimiter);
app.use(loginLimiter);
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
