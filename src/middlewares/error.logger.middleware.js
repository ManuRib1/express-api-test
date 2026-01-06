const { createLogger, transports, format } = require('winston');
const path = require('path');

const errorLogger = createLogger({
    level: 'error',
    format: format.combine(
        format.timestamp({ format: 'YYYY-MM-DD HH:mm:ss' }),
        format.json()
    ),
    transports: [
        new transports.File({ filename: path.join(__dirname, '../../logs/errors.log') }),
        new transports.Console({ format: format.simple() })
    ]
});

// Middleware d'erreur
module.exports = (err, req, res, next) => {
    errorLogger.error({
        message: err.message,
        stack: err.stack,
        method: req.method,
        url: req.originalUrl
    });
    next(err);
};
