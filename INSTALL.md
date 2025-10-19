# 🚀 Guia de Instalação - Clínica Mais Saúde

## 📋 Pré-requisitos

Antes de começar, certifique-se de ter instalado:

- **Node.js** 18+ e npm
- **Docker** e Docker Compose (recomendado)
- **PostgreSQL** 15+ (se não usar Docker)
- **Git**

## ⚡ Instalação Rápida com Docker

### 1. Clonar o repositório
```bash
cd c:\Users\ClairtonLima\CascadeProjects\Clinica
```

### 2. Configurar variáveis de ambiente

**Backend (.env):**
```bash
cd backend
cp .env.example .env
```

Edite o arquivo `.env` com suas configurações:
```env
DATABASE_URL="postgresql://postgres:postgres@postgres:5432/clinica_db"
JWT_SECRET="seu-secret-super-seguro-aqui-mude-em-producao"
JWT_REFRESH_SECRET="seu-refresh-secret-aqui"
SMTP_HOST="smtp.gmail.com"
SMTP_USER="seu-email@gmail.com"
SMTP_PASS="sua-senha-de-app"
```

### 3. Subir os containers Docker

Na raiz do projeto:
```bash
docker-compose up -d
```

Isso irá:
- ✅ Criar o banco PostgreSQL
- ✅ Construir e iniciar o backend (porta 3000)
- ✅ Construir e iniciar o frontend (porta 4200)

### 4. Executar migrations e seed

```bash
# Gerar client do Prisma
docker-compose exec backend npm run prisma:generate

# Executar migrations
docker-compose exec backend npm run prisma:migrate

# Popular banco com dados iniciais
docker-compose exec backend npm run prisma:seed
```

### 5. Acessar a aplicação

- **Frontend**: http://localhost:4200
- **Backend API**: http://localhost:3000
- **Swagger Docs**: http://localhost:3000/api-docs
- **Prisma Studio**: `docker-compose exec backend npm run prisma:studio`

## 💻 Instalação Manual (Desenvolvimento)

### Backend

```bash
cd backend

# Instalar dependências
npm install

# Configurar .env
cp .env.example .env
# Edite o .env com suas configurações

# Gerar Prisma Client
npm run prisma:generate

# Executar migrations
npm run prisma:migrate

# Seed do banco de dados
npm run prisma:seed

# Iniciar servidor em modo desenvolvimento
npm run dev
```

### Frontend

```bash
cd frontend

# Instalar dependências
npm install

# Iniciar em modo desenvolvimento
npm start
```

O frontend estará disponível em http://localhost:4200

## 📱 Credenciais Padrão

Após o seed, use estas credenciais para login:

| Perfil | Email | Senha |
|--------|-------|-------|
| **Admin** | admin@clinicamaissaude.com.br | admin123 |
| **Médico** | medico@clinicamaissaude.com.br | medico123 |
| **Atendente** | atendente@clinicamaissaude.com.br | atendente123 |
| **Paciente** | paciente@example.com | paciente123 |

⚠️ **IMPORTANTE**: Altere essas senhas em produção!

## 🔧 Comandos Úteis

### Backend

```bash
# Desenvolvimento
npm run dev

# Build
npm run build

# Produção
npm start

# Prisma Studio (visualizar banco)
npm run prisma:studio

# Testes
npm test

# Gerar nova migration
npm run prisma:migrate
```

### Frontend

```bash
# Desenvolvimento
npm start

# Build de produção
npm run build

# Testes
npm test

# Lint
npm run lint
```

### Docker

```bash
# Iniciar todos os serviços
docker-compose up -d

# Parar serviços
docker-compose down

# Ver logs
docker-compose logs -f

# Reiniciar um serviço específico
docker-compose restart backend
docker-compose restart frontend

# Rebuild (após mudanças no código)
docker-compose up -d --build

# Limpar tudo (cuidado: apaga dados!)
docker-compose down -v
```

## 🗄️ Banco de Dados

### Acessar PostgreSQL

```bash
# Via Docker
docker-compose exec postgres psql -U postgres -d clinica_db

# Localmente
psql -U postgres -d clinica_db
```

### Backup

```bash
# Criar backup
docker-compose exec postgres pg_dump -U postgres clinica_db > backup.sql

# Restaurar backup
docker-compose exec -T postgres psql -U postgres clinica_db < backup.sql
```

## 📧 Configuração de Email (SMTP)

Para habilitar notificações por email:

1. **Gmail**: 
   - Habilite "Verificação em duas etapas"
   - Gere uma "Senha de app" em https://myaccount.google.com/apppasswords
   - Use essa senha no `.env` em `SMTP_PASS`

2. **Outros provedores**: Configure host, porta e credenciais adequadamente

## 📲 Configuração de SMS (Twilio - Opcional)

1. Crie uma conta em https://www.twilio.com
2. Obtenha suas credenciais
3. Configure no `.env`:
```env
TWILIO_ACCOUNT_SID="seu-account-sid"
TWILIO_AUTH_TOKEN="seu-auth-token"
TWILIO_PHONE="+5585999999999"
```

## 🐛 Troubleshooting

### Erro de conexão com banco de dados

```bash
# Verificar se PostgreSQL está rodando
docker-compose ps

# Ver logs do postgres
docker-compose logs postgres

# Resetar banco (CUIDADO: apaga dados!)
docker-compose exec backend npm run prisma:migrate:reset
```

### Erro ao instalar dependências

```bash
# Limpar cache e reinstalar
rm -rf node_modules package-lock.json
npm install
```

### Porta já em uso

```bash
# Mudar porta no docker-compose.yml
# Ou parar processo que está usando a porta
# Windows:
netstat -ano | findstr :3000
taskkill /PID [PID] /F

# Linux/Mac:
lsof -ti:3000 | xargs kill -9
```

### Prisma Client desatualizado

```bash
npm run prisma:generate
```

## 🔐 Segurança

### Antes de ir para produção:

1. ✅ Altere todas as senhas padrão
2. ✅ Gere novos secrets JWT fortes
3. ✅ Configure HTTPS/SSL
4. ✅ Habilite firewall
5. ✅ Configure backup automático do banco
6. ✅ Revise variáveis de ambiente
7. ✅ Ative rate limiting
8. ✅ Configure CORS adequadamente

## 📚 Documentação Adicional

- **API**: http://localhost:3000/api-docs (Swagger)
- **Prisma Schema**: `backend/prisma/schema.prisma`
- **Rotas Frontend**: `frontend/src/app/app-routing.module.ts`

## ☎️ Suporte

Para dúvidas ou problemas:

- 📞 0800 100 3213
- 📞 (85) 3334-5678
- 📧 suporte@clinicamaissaude.com.br

---

**Desenvolvido para Clínica Mais Saúde** 🏥
