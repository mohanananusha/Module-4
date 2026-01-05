const swaggerJsdoc = require("swagger-jsdoc");

const options = {
  definition: {
    openapi: "3.0.0",
    info: {
      title: "CRM Backend API",
      version: "1.0.0",
      description: "CRM System API Documentation"
    },
    servers: [
      {
        url: "http://localhost:5000"
      }
    ]
  },
  apis: ["./app/routes/*.js"]
};

module.exports = swaggerJsdoc(options);
