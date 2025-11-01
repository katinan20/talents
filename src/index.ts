import express, { Express, Request, Response } from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import { connectDatabase } from './config/database';
import { setupSwagger } from './config/swagger';
import userRoutes from './routes/userRoutes';
import authRoutes from './routes/authRoutes';

// Charger les variables d'environnement
dotenv.config();

const app: Express = express();
const PORT = process.env.PORT || 9090;

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Endpoint de vérification de santé
app.get('/health', (req: Request, res: Response) => {
  res.json({ status: 'OK', timestamp: new Date().toISOString() });
});

// Routes de l'API
app.use('/api/users', userRoutes);
app.use('/api/auth', authRoutes);

// Documentation Swagger
setupSwagger(app);

// Gestionnaire 404
app.use((req: Request, res: Response) => {
  res.status(404).json({ error: 'Route introuvable' });
});

// Gestionnaire d'erreurs
app.use((err: Error, req: Request, res: Response, next: any) => {
  console.error('Error:', err);
  res.status(500).json({ error: 'Erreur interne du serveur' });
});

// Démarrer le serveur
const startServer = async () => {
  try {
    await connectDatabase();
    app.listen(PORT, () => {
      console.log(`Le serveur fonctionne sur le port ${PORT}`);
      console.log(`API disponible sur http://localhost:${PORT}`);
      console.log(`Documentation Swagger sur http://localhost:${PORT}/api-docs`);
    });
  } catch (error) {
    console.error('Échec du démarrage du serveur:', error);
    process.exit(1);
  }
};

startServer();

export default app;