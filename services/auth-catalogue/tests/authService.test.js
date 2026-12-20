const authService = require('../services/authService');

const SECRET = 'test-secret';

describe('password hashing', () => {
  test('hash is not the plain password and verifies correctly', async () => {
    const hash = await authService.hashPassword('Password123');
    expect(hash).not.toBe('Password123');
    expect(await authService.verifyPassword('Password123', hash)).toBe(true);
  });

  test('wrong password is rejected', async () => {
    const hash = await authService.hashPassword('Password123');
    expect(await authService.verifyPassword('WrongPass', hash)).toBe(false);
  });

  test('same password produces different hashes (salting)', async () => {
    const a = await authService.hashPassword('Password123');
    const b = await authService.hashPassword('Password123');
    expect(a).not.toBe(b);
  });
});

describe('JWT handling', () => {
  const user = { _id: 'abc123', role: 'librarian' };

  test('token round-trips with id and role', () => {
    const token = authService.signToken(user, SECRET);
    const payload = authService.verifyToken(token, SECRET);
    expect(payload.sub).toBe('abc123');
    expect(payload.role).toBe('librarian');
  });

  test('token signed with a different secret is rejected', () => {
    const token = authService.signToken(user, 'other-secret');
    expect(() => authService.verifyToken(token, SECRET)).toThrow();
  });

  test('expired token is rejected', () => {
    const token = authService.signToken(user, SECRET, '-1s');
    expect(() => authService.verifyToken(token, SECRET)).toThrow();
  });
});