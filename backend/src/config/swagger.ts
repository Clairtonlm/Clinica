import swaggerJsdoc from 'swagger-jsdoc';

const options: swaggerJsdoc.Options = {
  definition: {
    openapi: '3.0.0',
    info: {
      title: 'Clínica Mais Saúde - API',
      version: '1.0.0',
      description: 'API RESTful para Sistema de Gestão de Clínica Médica',
      contact: {
        name: 'Clínica Mais Saúde',
        email: 'contato@clinicamaissaude.com.br',
      },
    },
    servers: [
      {
        url: 'http://localhost:3000',
        description: 'Desenvolvimento',
      },
      {
        url: 'https://api.clinicamaissaude.com.br',
        description: 'Produção',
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
    },
    security: [
      {
        bearerAuth: [],
      },
    ],
    tags: [
      { name: 'Auth', description: 'Autenticação e autorização' },
      { name: 'Users', description: 'Gerenciamento de usuários' },
      { name: 'Pacientes', description: 'Gerenciamento de pacientes' },
      { name: 'Médicos', description: 'Gerenciamento de médicos' },
      { name: 'Especialidades', description: 'Especialidades médicas' },
      { name: 'Agendamentos', description: 'Agendamento de consultas' },
      { name: 'Exames', description: 'Gerenciamento de exames' },
      { name: 'Relatórios', description: 'Relatórios e estatísticas' },
    ],
  },
  apis: ['./src/routes/*.ts', './src/controllers/*.ts'],
};

const swaggerSpec = swaggerJsdoc(options);

export default swaggerSpec;
