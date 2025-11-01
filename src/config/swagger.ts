import swaggerJsdoc from 'swagger-jsdoc';
import swaggerUi from 'swagger-ui-express';
import { Express } from 'express';

const options: swaggerJsdoc.Options = {
  definition: {
    openapi: '3.0.0',
    info: {
      title: 'Talent Backend API',
      version: '1.0.0',
      description: 'Backend API for user management with authentication and authorization',
      contact: {
        name: 'API Support',
      },
    },
    servers: [
      {
        url: 'http://localhost:9090',
        description: 'Development server',
      },
    ],
    components: {
      securitySchemes: {
        bearerAuth: {
          type: 'http',
          scheme: 'bearer',
          bearerFormat: 'JWT',
        },
      },
      schemas: {
        User: {
          type: 'object',
          properties: {
            firstName: { type: 'string' },
            lastName: { type: 'string' },
            birthDate: { type: 'string', format: 'date' },
            city: { type: 'string' },
            country: { type: 'string' },
            avatar: { type: 'string' },
            company: { type: 'string' },
            jobPosition: { type: 'string' },
            mobile: { type: 'string' },
            username: { type: 'string' },
            email: { type: 'string' },
            password: { type: 'string' },
            role: { type: 'string', enum: ['admin', 'user'] },
          },
        },
        AuthRequest: {
          type: 'object',
          required: ['username', 'password'],
          properties: {
            username: { type: 'string' },
            password: { type: 'string' },
          },
        },
        AuthResponse: {
          type: 'object',
          properties: {
            accessToken: { type: 'string' },
          },
        },
        BatchImportResult: {
          type: 'object',
          properties: {
            totalRecords: { type: 'integer' },
            importedRecords: { type: 'integer' },
            failedRecords: { type: 'integer' },
          },
        },
      },
    },
  },
  apis: ['./src/controllers/*.ts', './src/routes/*.ts'],
};

const swaggerSpec = swaggerJsdoc(options);

export const setupSwagger = (app: Express): void => {
  app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(swaggerSpec));
  console.log('✓ Swagger documentation available at http://localhost:9090/api-docs');
};
