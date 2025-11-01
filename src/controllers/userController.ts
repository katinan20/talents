import { Request, Response } from 'express';
import { User } from '../models/User';
import { generateUsers } from '../utils/userGenerator';
import { hashPassword } from '../utils/auth';
import { IUser, IBatchImportResult } from '../types/user.types';

/**
 * @swagger
 * /api/users/generate:
 *   get:
 *     summary: Generate fake users
 *     tags: [Users]
 *     parameters:
 *       - in: query
 *         name: count
 *         schema:
 *           type: integer
 *           default: 10
 *         description: Number of users to generate
 *     responses:
 *       200:
 *         description: JSON file with generated users
 */
export const generateUsersHandler = async (req: Request, res: Response): Promise<void> => {
  try {
    const count = parseInt(req.query.count as string) || 10;

    if (count < 1 || count > 1000) {
      res.status(400).json({ error: 'Le nombre doit être compris entre 1 et 1000' });
      return;
    }

    const users = generateUsers(count);
    const filename = `users_${Date.now()}.json`;

    res.setHeader('Content-Type', 'application/json');
    res.setHeader('Content-Disposition', `attachment; filename="${filename}"`);
    res.json(users);
  } catch (error) {
    console.error('Erreur lors de la génération des utilisateurs:', error);
    res.status(500).json({ error: 'Échec de la génération des utilisateurs' });
  }
};

/**
 * @swagger
 * /api/users/batch:
 *   post:
 *     summary: Import users from JSON file
 *     tags: [Users]
 *     requestBody:
 *       required: true
 *       content:
 *         multipart/form-data:
 *           schema:
 *             type: object
 *             properties:
 *               file:
 *                 type: string
 *                 format: binary
 *     responses:
 *       200:
 *         description: Import summary
 */
export const batchImportUsers = async (req: Request, res: Response): Promise<void> => {
  try {
    if (!req.file) {
      res.status(400).json({ error: 'Aucun fichier téléchargé' });
      return;
    }

    const fileContent = req.file.buffer.toString('utf-8');
    let users: IUser[];

    try {
      users = JSON.parse(fileContent);
    } catch (parseError) {
      res.status(400).json({ error: 'Fichier JSON invalide' });
      return;
    }

    if (!Array.isArray(users)) {
      res.status(400).json({ error: 'Le fichier doit contenir un tableau d’utilisateurs' });
      return;
    }

    const result: IBatchImportResult = {
      totalRecords: users.length,
      importedRecords: 0,
      failedRecords: 0,
    };

    for (const userData of users) {
      try {
        // Vérifier les doublons
        const existingUser = await User.findOne({
          $or: [{ email: userData.email }, { username: userData.username }],
        });

        if (existingUser) {
          result.failedRecords++;
          continue;
        }

        // Hacher le mot de passe avant de l’enregistrer
        const hashedPassword = await hashPassword(userData.password);

        await User.create({
          ...userData,
          password: hashedPassword,
        });

        result.importedRecords++;
      } catch (error) {
        result.failedRecords++;
        console.error('Erreur lors de l’importation de l’utilisateur:', error);
      }
    }

    res.json(result);
  } catch (error) {
    console.error('Erreur lors de l’importation par lots:', error);
    res.status(500).json({ error: 'Échec de l’importation des utilisateurs' });
  }
};

/**
 * @swagger
 * /api/users/me:
 *   get:
 *     summary: Get current user profile
 *     tags: [Users]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: User profile
 */
export const getMyProfile = async (req: Request, res: Response): Promise<void> => {
  try {
    const userEmail = (req as any).user.email;
    const user = await User.findOne({ email: userEmail }).select('-password');

    if (!user) {
      res.status(404).json({ error: 'Utilisateur non trouvé' });
      return;
    }

    res.json(user);
  } catch (error) {
    console.error('Erreur lors de la récupération du profil:', error);
    res.status(500).json({ error: 'Échec de la récupération du profil' });
  }
};

/**
 * @swagger
 * /api/users/{username}:
 *   get:
 *     summary: Get user profile by username
 *     tags: [Users]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: username
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: User profile
 */
export const getUserByUsername = async (req: Request, res: Response): Promise<void> => {
  try {
    const { username } = req.params;
    const currentUser = (req as any).user;

    // Vérifier l’autorisation
    if (currentUser.role !== 'admin' && currentUser.email !== username) {
      // Autoriser les utilisateurs à accéder à leur propre profil par nom d’utilisateur
      const user = await User.findOne({ username }).select('-password');
      if (user && user.email !== currentUser.email) {
        res.status(403).json({ error: 'ccès refusé. Seuls les administrateurs peuvent consulter les profils des autres utilisateurs' });
        return;
      }
    }

    const user = await User.findOne({ username }).select('-password');

    if (!user) {
      res.status(404).json({ error: 'Utilisateur non trouvé' });
      return;
    }

    res.json(user);
  } catch (error) {
    console.error('Erreur lors de la récupération de l’utilisateur:', error);
    res.status(500).json({ error: 'Échec de la récupération de l’utilisateur' });
  }
};
