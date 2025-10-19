@echo off
REM Script de instalação e configuração - Clínica Mais Saúde
REM Execute: setup.bat

echo ================================================
echo   Clínica Mais Saúde - Script de Instalação
echo ================================================
echo.

REM Verificar se Docker está instalado
docker --version >nul 2>&1
if %ERRORLEVEL% NEQ 0 (
    echo [X] Docker não encontrado. Por favor, instale o Docker Desktop primeiro.
    pause
    exit /b 1
)

docker-compose --version >nul 2>&1
if %ERRORLEVEL% NEQ 0 (
    echo [X] Docker Compose não encontrado. Por favor, instale o Docker Compose primeiro.
    pause
    exit /b 1
)

echo [OK] Docker e Docker Compose encontrados
echo.

REM Criar arquivo .env do backend se não existir
if not exist backend\.env (
    echo [*] Criando arquivo backend\.env...
    copy backend\.env.example backend\.env
    echo.
    echo [!] Por favor, edite backend\.env com suas configurações!
    echo     Principalmente: JWT_SECRET, SMTP_USER, SMTP_PASS
    echo.
    pause
)

echo.
echo [*] Iniciando containers Docker...
docker-compose up -d

echo.
echo [*] Aguardando containers iniciarem (15 segundos)...
timeout /t 15 /nobreak >nul

echo.
echo [*] Gerando Prisma Client...
docker-compose exec -T backend npm run prisma:generate

echo.
echo [*] Executando migrations do banco de dados...
docker-compose exec -T backend npm run prisma:migrate

echo.
echo [*] Populando banco com dados iniciais...
docker-compose exec -T backend npm run prisma:seed

echo.
echo ================================================
echo   Instalação concluída com sucesso!
echo ================================================
echo.
echo Informações de acesso:
echo   Frontend: http://localhost:4200
echo   Backend API: http://localhost:3000
echo   Swagger Docs: http://localhost:3000/api-docs
echo.
echo Credenciais padrão:
echo   Admin: admin@clinicamaissaude.com.br / admin123
echo   Médico: medico@clinicamaissaude.com.br / medico123
echo   Atendente: atendente@clinicamaissaude.com.br / atendente123
echo   Paciente: paciente@example.com / paciente123
echo.
echo [!] Lembre-se de alterar as senhas padrão em produção!
echo.
echo Para visualizar os logs:
echo    docker-compose logs -f
echo.
echo Para parar os serviços:
echo    docker-compose down
echo.
echo Bom desenvolvimento!
echo.
pause
