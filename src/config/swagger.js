const swaggerJsdoc = require('swagger-jsdoc');
const swaggerUi = require('swagger-ui-express');

const options = {
    definition: {
        openapi: '3.0.0',
        info: {
            title: 'API Auth & Users',
            version: '1.0.0',
            description: 'API JWT simple avec login, register et profile'
        },
        components: {
            securitySchemes: {
                bearerAuth: {
                    type: 'http',
                    scheme: 'bearer',
                    bearerFormat: 'JWT'
                }
            }
        },
        security: [{ bearerAuth: [] }],
        servers: [
            { url: 'http://localhost:3000/api/v1' }
        ]
    },
    apis: ['./src/modules/v1/**/*.js'],
};

const specs = swaggerJsdoc(options);

module.exports = (app) => {
    app.use('/api/docs', swaggerUi.serve, swaggerUi.setup(specs));
};
