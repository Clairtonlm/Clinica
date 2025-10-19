# 🧪 Teste Rápido - Sem Docker

## Status da Instalação

✅ **Backend**: Dependências instaladas  
✅ **Frontend**: Dependências instaladas  
✅ **Prisma**: Client gerado  
⚠️ **Banco de Dados**: Precisa configurar PostgreSQL

## 🎯 Opções para Testar

### Opção 1: Com PostgreSQL Local

Se você tem PostgreSQL instalado localmente:

1. **Crie o banco de dados:**
```sql
CREATE DATABASE clinica_db;
```

2. **Configure o .env do backend:**
```bash
cd backend
```

Edite o arquivo `.env` e ajuste a conexão:
```env
DATABASE_URL="postgresql://SEU_USUARIO:SUA_SENHA@localhost:5432/clinica_db"
```

3. **Execute as migrations:**
```bash
npm run prisma:migrate
```

4. **Popule o banco com dados iniciais:**
```bash
npm run prisma:seed
```

5. **Inicie o backend:**
```bash
npm run dev
```

6. **Em outro terminal, inicie o frontend:**
```bash
cd ../frontend
npm start
```

7. **Acesse:** http://localhost:4200

### Opção 2: Sem Banco de Dados (Testar apenas Frontend)

Para testar apenas a interface:

1. **Inicie o frontend:**
```bash
cd frontend
npm start
```

2. **Acesse:** http://localhost:4200

3. **Limitações:**
   - Login não funcionará (sem backend)
   - Pode ver a tela de login
   - Pode testar responsividade e design

### Opção 3: Com Docker Desktop (Recomendado)

1. **Instale o Docker Desktop para Windows:**
   - Download: https://www.docker.com/products/docker-desktop

2. **Execute o setup:**
```bash
cd c:/Users/ClairtonLima/CascadeProjects/Clinica
setup.bat
```

Isso irá:
- ✅ Criar banco PostgreSQL automaticamente
- ✅ Iniciar backend
- ✅ Iniciar frontend
- ✅ Executar migrations e seed

## 🚀 Testar Agora (Modo Rápido)

Vou iniciar o frontend para você ver a interface:

```bash
cd frontend
npm start
```

O frontend estará em: **http://localhost:4200**

Você verá a **tela de login** funcionando!

## 📋 Credenciais de Teste (quando tiver banco)

- **Admin**: admin@clinicamaissaude.com.br / admin123
- **Médico**: medico@clinicamaissaude.com.br / medico123
- **Atendente**: atendente@clinicamaissaude.com.br / atendente123
- **Paciente**: paciente@example.com / paciente123

## 🔍 O que Você Pode Ver Agora

**Sem banco de dados:**
- ✅ Interface de login
- ✅ Design e layout
- ✅ Validação de formulários
- ✅ Responsividade
- ❌ Login funcional
- ❌ Dashboard
- ❌ Outras páginas

**Com banco de dados configurado:**
- ✅ Tudo acima +
- ✅ Login completo
- ✅ Dashboard por perfil
- ✅ Navegação completa
- ✅ APIs funcionando

## 🛠️ Próximos Passos

1. **Instalar PostgreSQL** (se não tiver):
   - Windows: https://www.postgresql.org/download/windows/
   - Ou instalar Docker Desktop

2. **Ou instalar Docker Desktop** (mais fácil):
   - https://www.docker.com/products/docker-desktop

3. **Rodar o sistema completo:**
   ```bash
   setup.bat  # Com Docker
   ```

## 💡 Dica

Para uma **demonstração visual rápida** sem configurar banco de dados, posso te mostrar como criar dados mockados no frontend!
