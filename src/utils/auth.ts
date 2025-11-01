import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import { IAuthPayload } from '../types/user.types';

const JWT_SECRET = process.env.JWT_SECRET || 'default_secret';

export const hashPassword = async (password: string): Promise<string> => {
  const salt = await bcrypt.genSalt(10);
  return bcrypt.hash(password, salt);
};

export const comparePassword = async (
  password: string,
  hashedPassword: string
): Promise<boolean> => {
    return bcrypt.compare(password, hashedPassword);
};

export const generateToken = (payload: IAuthPayload): string => {
  return jwt.sign(payload, JWT_SECRET, { expiresIn: '24h' });
};

export const verifyToken = (token: string): IAuthPayload => {
  return jwt.verify(token, JWT_SECRET) as IAuthPayload;
};
