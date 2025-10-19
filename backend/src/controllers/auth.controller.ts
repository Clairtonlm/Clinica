import { Request, Response, NextFunction } from 'express';
import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';
import { v4 as uuidv4 } from 'uuid';
import { validationResult } from 'express-validator';
import prisma from '../config/database';
import { AppError } from '../middleware/errorHandler';
import { AuthRequest } from '../middleware/auth';
import { EmailService } from '../services/email.service';

const emailService = new EmailService();

export class AuthController {
  async register(req: Request, res: Response, next: NextFunction) {
    try {
      const errors = validationResult(req);
      if (!errors.isEmpty()) {
        return res.status(400).json({ errors: errors.array() });
      }

      const { name, email, password, role } = req.body;

      // Verificar se usuário já existe
      const existingUser = await prisma.user.findUnique({ where: { email } });
      if (existingUser) {
        throw new AppError('Email já cadastrado', 400);
      }

      // Hash da senha
      const passwordHash = await bcrypt.hash(password, 10);

      // Criar usuário
      const user = await prisma.user.create({
        data: {
          name,
          email,
          passwordHash,
          role,
        },
        select: {
          id: true,
          name: true,
          email: true,
          role: true,
          createdAt: true,
        },
      });

      res.status(201).json({
        status: 'success',
        data: { user },
      });
    } catch (error) {
      next(error);
    }
  }

  async login(req: Request, res: Response, next: NextFunction) {
    try {
      const errors = validationResult(req);
      if (!errors.isEmpty()) {
        return res.status(400).json({ errors: errors.array() });
      }

      const { email, password } = req.body;

      // Buscar usuário
      const user = await prisma.user.findUnique({ where: { email } });
      if (!user) {
        throw new AppError('Credenciais inválidas', 401);
      }

      if (!user.active) {
        throw new AppError('Usuário inativo', 401);
      }

      // Verificar senha
      const validPassword = await bcrypt.compare(password, user.passwordHash);
      if (!validPassword) {
        throw new AppError('Credenciais inválidas', 401);
      }

      // Gerar tokens
      const accessToken = jwt.sign(
        { id: user.id, email: user.email, role: user.role },
        process.env.JWT_SECRET!,
        { expiresIn: process.env.JWT_EXPIRES_IN }
      );

      const refreshToken = jwt.sign(
        { id: user.id },
        process.env.JWT_REFRESH_SECRET!,
        { expiresIn: process.env.JWT_REFRESH_EXPIRES_IN }
      );

      // Salvar refresh token
      const expiresAt = new Date();
      expiresAt.setDate(expiresAt.getDate() + 7); // 7 dias

      await prisma.refreshToken.create({
        data: {
          token: refreshToken,
          userId: user.id,
          expiresAt,
        },
      });

      // Log de login
      await prisma.log.create({
        data: {
          userId: user.id,
          action: 'LOGIN',
          entity: 'auth',
          ipAddress: req.ip,
          userAgent: req.get('user-agent'),
        },
      });

      res.json({
        status: 'success',
        data: {
          user: {
            id: user.id,
            name: user.name,
            email: user.email,
            role: user.role,
          },
          accessToken,
          refreshToken,
        },
      });
    } catch (error) {
      next(error);
    }
  }

  async refresh(req: Request, res: Response, next: NextFunction) {
    try {
      const { refreshToken } = req.body;

      if (!refreshToken) {
        throw new AppError('Refresh token não fornecido', 401);
      }

      // Verificar se token existe no banco
      const storedToken = await prisma.refreshToken.findUnique({
        where: { token: refreshToken },
        include: { user: true },
      });

      if (!storedToken) {
        throw new AppError('Token inválido', 401);
      }

      // Verificar se token expirou
      if (storedToken.expiresAt < new Date()) {
        await prisma.refreshToken.delete({ where: { id: storedToken.id } });
        throw new AppError('Token expirado', 401);
      }

      // Verificar assinatura do token
      const decoded = jwt.verify(refreshToken, process.env.JWT_REFRESH_SECRET!) as any;

      // Gerar novo access token
      const accessToken = jwt.sign(
        { id: storedToken.user.id, email: storedToken.user.email, role: storedToken.user.role },
        process.env.JWT_SECRET!,
        { expiresIn: process.env.JWT_EXPIRES_IN }
      );

      res.json({
        status: 'success',
        data: {
          accessToken,
        },
      });
    } catch (error) {
      if (error instanceof jwt.JsonWebTokenError) {
        next(new AppError('Token inválido', 401));
      } else {
        next(error);
      }
    }
  }

  async forgotPassword(req: Request, res: Response, next: NextFunction) {
    try {
      const errors = validationResult(req);
      if (!errors.isEmpty()) {
        return res.status(400).json({ errors: errors.array() });
      }

      const { email } = req.body;

      const user = await prisma.user.findUnique({ where: { email } });
      
      // Por segurança, sempre retornar sucesso mesmo se email não existir
      if (!user) {
        return res.json({
          status: 'success',
          message: 'Se o email existir, você receberá instruções para redefinir sua senha.',
        });
      }

      // Gerar token de reset
      const resetToken = uuidv4();
      const expiresAt = new Date();
      expiresAt.setHours(expiresAt.getHours() + 1); // 1 hora

      await prisma.passwordReset.create({
        data: {
          userId: user.id,
          token: resetToken,
          expiresAt,
        },
      });

      // Enviar email
      const resetUrl = `${process.env.FRONTEND_URL}/reset-password?token=${resetToken}`;
      await emailService.sendPasswordResetEmail(user.email, user.name, resetUrl);

      res.json({
        status: 'success',
        message: 'Se o email existir, você receberá instruções para redefinir sua senha.',
      });
    } catch (error) {
      next(error);
    }
  }

  async resetPassword(req: Request, res: Response, next: NextFunction) {
    try {
      const errors = validationResult(req);
      if (!errors.isEmpty()) {
        return res.status(400).json({ errors: errors.array() });
      }

      const { token, password } = req.body;

      const resetRecord = await prisma.passwordReset.findUnique({
        where: { token },
        include: { user: true },
      });

      if (!resetRecord || resetRecord.used) {
        throw new AppError('Token inválido ou já utilizado', 400);
      }

      if (resetRecord.expiresAt < new Date()) {
        throw new AppError('Token expirado', 400);
      }

      // Atualizar senha
      const passwordHash = await bcrypt.hash(password, 10);
      
      await prisma.user.update({
        where: { id: resetRecord.userId },
        data: { passwordHash },
      });

      // Marcar token como usado
      await prisma.passwordReset.update({
        where: { id: resetRecord.id },
        data: { used: true },
      });

      // Invalidar todos os refresh tokens do usuário
      await prisma.refreshToken.deleteMany({
        where: { userId: resetRecord.userId },
      });

      res.json({
        status: 'success',
        message: 'Senha alterada com sucesso',
      });
    } catch (error) {
      next(error);
    }
  }

  async logout(req: AuthRequest, res: Response, next: NextFunction) {
    try {
      const { refreshToken } = req.body;

      if (refreshToken) {
        await prisma.refreshToken.deleteMany({
          where: { token: refreshToken },
        });
      }

      // Log de logout
      if (req.user) {
        await prisma.log.create({
          data: {
            userId: req.user.id,
            action: 'LOGOUT',
            entity: 'auth',
          },
        });
      }

      res.json({
        status: 'success',
        message: 'Logout realizado com sucesso',
      });
    } catch (error) {
      next(error);
    }
  }
}
