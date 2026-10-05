import path from "node:path";
import { fileURLToPath } from "node:url";

import swaggerJSDoc from "swagger-jsdoc";
import swaggerUi from "swagger-ui-express";
import env from "./env.config.js";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const srcDir = path.resolve(__dirname, "..").replaceAll("\\", "/");

const swaggerDefinition = {
  openapi: "3.0.0",
  info: {
    title: env.APP_NAME,
    version: "1.0.0",
    description: "HireShala Backend API documentation",
  },
  servers: [
    {
      url: env.API_BASE_URL,
      description: `${env.NODE_ENV} server`,
    },
    {
      url: "https://hireshala.onrender.com",
      description: "Production server (Render)",
    },
  ],
  components: {
    securitySchemes: {
      bearerAuth: {
        type: "http",
        scheme: "bearer",
        bearerFormat: "JWT",
      },
    },
  },
};

const swaggerSpec = swaggerJSDoc({
  definition: swaggerDefinition,
  apis: [
    `${srcDir}/modules/**/*.routes.js`,
    `${srcDir}/modules/**/*.controller.js`,
    `${srcDir}/routes/**/*.js`,
  ],
});

export const setupSwagger = (app) => {
  if (!env.SWAGGER_ENABLED) return;

  app.get(`${env.SWAGGER_PATH}.json`, (req, res) => {
    res.setHeader("Content-Type", "application/json");
    res.send(swaggerSpec);
  });

  app.use(
    env.SWAGGER_PATH,
    swaggerUi.serve,
    swaggerUi.setup(swaggerSpec, {
      explorer: true,
      customSiteTitle: `${env.APP_NAME} Docs`,
    })
  );
};

export default swaggerSpec;
