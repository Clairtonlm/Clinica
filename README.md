# Sistema de Gestão Clínica Mais Saúde

Sistema web profissional para gestão de clínica médica com agendamento de consultas e exames, cadastro de médicos, pacientes e funcionários.

## 🚀 Tecnologias

### Backend
- Node.js + Express + TypeScript
- PostgreSQL com Prisma ORM
- Autenticação JWT com Refresh Tokens
- Bcrypt para hash de senhas
- Swagger/OpenAPI para documentação
- Multer para upload de arquivos
- Nodemailer para envio de emails
- Rate limiting e segurança

### Frontend
- Angular 18+ (última versão estável)
- Bootstrap 5 (responsivo)
- FullCalendar para visualização de agendas
- Angular Material (opcional)
- Internacionalização (i18n) em PT-BR

### DevOps
- Docker & Docker Compose
- PostgreSQL containerizado
- Ambiente de desenvolvimento e produção

## 📋 Funcionalidades

### Perfis de Usuário
- **Admin**: Gerenciamento completo do sistema
- **Atendente**: Agendamento de consultas/exames, cadastro de pacientes
- **Médico**: Visualização de agenda, confirmação de consultas, prontuários
- **Paciente**: Acesso ao portal, visualização de agendamentos e resultados
- **Recepção**: Similar à atendente

### Principais Recursos
- ✅ Sistema de autenticação e autorização por roles
- ✅ Cadastro CRUD completo (pacientes, médicos, especialidades, exames)
- ✅ Agendamento de consultas e exames
- ✅ Calendário visual (mensal/semanal/diário)
- ✅ Gestão de horários e disponibilidade médica
- ✅ Notificações por email/SMS
- ✅ Upload e visualização de resultados de exames
- ✅ Histórico de atendimentos
- ✅ Relatórios de ocupação e faturamento
- ✅ Logs de auditoria
- ✅ Recuperação de senha por email

## 🏗️ Estrutura do Projeto

```
clinica-mais-saude/
├── backend/                 # API Node.js + Express
│   ├── src/
│   │   ├── controllers/    # Controladores
│   │   ├── services/       # Lógica de negócio
│   │   ├── middleware/     # Middlewares (auth, validation)
│   │   ├── routes/         # Rotas da API
│   │   ├── config/         # Configurações
│   │   ├── utils/          # Utilitários
│   │   └── server.ts       # Entrada da aplicação
│   ├── prisma/
│   │   └── schema.prisma   # Schema do banco
│   ├── uploads/            # Arquivos enviados
│   ├── .env.example
│   ├── Dockerfile
│   └── package.json
├── frontend/               # Aplicação Angular
│   ├── src/
│   │   ├── app/
│   │   │   ├── core/      # Guards, interceptors, services
│   │   │   ├── shared/    # Componentes compartilhados
│   │   │   ├── modules/   # Módulos por feature
│   │   │   └── app.module.ts
│   │   ├── assets/
│   │   └── environments/
│   ├── Dockerfile
│   └── package.json
├── docker-compose.yml
└── README.md
```

## 🔧 Setup e Instalação

### Pré-requisitos
- Node.js 18+ e npm
- Docker e Docker Compose
- PostgreSQL (ou via Docker)

### 1️⃣ Clonar o repositório
```bash
git clone <repo-url>
cd clinica-mais-saude
```

### 2️⃣ Configurar Backend

```bash
cd backend
npm install

# Copiar e configurar variáveis de ambiente
cp .env.example .env
# Edite o .env com suas configurações
```

**Variáveis de ambiente (.env):**
```env
DATABASE_URL="postgresql://postgres:postgres@localhost:5432/clinica_db"
JWT_SECRET="seu-secret-super-seguro-aqui"
JWT_REFRESH_SECRET="seu-refresh-secret-aqui"
JWT_EXPIRES_IN="15m"
JWT_REFRESH_EXPIRES_IN="7d"

SMTP_HOST="smtp.gmail.com"
SMTP_PORT=587
SMTP_USER="seu-email@gmail.com"
SMTP_PASS="sua-senha-app"

TWILIO_ACCOUNT_SID=""
TWILIO_AUTH_TOKEN=""
TWILIO_PHONE=""

PORT=3000
NODE_ENV="development"
```

### 3️⃣ Configurar Frontend

```bash
cd frontend
npm install
```

### 4️⃣ Usando Docker Compose (Recomendado)

```bash
# Na raiz do projeto
docker-compose up -d

# Rodar migrations
docker-compose exec backend npm run prisma:migrate

# Seed inicial (usuário admin)
docker-compose exec backend npm run seed
```

