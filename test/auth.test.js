// auth.test.js

const request = require('supertest');
const app = require('../app');
const User = require('../models/User');

describe('User Authentication', () => {
    beforeEach(async () => {
        await User.deleteMany({});
    });

    it('should register a new user with email/password', async () => {
        const res = await request(app)
            .post('/api/auth/register')
            .send({
                username: 'testuser',
                email: 'testuser@example.com',
                password: 'password123',
                authMethod: 'email',
            });
        expect(res.status).toBe(200);
        expect(res.body.token).toBeDefined();
    });

    it('should log in with valid credentials', async () => {
        const user = new User({
            username: 'testuser',
            email: 'testuser@example.com',
            password: await bcrypt.hash('password123', 10),
            authMethod: 'email',
        });
        await user.save();

        const res = await request(app)
            .post('/api/auth/login')
            .send({
                email: 'testuser@example.com',
                password: 'password123',
            });
        expect(res.status).toBe(200);
        expect(res.body.token).toBeDefined();
    });

    it('should not log in with invalid credentials', async () => {
        const res = await request(app)
            .post('/api/auth/login')
            .send({
                email: 'testuser@example.com',
                password: 'wrongpassword',
            });
        expect(res.status).toBe(400);
    });
});
