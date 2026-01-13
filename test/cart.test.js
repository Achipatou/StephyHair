// cart.test.js

const request = require('supertest');
const app = require('../app');
const Cart = require('../models/Cart');
const Product = require('../models/Product');

describe('Shopping Cart', () => {
    beforeEach(async () => {
        await Cart.deleteMany({});
        await Product.deleteMany({});
    });

    it('should add a product to the cart', async () => {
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
            .post('/api/cart')
            .send({ productId: product._id });
        expect(res.status).toBe(200);
        expect(res.body.items.length).toBe(1);
        expect(res.body.items[0].name).toBe('Body Wave Wig');
    });

    it('should remove a product from the cart', async () => {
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

        const cart = new Cart({
            user: 'testuser',
            items: [{ product: product._id, quantity: 1 }],
        });
        await cart.save();

        const res = await request(app)
            .delete(`/api/cart/${cart._id}/items/${product._id}`);
        expect(res.status).toBe(200);
        expect(res.body.items.length).toBe(0);
    });
});
