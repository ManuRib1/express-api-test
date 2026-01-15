const express = require('express');
const morgan = require('morgan');
const v1Routes = require('./routes/v1');
const logger = require('./middlewares/logger.middleware');
const swaggerSetup = require('./config/swagger');
const rateLimit = require('express-rate-limit');
const errorLogger = require('./middlewares/error.logger.middleware');
const errorMiddleware = require('./middlewares/error.middleware');


const app = express();

app.use(express.json());

const globalLimiter = rateLimit({
    windowMs: 60 * 60 * 1000, // 1 heure
    max: 100,
    message: { message: "Trop de requêtes depuis cette IP, réessayez plus tard." }
});
app.use(globalLimiter);

app.use(logger);
app.use(morgan('dev'));
app.use('/api/v1', v1Routes);
app.use('/uploads', express.static('uploads'));
swaggerSetup(app);
app.use(errorLogger);
app.use(errorMiddleware);
module.exports = app;