# 📦 Instalação de Dependências - Clínica Mais Saúde

## ⚡ Método Rápido (Recomendado)

### Windows
```bash
# Execute o script de instalação automática
setup.bat
```

### Linux/Mac
```bash
# Execute o script de instalação automática
bash setup.sh
```

## 🔧 Instalação Manual

Se preferir instalar manualmente ou os scripts automáticos não funcionarem:

### 1. Backend - Instalar Dependências

```bash
cd backend
npm install
```

Isso irá instalar:
- express, cors, helmet, compression, morgan
- @prisma/client, prisma
- bcrypt, jsonwebtoken, uuid
- express-validator, express-rate-limit
- nodemailer, multer
- swagger-jsdoc, swagger-ui-express
- typescript, ts-node, ts-node-dev
- @types/* (tipos TypeScript)

### 2. Gerar Prisma Client

```bash
cd backend
npm run prisma:generate
```

### 3. Frontend - Instalar Dependências

```bash
cd frontend
npm install
```

Isso irá instalar:
- Angular 18 core packages
- Bootstrap 5
- Bootstrap Icons
- FullCalendar
- RxJS
- TypeScript
- Angular CLI

## 🐳 Usando Docker (Sem instalar Node localmente)

Se você tem Docker mas não quer instalar Node.js localmente:

```bash
# Na raiz do projeto
docker-compose up -d

# Aguarde alguns minutos para os containers subirem

# Gerar Prisma Client
docker-compose exec backend npm run prisma:generate

# Executar migrations
docker-compose exec backend npm run prisma:migrate

# Seed do banco
docker-compose exec backend npm run prisma:seed
```

## 📝 Verificar Instalação

### Backend

```bash
cd backend

# Verificar se as dependências foram instaladas
npm list --depth=0

# Verificar se o Prisma Client foi gerado
ls node_modules/.prisma/client

# Testar se compila
npm run build
```

### Frontend

```bash
cd frontend

# Verificar se as dependências foram instaladas
npm list --depth=0

# Verificar Angular CLI
npx ng version

# Testar se compila
npm run build
```

## 🔍 Problemas Comuns

### Erro: "npm not found"

**Solução**: Instale o Node.js
- Windows: https://nodejs.org/en/download/
- Linux (Ubuntu/Debian): `sudo apt install nodejs npm`
- Mac: `brew install node`

### Erro: "EACCES: permission denied"

**Linux/Mac**:
```bash
sudo chown -R $USER:$(id -gn $USER) ~/.config
sudo chown -R $USER:$(id -gn $USER) ~/.npm
```

### Erro: "Cannot find module '@prisma/client'"

```bash
cd backend
npm run prisma:generate
```

### Erro: "Prisma schema not found"

Verifique se o arquivo existe:
```bash
ls backend/prisma/schema.prisma
```

Se não existir, o arquivo foi criado no projeto.

### Erro ao rodar "npm install" - Conflitos de versões

```bash
# Limpar cache
npm cache clean --force

# Remover node_modules e package-lock.json
rm -rf node_modules package-lock.json

# Reinstalar
npm install
```

### Erro: "Port 3000 already in use"

**Windows**:
```cmd
netstat -ano | findstr :3000
taskkill /PID [PID_NUMBER] /F
```

**Linux/Mac**:
```bash
lsof -ti:3000 | xargs kill -9
```

### Erro: "Docker daemon not running"

Inicie o Docker Desktop (Windows/Mac) ou:

**Linux**:
```bash
sudo systemctl start docker
```

## 📊 Tamanho das Instalações

| Componente | Tamanho Aproximado |
|------------|-------------------|
| Backend node_modules | ~250 MB |
| Frontend node_modules | ~400 MB |
| Docker images (todos) | ~1.5 GB |

## ⏱️ Tempo de Instalação

| Método | Tempo Estimado |
|--------|----------------|
| Script automático (Docker) | 5-10 minutos |
| Manual com npm install | 10-15 minutos |
| Docker build completo | 15-20 minutos |

*Tempos variam conforme velocidade de internet e hardware*

## 🚀 Após Instalação

### Iniciar o sistema

**Com Docker**:
```bash
docker-compose up -d
```

**Manualmente**:

Terminal 1 (Backend):
```bash
cd backend
npm run dev
```

Terminal 2 (Frontend):
```bash
cd frontend
npm start
```

### Acessar

- Frontend: http://localhost:4200
- Backend: http://localhost:3000
- API Docs: http://localhost:3000/api-docs

### Login

Use uma das credenciais:
- Admin: `admin@clinicamaissaude.com.br` / `admin123`
- Médico: `medico@clinicamaissaude.com.br` / `medico123`
- Atendente: `atendente@clinicamaissaude.com.br` / `atendente123`

## 💡 Dicas

1. **Use Docker** para ambiente mais consistente
2. **Use npm ci** ao invés de npm install em produção (mais rápido e determinístico)
3. **Mantenha Node.js atualizado** (versão 18 LTS ou superior)
4. **Use um bom terminal** (Windows Terminal, iTerm2, etc.)

## 🆘 Precisa de Ajuda?

Se nada funcionar:

1. Verifique se tem Node.js 18+ instalado: `node -v`
2. Verifique se tem npm instalado: `npm -v`
3. Verifique se tem Docker instalado: `docker --version`
4. Leia os logs de erro com atenção
5. Procure o erro no Google/Stack Overflow
6. Entre em contato: 0800 100 3213 | (85) 3334-5678

---

**Boa instalação! 🎉**
