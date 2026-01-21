import bcrypt from 'bcryptjs';
import prisma from '../prisma';
import { AppError } from '../utils/AppError';
import { signAccessToken, signRefreshToken, verifyRefreshToken } from '../utils/jwt';

type RegisterInput = {
  email: string;
  password: string;
  name?: string;
};

type LoginInput = {
  email: string;
  password: string;
};

export const register = async (data: RegisterInput) => {
  const { email, password, name } = data;
  const existingUser = await prisma.user.findUnique({ where: { email } });
  if (existingUser) {
    throw new AppError('Email already in use', 400);
  }

  const hashedPassword = await bcrypt.hash(password, 10);
  const user = await prisma.user.create({
    data: {
      email,
      password: hashedPassword,
      name,
    },
  });

  const accessToken = signAccessToken({ userId: user.id });
  const refreshToken = signRefreshToken({ userId: user.id });

  await prisma.refreshToken.create({
    data: {
      token: refreshToken,
      userId: user.id,
      expiresAt: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000),
    },
  });

  const { password: _, ...userWithoutPassword } = user;
  return { user: userWithoutPassword, accessToken, refreshToken };
};

export const login = async (data: LoginInput) => {
  const { email, password } = data;
  const user = await prisma.user.findUnique({ where: { email } });
  if (!user) {
    throw new AppError('Invalid email or password', 401);
  }

  const isPasswordValid = await bcrypt.compare(password, user.password);
  if (!isPasswordValid) {
    throw new AppError('Invalid email or password', 401);
  }

  const accessToken = signAccessToken({ userId: user.id });
  const refreshToken = signRefreshToken({ userId: user.id });

  await prisma.refreshToken.create({
    data: {
      token: refreshToken,
      userId: user.id,
      expiresAt: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000),
    },
  });

  const { password: _, ...userWithoutPassword } = user;
  return { user: userWithoutPassword, accessToken, refreshToken };
};

export const refresh = async (token: string) => {
  if (!token) throw new AppError('Refresh token required', 401);

  const payload = verifyRefreshToken(token);
  if (!payload) throw new AppError('Invalid refresh token', 401);

  const savedToken = await prisma.refreshToken.findUnique({ where: { token } });
  if (!savedToken) throw new AppError('Invalid refresh token', 401);
  if (savedToken.expiresAt < new Date()) {
    await prisma.refreshToken.delete({ where: { token } });
    throw new AppError('Refresh token expired', 401);
  }

  const accessToken = signAccessToken({ userId: savedToken.userId });
  return { accessToken };
};

export const logout = async (token: string) => {
  if (token) {
    await prisma.refreshToken.delete({ where: { token } }).catch(() => { });
  }
};
