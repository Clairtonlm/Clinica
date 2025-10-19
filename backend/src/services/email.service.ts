import nodemailer from 'nodemailer';

export class EmailService {
  private transporter: nodemailer.Transporter;

  constructor() {
    this.transporter = nodemailer.createTransport({
      host: process.env.SMTP_HOST,
      port: parseInt(process.env.SMTP_PORT || '587'),
      secure: process.env.SMTP_SECURE === 'true',
      auth: {
        user: process.env.SMTP_USER,
        pass: process.env.SMTP_PASS,
      },
    });
  }

  async sendPasswordResetEmail(to: string, name: string, resetUrl: string) {
    const html = `
      <!DOCTYPE html>
      <html>
      <head>
        <style>
          body { font-family: Arial, sans-serif; line-height: 1.6; color: #333; }
          .container { max-width: 600px; margin: 0 auto; padding: 20px; }
          .header { background-color: #007bff; color: white; padding: 20px; text-align: center; }
          .content { padding: 20px; background-color: #f4f4f4; }
          .button { display: inline-block; padding: 12px 30px; background-color: #007bff; color: white; text-decoration: none; border-radius: 5px; margin: 20px 0; }
          .footer { text-align: center; padding: 20px; font-size: 12px; color: #666; }
        </style>
      </head>
      <body>
        <div class="container">
          <div class="header">
            <h1>🏥 Clínica Mais Saúde</h1>
          </div>
          <div class="content">
            <h2>Olá, ${name}!</h2>
            <p>Você solicitou a redefinição de sua senha no sistema da Clínica Mais Saúde.</p>
            <p>Clique no botão abaixo para criar uma nova senha:</p>
            <a href="${resetUrl}" class="button">Redefinir Senha</a>
            <p>Este link é válido por 1 hora.</p>
            <p>Se você não solicitou esta redefinição, ignore este email.</p>
          </div>
          <div class="footer">
            <p>Clínica Mais Saúde</p>
            <p>Telefone: 0800 100 3213 | (85) 3334-5678</p>
            <p>Este é um email automático, não responda.</p>
          </div>
        </div>
      </body>
      </html>
    `;

    await this.transporter.sendMail({
      from: process.env.SMTP_FROM,
      to,
      subject: 'Redefinição de Senha - Clínica Mais Saúde',
      html,
    });
  }

  async sendAppointmentConfirmation(to: string, name: string, appointmentDetails: any) {
    const html = `
      <!DOCTYPE html>
      <html>
      <head>
        <style>
          body { font-family: Arial, sans-serif; line-height: 1.6; color: #333; }
          .container { max-width: 600px; margin: 0 auto; padding: 20px; }
          .header { background-color: #28a745; color: white; padding: 20px; text-align: center; }
          .content { padding: 20px; background-color: #f4f4f4; }
          .details { background-color: white; padding: 15px; border-radius: 5px; margin: 15px 0; }
          .footer { text-align: center; padding: 20px; font-size: 12px; color: #666; }
        </style>
      </head>
      <body>
        <div class="container">
          <div class="header">
            <h1>✅ Consulta Confirmada</h1>
          </div>
          <div class="content">
            <h2>Olá, ${name}!</h2>
            <p>Sua consulta foi confirmada com sucesso!</p>
            <div class="details">
              <p><strong>Médico:</strong> ${appointmentDetails.medico}</p>
              <p><strong>Especialidade:</strong> ${appointmentDetails.especialidade}</p>
              <p><strong>Data:</strong> ${appointmentDetails.data}</p>
              <p><strong>Horário:</strong> ${appointmentDetails.horario}</p>
              <p><strong>Local:</strong> Clínica Mais Saúde</p>
            </div>
            <p><strong>Importante:</strong> Chegue com 15 minutos de antecedência.</p>
            <p>Para cancelar ou reagendar, entre em contato:</p>
            <p>📞 0800 100 3213 | (85) 3334-5678</p>
          </div>
          <div class="footer">
            <p>Clínica Mais Saúde - Cuidando da sua saúde</p>
          </div>
        </div>
      </body>
      </html>
    `;

    await this.transporter.sendMail({
      from: process.env.SMTP_FROM,
      to,
      subject: 'Confirmação de Consulta - Clínica Mais Saúde',
      html,
    });
  }

  async sendExamResultNotification(to: string, name: string, examType: string) {
    const html = `
      <!DOCTYPE html>
      <html>
      <head>
        <style>
          body { font-family: Arial, sans-serif; line-height: 1.6; color: #333; }
          .container { max-width: 600px; margin: 0 auto; padding: 20px; }
          .header { background-color: #17a2b8; color: white; padding: 20px; text-align: center; }
          .content { padding: 20px; background-color: #f4f4f4; }
          .button { display: inline-block; padding: 12px 30px; background-color: #17a2b8; color: white; text-decoration: none; border-radius: 5px; margin: 20px 0; }
          .footer { text-align: center; padding: 20px; font-size: 12px; color: #666; }
        </style>
      </head>
      <body>
        <div class="container">
          <div class="header">
            <h1>📋 Resultado de Exame Disponível</h1>
          </div>
          <div class="content">
            <h2>Olá, ${name}!</h2>
            <p>O resultado do seu exame está disponível no portal:</p>
            <p><strong>Exame:</strong> ${examType}</p>
            <a href="${process.env.FRONTEND_URL}/patient/exams" class="button">Ver Resultado</a>
            <p>Você também pode solicitar o resultado impresso em nossa recepção.</p>
          </div>
          <div class="footer">
            <p>Clínica Mais Saúde</p>
            <p>Telefone: 0800 100 3213 | (85) 3334-5678</p>
          </div>
        </div>
      </body>
      </html>
    `;

    await this.transporter.sendMail({
      from: process.env.SMTP_FROM,
      to,
      subject: 'Resultado de Exame Disponível - Clínica Mais Saúde',
      html,
    });
  }
}
