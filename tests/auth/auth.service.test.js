jest.mock('bcrypt');
jest.mock('jsonwebtoken');
jest.mock('../../src/modules/v1/auth/auth.model', () => ({
    findByEmail: jest.fn(),
    create: jest.fn()
}));

jest.mock('../../src/config/jwt', () => ({
    JWT_SECRET: 'test-secret'
}));

const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const model = require('../../src/modules/v1/auth/auth.model');
const authService = require('../../src/modules/v1/auth/auth.service');


describe('Auth Service - register', () => {
    beforeEach(() => {
        jest.clearAllMocks();
    });

    it('crée un utilisateur si email inexistant', async () => {
        model.findByEmail.mockReturnValue(null);
        bcrypt.hash.mockResolvedValue('hashed-password');
        model.create.mockResolvedValue({
            email: 'test@mail.com',
            password: 'hashed-password'
        });

        const user = await authService.register({
            email: 'test@mail.com',
            password: '1234'
        });

        expect(bcrypt.hash).toHaveBeenCalledWith('1234', 10);
        expect(model.create).toHaveBeenCalledWith({
            email: 'test@mail.com',
            password: 'hashed-password'
        });
        expect(user.email).toBe('test@mail.com');
    });

    it('throw une erreur si user existe déjà', async () => {
        model.findByEmail.mockReturnValue({ email: 'test@mail.com' });

        await expect(
            authService.register({
                email: 'test@mail.com',
                password: '1234'
            })
        ).rejects.toThrow('User exists');
    });
});


describe('Auth Service - login', () => {
    beforeEach(() => {
        jest.clearAllMocks();
    });

    it('retourne un JWT si credentials valides', async () => {
        model.findByEmail.mockReturnValue({
            id: 1,
            email: 'test@mail.com',
            password: 'hashed-password'
        });

        bcrypt.compare.mockResolvedValue(true);
        jwt.sign.mockReturnValue('fake-jwt-token');

        const token = await authService.login({
            email: 'test@mail.com',
            password: '1234'
        });

        expect(bcrypt.compare).toHaveBeenCalledWith(
            '1234',
            'hashed-password'
        );

        expect(jwt.sign).toHaveBeenCalledWith(
            { id: 1, email: 'test@mail.com' },
            'test-secret',
            { expiresIn: '1h' }
        );

        expect(token).toBe('fake-jwt-token');
    });

    it('throw une erreur si email invalide', async () => {
        model.findByEmail.mockReturnValue(null);

        await expect(
            authService.login({
                email: 'wrong@mail.com',
                password: '1234'
            })
        ).rejects.toThrow('Invalid credentials');
    });

    it('throw une erreur si password invalide', async () => {
        model.findByEmail.mockReturnValue({
            password: 'hashed-password'
        });

        bcrypt.compare.mockResolvedValue(false);

        await expect(
            authService.login({
                email: 'test@mail.com',
                password: 'wrong'
            })
        ).rejects.toThrow('Invalid credentials');
    });
});

