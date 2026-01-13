// checkout.test.js

const request = require('supertest');
const app = require('../app');
const Order = require('../models/Order');
const User = require('../models/User');
const Product = require('../models/Product');

describe('Checkout', () => {
    beforeEach(async () => {
        await Order.deleteMany({});
        await User.deleteMany({});
        await Product.deleteMany({});
    });

    it('should place an order with valid payment information', async () => {
        const user = new User({
            username: 'testuser',
            email: 'testuser@example.com',
            password: await bcrypt.hash('password123', 10),
            authMethod: 'email',
        });
        await user.save();

        const product = new Product({
            name: 'Body Wave Wig',
            description: 'A beautiful body wave wig',
            price: 59.99,
            size: '12"',
            style: 'Body Wave',
            color: 'Black',
            category: 'Wig',
        });
        await product.save();

        const res = await request(app)
            .post('/api/orders')
            .send({
                user: user._id,
                totalPrice: 59.99,
                paymentMethod: 'Credit Card',
                paymentStatus: 'Completed',
                items: [{ product: product._id, quantity: 1 }],
            });
        expect(res.status).toBe(200);
        expect(res.body.user).toBe(user._id.toString());
        expect(res.body.totalPrice).toBe(59.99);
    });

    it('should not place an order with invalid payment information', async () => {
        const user = new User({
            username: 'testuser',
            email: 'testuser@example.com',
            password: await bcrypt.hash('password123', 10),
            authMethod: 'email',
        });
        await user.save();

        const res = await request(app)
            .post('/api/orders')
            .send({
                user: user._id,
                totalPrice: 59.99,
                paymentMethod: 'Invalid Payment Method',
                paymentStatus: 'Failed',
            });
        expect(res.status).toBe(400);
    });
});
