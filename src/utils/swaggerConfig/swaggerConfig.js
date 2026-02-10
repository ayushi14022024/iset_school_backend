// swaggerConfig.js
const path = require('path');
const swaggerJsDoc = require('swagger-jsdoc');

const getSwaggerSpecs = () => {
    const options = {
        definition: {
            openapi: "3.0.0",
            info: {
                title: "ISET_SCHOOL",
                version: "1.0.0",
                description: "This is an event booking website backend documented with Swagger",
                contact: {
                    name: "swagger.json",
                    url: `http://localhost:${process.env.PORT}` + `/api-docs/swagger.json`,
                },
            },
            components: {
                securitySchemes: {
                    bearerAuth: {
                        type: "http",
                        scheme: "bearer",
                        bearerFormat: "JWT", // Fix typo here
                    },
                },
            },
            security: [
                {
                    bearerAuth: [],
                },
            ],
            servers: [
                {
                    url: "http://localhost:10039/",
                    description: "development server",
                },
                {
                    url: "http://3.219.82.83:10039/",
                    description: "staging server",
                },
            ],
        },
        apis: [`${path.join(__dirname, "./routes/*/*.js")}`],
    };

    return swaggerJsDoc(options);
};

module.exports = { getSwaggerSpecs };
