import express, { Express, Request, Response } from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import { connectMemoryDatabase } from './config/database-memory';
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
  res.status(404).json({ error: 'Route non trouvée' });
});

// Gestionnaire d'erreurs
app.use((err: Error, req: Request, res: Response, next: any) => {
  console.error('Erreur:', err);
  res.status(500).json({ error: 'Erreur interne du serveur' });
});

// Démarrer le serveur avec MongoDB en mémoire
const startServer = async () => {
  try {
    console.log('🚀 Démarrage du serveur avec MongoDB en mémoire...');
    console.log('   Parfait pour le développement et les tests !');
    console.log('   Aucune installation MongoDB requise !\n');

    await connectMemoryDatabase();

    app.listen(PORT, () => {
      console.log(`\n${'='.repeat(60)}`);
      console.log(`✓ Le serveur fonctionne sur le port ${PORT}`);
      console.log(`✓ API disponible à http://localhost:${PORT}`);
      console.log(`✓ Documentation Swagger à http://localhost:${PORT}/api-docs`);
      console.log(`✓ Vérification de santé à http://localhost:${PORT}/health`);
      console.log(`${'='.repeat(60)}\n`);
      console.log('📖 Démarrage rapide :');
      console.log(`   1. Générer des utilisateurs : GET http://localhost:${PORT}/api/users/generate?count=10`);
      console.log(`   2. Importer des utilisateurs : POST http://localhost:${PORT}/api/users/batch`);
      console.log(`   3. Se connecter : POST http://localhost:${PORT}/api/auth`);
      console.log(`\n💡 Note : Utilisation de MongoDB en mémoire - les données seront perdues au redémarrage`);
    });
  } catch (error) {
    console.error('Échec du démarrage du serveur:', error);
    process.exit(1);
  }
};

startServer();

export default app;