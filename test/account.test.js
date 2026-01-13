// account.test.js

const request = require('supertest');
const app = require('../app');
const User = require('../models/User');
const Order = require('../models/Order');
const Appointment = require('../models/Appointment');

describe('Account Management', () => {
    beforeEach(async () => {
        await User.deleteMany({});
        await Order.deleteMany({});
        await Appointment.deleteMany({});
    });

    it('should update user profile information', async () => {
        const user = new User({
            username: 'testuser',
            email: 'testuser@example.com',
            password: await bcrypt.hash('password123', 10),
            authMethod: 'email',
        });
        await user.save();

        const res = await request(app)
            .put(`/api/users/${user._id}`)
            .send({
                username: 'newusername',
                email: 'newemail@example.com',
            });
        expect(res.status).toBe(200);
        expect(res.body.username).toBe('newusername');
        expect(res.body.email).toBe('newemail@example.com');
    });

    it('should view order history', async () => {
        const user = new User({
            username: 'testuser',
            email: 'testuser@example.com',
            password: await bcrypt.hash('password123', 10),
            authMethod: 'email',
        });
        await user.save();

        const order = new Order({
            user: user._id,
            totalPrice: 59.99,
            paymentMethod: 'Credit Card',
            paymentStatus: 'Completed',
        });
        await order.save();

        const res = await request(app).get(`/api/users/${user._id}/orders`);
        expect(res.status).toBe(200);
        expect(res.body.length).toBe(1);
        expect(res.body[0].totalPrice).toBe(59.99);
    });

    it('should view appointment history', async () => {
        const user = new User({
            username: 'testuser',
            email: 'testuser@example.com',
            password: await bcrypt.hash('password123', 10),
            authMethod: 'email',
        });
        await user.save();

        const appointment = new Appointment({
            user: user._id,
            service: 'Braiding',
            appointmentTime: '2023-12-01T10:00:00Z',
            status: 'Scheduled',
        });
        await appointment.save();

        const res = await request(app).get(`/api/users/${user._id}/appointments`);
        expect(res.status).toBe(200);
        expect(res.body.length).toBe(1);
        expect(res.body[0].service).toBe('Braiding');
    });
});