### 5️⃣ Desenvolvimento Local (sem Docker)

**Terminal 1 - Backend:**
```bash
cd backend
npm run dev
```

**Terminal 2 - Frontend:**
```bash
cd frontend
npm start
```

**Terminal 3 - Banco de dados:**
```bash
# Se não usar Docker para o PostgreSQL
npm run prisma:migrate
npm run prisma:studio  # Interface visual do banco
```

## 📡 API Endpoints

### Autenticação
- `POST /api/auth/login` - Login
- `POST /api/auth/refresh` - Renovar token
- `POST /api/auth/forgot` - Recuperar senha
- `POST /api/auth/reset` - Resetar senha
- `POST /api/auth/register` - Registrar novo usuário

### Usuários
- `GET /api/users` - Listar usuários (admin)
- `POST /api/users` - Criar usuário (admin)
- `GET /api/users/:id` - Buscar usuário
- `PUT /api/users/:id` - Atualizar usuário
- `DELETE /api/users/:id` - Deletar usuário (admin)

### Pacientes
- `GET /api/pacientes` - Listar pacientes
- `POST /api/pacientes` - Criar paciente
- `GET /api/pacientes/:id` - Buscar paciente
- `PUT /api/pacientes/:id` - Atualizar paciente
- `DELETE /api/pacientes/:id` - Deletar paciente

### Médicos
- `GET /api/medicos` - Listar médicos
- `POST /api/medicos` - Criar médico
- `GET /api/medicos/:id` - Buscar médico
- `GET /api/medicos/:id/agenda` - Ver agenda do médico
- `PUT /api/medicos/:id` - Atualizar médico

### Agendamentos
- `GET /api/agendamentos` - Listar agendamentos
- `POST /api/agendamentos` - Criar agendamento
- `GET /api/agendamentos/:id` - Buscar agendamento
- `PUT /api/agendamentos/:id` - Atualizar agendamento
- `PUT /api/agendamentos/:id/status` - Atualizar status
- `DELETE /api/agendamentos/:id` - Cancelar agendamento

### Exames
- `GET /api/exames` - Listar exames
- `POST /api/exames` - Criar exame
- `GET /api/exames/:id` - Buscar exame
- `POST /api/exames/:id/resultado` - Upload resultado
- `GET /api/exames/:id/resultado` - Download resultado

### Relatórios
- `GET /api/relatorios/ocupacao` - Relatório de ocupação
- `GET /api/relatorios/faturamento` - Relatório de faturamento

**Documentação completa:** http://localhost:3000/api-docs (Swagger UI)

## 📱 Contatos da Clínica

- Telefone 1: 0800 100 3213
- Telefone 2: (85) 3334-5678

## 🧪 Testes

```bash
# Backend
cd backend
npm test              # Testes unitários
npm run test:watch    # Modo watch
npm run test:coverage # Cobertura

# Frontend
cd frontend
npm test              # Testes unitários
npm run e2e           # Testes E2E com Cypress
```

## 🔒 Segurança

- Senhas hasheadas com bcrypt (salt rounds: 10)
- Tokens JWT com expiração
- Refresh tokens para sessões longas
- Rate limiting em endpoints sensíveis
- Validação e sanitização de inputs
- Proteção CSRF
- CORS configurado
- Headers de segurança (Helmet)

## 📊 Modelo de Dados

### Principais Entidades
- **Users**: Usuários do sistema com roles
- **Medicos**: Dados específicos dos médicos (CRM, especialidades)
- **Pacientes**: Dados dos pacientes (CPF, convênio)
- **Especialidades**: Tipos de especialidades médicas
- **Agendas**: Horários de atendimento dos médicos
- **Agendamentos**: Consultas marcadas
- **Exames**: Exames solicitados e realizados
- **Logs**: Auditoria de ações críticas

## 🚀 Deploy

### Produção com Docker

```bash
# Build das imagens
docker-compose -f docker-compose.prod.yml build

# Subir containers
docker-compose -f docker-compose.prod.yml up -d

# Verificar logs
docker-compose logs -f
```

### Variáveis de Produção
- Configurar `NODE_ENV=production`
- Usar secrets seguros para JWT
- Configurar SSL/TLS
- Usar serviços gerenciados para PostgreSQL
- Configurar backup automático do banco

## 📝 Licença

Este projeto é proprietário da Clínica Mais Saúde.

## 👥 Equipe de Desenvolvimento

Desenvolvido para a Clínica Mais Saúde - Sistema de Gestão Médica
