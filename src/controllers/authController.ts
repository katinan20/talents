import { Request, Response } from 'express';
import { User } from '../models/User';
import { comparePassword, generateToken } from '../utils/auth';
import { IAuthResponse } from '../types/user.types';

/**
 * @swagger
 * /api/auth:
 *   post:
 *     summary: Authenticate user and get JWT token
 *     tags: [Authentication]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - username
 *               - password
 *             properties:
 *               username:
 *                 type: string
 *                 description: Username or email
 *               password:
 *                 type: string
 *     responses:
 *       200:
 *         description: Authentication successful
 */
export const login = async (req: Request, res: Response): Promise<void> => {
  try {
    const { username, password } = req.body;

    if (!username || !password) {
      res.status(400).json({ error: 'Le nom et le mot de passe sont requis' });
      return;
    }

    // Trouver l’utilisateur par nom d’utilisateur ou par e-mail
    const user = await User.findOne({
      $or: [{ username: username.toLowerCase() }, { email: username.toLowerCase() }],
    });

    if (!user) {
      res.status(401).json({ error: 'Identifiants incorrects' });
      return;
    }

    // Verification du mot de passe
    const isPasswordValid = await comparePassword(password, user.password);

    if (!isPasswordValid) {
      res.status(401).json({ error: 'Identifiants incorrects' });
      return;
    }

    // Générer un jeton JWT
    const token = generateToken({
      email: user.email,
      role: user.role,
    });

    const response: IAuthResponse = {
      accessToken: token,
    };

    res.json(response);
  } catch (error) {
    console.error('Erreur lors de la connexion:', error);
    res.status(500).json({ error: 'Échec de l’authentification' });
  }
};
