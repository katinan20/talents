import { hashPassword, comparePassword, generateToken, verifyToken } from '../utils/auth';

describe('Authentication Utilities', () => {
  describe('Password Hashing', () => {
    it('should hash a password', async () => {
      const password = 'testPassword123';
      const hashed = await hashPassword(password);

      expect(hashed).toBeDefined();
      expect(hashed).not.toBe(password);
      expect(hashed.length).toBeGreaterThan(0);
    });

    it('générer des hachages différents pour un même mot de passe', async () => {
      const password = 'testPassword123';
      const hash1 = await hashPassword(password);
      const hash2 = await hashPassword(password);

      expect(hash1).not.toBe(hash2);
    });

    it('vérifier le mot de passe correct', async () => {
      const password = 'testPassword123';
      const hashed = await hashPassword(password);
      const isValid = await comparePassword(password, hashed);

      expect(isValid).toBe(true);
    });

    it('refuser un mot de passe incorrect', async () => {
      const password = 'testPassword123';
      const wrongPassword = 'wrongPassword';
      const hashed = await hashPassword(password);
      const isValid = await comparePassword(wrongPassword, hashed);

      expect(isValid).toBe(false);
    });
  });

  describe('JWT Token', () => {
    it('générer un jeton JWT', () => {
      const payload = { email: 'test@example.com', role: 'user' };
      const token = generateToken(payload);

      expect(token).toBeDefined();
      expect(typeof token).toBe('string');
      expect(token.length).toBeGreaterThan(0);
    });

    it('vérifier et décoder un jeton valide', () => {
      const payload = { email: 'test@example.com', role: 'user' };
      const token = generateToken(payload);
      const decoded = verifyToken(token);

      expect(decoded.email).toBe(payload.email);
      expect(decoded.role).toBe(payload.role);
    });

    it('générer une erreur en cas de jeton invalide', () => {
      const invalidToken = 'invalid.token.here';
      expect(() => verifyToken(invalidToken)).toThrow();
    });
  });
});
