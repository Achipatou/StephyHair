// productCatalog.js

import React, { useEffect, useState } from 'react';
import axios from 'axios';
import ProductCard from '../components/productCard';

const ProductCatalog = () => {
    const [products, setProducts] = useState([]);

    useEffect(() => {
        async function fetchData() {
            const data = await fetchProducts();
            setProducts(data);
        }
        fetchData();
    }, []);

    return (
        <div>
            <h1>Product Catalog</h1>
            <div className="product-grid">
                {products.map(product => (
                    <ProductCard key={product._id} product={product} />
                ))}
            </div>
        </div>
    );
};

export default ProductCatalog;
