import { PrismaClient } from '@prisma/client';
import bcrypt from 'bcrypt';

const prisma = new PrismaClient();

async function main() {
  console.log('🌱 Iniciando seed do banco de dados...');

  // Criar usuário admin
  const adminPassword = await bcrypt.hash('admin123', 10);
  const admin = await prisma.user.upsert({
    where: { email: 'admin@clinicamaissaude.com.br' },
    update: {},
    create: {
      name: 'Administrador',
      email: 'admin@clinicamaissaude.com.br',
      passwordHash: adminPassword,
      role: 'ADMIN',
      active: true,
      emailVerified: true,
    },
  });
  console.log('✅ Admin criado:', admin.email);

  // Criar especialidades
  const especialidades = [
    { nome: 'Clínica Geral', duracaoPadrao: 30, descricao: 'Atendimento médico geral' },
    { nome: 'Cardiologia', duracaoPadrao: 45, descricao: 'Especialidade em doenças do coração' },
    { nome: 'Ortopedia', duracaoPadrao: 40, descricao: 'Especialidade em ossos e articulações' },
    { nome: 'Pediatria', duracaoPadrao: 30, descricao: 'Atendimento infantil' },
    { nome: 'Ginecologia', duracaoPadrao: 40, descricao: 'Saúde da mulher' },
    { nome: 'Dermatologia', duracaoPadrao: 30, descricao: 'Especialidade em pele' },
  ];

  for (const esp of especialidades) {
    await prisma.especialidade.upsert({
      where: { nome: esp.nome },
      update: {},
      create: esp,
    });
  }
  console.log('✅ Especialidades criadas');

  // Criar tipos de exame
  const tiposExame = [
    { nome: 'Hemograma Completo', descricao: 'Análise completa do sangue', preparo: 'Jejum de 4 horas' },
    { nome: 'Raio-X', descricao: 'Exame de imagem por radiografia', preparo: 'Não requer preparo' },
    { nome: 'Ultrassonografia', descricao: 'Exame de imagem por ultrassom', preparo: 'Varia conforme região' },
    { nome: 'Eletrocardiograma', descricao: 'Avaliação da atividade elétrica do coração', preparo: 'Não requer preparo' },
    { nome: 'Glicemia', descricao: 'Medição de glicose no sangue', preparo: 'Jejum de 8 horas' },
  ];

  for (const tipo of tiposExame) {
    await prisma.tipoExame.upsert({
      where: { nome: tipo.nome },
      update: {},
      create: tipo,
    });
  }
  console.log('✅ Tipos de exame criados');

  // Criar configurações iniciais
  const configuracoes = [
    { chave: 'CLINIC_NAME', valor: 'Clínica Mais Saúde', tipo: 'string', categoria: 'geral' },
    { chave: 'CLINIC_PHONE_1', valor: '08001003213', tipo: 'string', categoria: 'contato' },
    { chave: 'CLINIC_PHONE_2', valor: '8533345678', tipo: 'string', categoria: 'contato' },
    { chave: 'CANCELLATION_HOURS', valor: '24', tipo: 'number', categoria: 'agendamento', descricao: 'Horas mínimas para cancelamento' },
    { chave: 'ENABLE_SMS', valor: 'false', tipo: 'boolean', categoria: 'notificacoes' },
    { chave: 'ENABLE_EMAIL', valor: 'true', tipo: 'boolean', categoria: 'notificacoes' },
  ];

  for (const config of configuracoes) {
    await prisma.configuracao.upsert({
      where: { chave: config.chave },
      update: {},
      create: config,
    });
  }
  console.log('✅ Configurações iniciais criadas');

  // Criar usuário médico de exemplo
  const medicoPassword = await bcrypt.hash('medico123', 10);
  const medicoUser = await prisma.user.upsert({
    where: { email: 'medico@clinicamaissaude.com.br' },
    update: {},
    create: {
      name: 'Dr. João Silva',
      email: 'medico@clinicamaissaude.com.br',
      passwordHash: medicoPassword,
      role: 'MEDICO',
      active: true,
      emailVerified: true,
    },
  });

  const clinicaGeral = await prisma.especialidade.findFirst({
    where: { nome: 'Clínica Geral' },
  });

  if (clinicaGeral) {
    await prisma.medico.upsert({
      where: { userId: medicoUser.id },
      update: {},
      create: {
        userId: medicoUser.id,
        crm: '12345-CE',
        especialidadeId: clinicaGeral.id,
        telefone: '8533345678',
        celular: '85999887766',
        bio: 'Médico clínico geral com 10 anos de experiência',
      },
    });
  }
  console.log('✅ Médico de exemplo criado');

  // Criar usuário atendente
  const atendentePassword = await bcrypt.hash('atendente123', 10);
  await prisma.user.upsert({
    where: { email: 'atendente@clinicamaissaude.com.br' },
    update: {},
    create: {
      name: 'Maria Santos',
      email: 'atendente@clinicamaissaude.com.br',
      passwordHash: atendentePassword,
      role: 'ATENDENTE',
      active: true,
      emailVerified: true,
    },
  });
  console.log('✅ Atendente de exemplo criado');

  // Criar paciente de exemplo
  const pacientePassword = await bcrypt.hash('paciente123', 10);
  const pacienteUser = await prisma.user.upsert({
    where: { email: 'paciente@example.com' },
    update: {},
    create: {
      name: 'Carlos Oliveira',
      email: 'paciente@example.com',
      passwordHash: pacientePassword,
      role: 'PACIENTE',
      active: true,
      emailVerified: true,
    },
  });

  await prisma.paciente.upsert({
    where: { cpf: '12345678901' },
    update: {},
    create: {
      userId: pacienteUser.id,
      nome: 'Carlos Oliveira',
      cpf: '12345678901',
      nascimento: new Date('1985-05-15'),
      telefone: '8533334444',
      celular: '85988776655',
      email: 'paciente@example.com',
      endereco: 'Rua das Flores, 123',
      cidade: 'Fortaleza',
      estado: 'CE',
      cep: '60000-000',
      convenio: 'Unimed',
      numeroCarteirinha: '123456789',
    },
  });
  console.log('✅ Paciente de exemplo criado');

  console.log('\n🎉 Seed concluído com sucesso!');
  console.log('\n📝 Credenciais de acesso:');
  console.log('Admin: admin@clinicamaissaude.com.br / admin123');
  console.log('Médico: medico@clinicamaissaude.com.br / medico123');
  console.log('Atendente: atendente@clinicamaissaude.com.br / atendente123');
  console.log('Paciente: paciente@example.com / paciente123');
}

main()
  .catch((e) => {
    console.error('❌ Erro no seed:', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
