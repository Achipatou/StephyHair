// product.test.js

const request = require('supertest');
const app = require('../app');
const Product = require('../models/Product');

describe('Product Catalog', () => {
    beforeEach(async () => {
        await Product.deleteMany({});
    });

    it('should fetch and display products', async () => {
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

        const res = await request(app).get('/api/products');
        expect(res.status).toBe(200);
        expect(res.body.length).toBe(1);
        expect(res.body[0].name).toBe('Body Wave Wig');
    });

    it('should filter products by size', async () => {
        const product1 = new Product({
            name: 'Body Wave Wig',
            description: 'A beautiful body wave wig',
            price: 59.99,
            size: '12"',
            style: 'Body Wave',
            color: 'Black',
            category: 'Wig',
        });
        const product2 = new Product({
            name: 'Straight Wig',
            description: 'A sleek straight wig',
            price: 69.99,
            size: '14"',
            style: 'Straight',
            color: 'Black',
            category: 'Wig',
        });
        await product1.save();
        await product2.save();

        const res = await request(app).get('/api/products?size=12"');
        expect(res.status).toBe(200);
        expect(res.body.length).toBe(1);
        expect(res.body[0].name).toBe('Body Wave Wig');
    });
});
