const { createLogger, transports, format } = require('winston');
const path = require('path');

const logger = createLogger({
    level: 'info',
    format: format.combine(
        format.timestamp({ format: 'YYYY-MM-DD HH:mm:ss' }),
        format.json()
    ),
    transports: [
        new transports.File({ filename: path.join(__dirname, '../../logs/api.log') }),
        new transports.Console({ format: format.simple() })
    ] //
}); //

module.exports = (req, res, next) => {
    logger.info({
        method: req.method,
        url: req.originalUrl,
        body: req.body || {},
        query: req.query || {},
        headers: req.headers
    });
    next();
};
