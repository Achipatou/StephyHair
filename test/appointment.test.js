// appointment.test.js

const request = require('supertest');
const app = require('../app');
const Appointment = require('../models/Appointment');
const User = require('../models/User');

describe('Appointment Booking', () => {
    beforeEach(async () => {
        await Appointment.deleteMany({});
        await User.deleteMany({});
    });

    it('should book an appointment with valid information', async () => {
        const user = new User({
            username: 'testuser',
            email: 'testuser@example.com',
            password: await bcrypt.hash('password123', 10),
            authMethod: 'email',
        });
        await user.save();

        const res = await request(app)
            .post('/api/appointments')
            .send({
                user: user._id,
                service: 'Braiding',
                appointmentTime: '2023-12-01T10:00:00Z',
                status: 'Scheduled',
            });
        expect(res.status).toBe(200);
        expect(res.body.user).toBe(user._id.toString());
        expect(res.body.service).toBe('Braiding');
    });

    it('should not book an appointment with invalid information', async () => {
        const user = new User({
            username: 'testuser',
            email: 'testuser@example.com',
            password: await bcrypt.hash('password123', 10),
            authMethod: 'email',
        });
        await user.save();

        const res = await request(app)
            .post('/api/appointments')
            .send({
                user: user._id,
                service: '',
                appointmentTime: 'invalid-date',
                status: 'Scheduled',
            });
        expect(res.status).toBe(400);
    });
});
