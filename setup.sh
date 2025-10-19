#!/bin/bash

# Script de instalação e configuração - Clínica Mais Saúde
# Execute: bash setup.sh

set -e

echo "🏥 Clínica Mais Saúde - Script de Instalação"
echo "============================================="
echo ""

# Verificar se Docker está instalado
if ! command -v docker &> /dev/null; then
    echo "❌ Docker não encontrado. Por favor, instale o Docker primeiro."
    exit 1
fi

if ! command -v docker-compose &> /dev/null; then
    echo "❌ Docker Compose não encontrado. Por favor, instale o Docker Compose primeiro."
    exit 1
fi

echo "✅ Docker e Docker Compose encontrados"
echo ""

# Criar arquivo .env do backend se não existir
if [ ! -f backend/.env ]; then
    echo "📝 Criando arquivo backend/.env..."
    cp backend/.env.example backend/.env
    echo "⚠️  Por favor, edite backend/.env com suas configurações antes de continuar!"
    echo "   Principalmente: JWT_SECRET, SMTP_USER, SMTP_PASS"
    read -p "Pressione Enter quando terminar de configurar o .env..."
fi

echo ""
echo "🐳 Iniciando containers Docker..."
docker-compose up -d

echo ""
echo "⏳ Aguardando containers iniciarem (15 segundos)..."
sleep 15

echo ""
echo "📦 Instalando dependências do backend..."
docker-compose exec -T backend npm install

echo ""
echo "🔧 Gerando Prisma Client..."
docker-compose exec -T backend npm run prisma:generate

echo ""
echo "🗄️  Executando migrations do banco de dados..."
docker-compose exec -T backend npm run prisma:migrate

echo ""
echo "🌱 Populando banco com dados iniciais..."
docker-compose exec -T backend npm run prisma:seed

echo ""
echo "✅ Instalação concluída com sucesso!"
echo ""
echo "📋 Informações de acesso:"
echo "   Frontend: http://localhost:4200"
echo "   Backend API: http://localhost:3000"
echo "   Swagger Docs: http://localhost:3000/api-docs"
echo ""
echo "👤 Credenciais padrão:"
echo "   Admin: admin@clinicamaissaude.com.br / admin123"
echo "   Médico: medico@clinicamaissaude.com.br / medico123"
echo "   Atendente: atendente@clinicamaissaude.com.br / atendente123"
echo "   Paciente: paciente@example.com / paciente123"
echo ""
echo "⚠️  Lembre-se de alterar as senhas padrão em produção!"
echo ""
echo "Para visualizar os logs:"
echo "   docker-compose logs -f"
echo ""
echo "Para parar os serviços:"
echo "   docker-compose down"
echo ""
echo "🎉 Bom desenvolvimento!"
