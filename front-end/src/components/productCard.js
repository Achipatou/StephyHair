import React from 'react';

const ProductCard = ({ product }) => {
    return (
        <div class="product-card">
            <img src={`/images/${product.image}`} alt={product.name} />
            <h3>{product.name}</h3>
            <p>{product.price}</p>
            <button onClick={() => addToCart(product.id)}>Add to Cart</button>
        </div>
    );
};

function addToCart(productId) {
    // Add to cart logic here
    console.log(`Product ${productId} added to cart`);
}

export default ProductCard;
