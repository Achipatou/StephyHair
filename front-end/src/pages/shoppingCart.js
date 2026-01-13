// shoppingCart.js

import React, { useState } from 'react';
import axios from 'axios';

const ShoppingCart = () => {
    const [cartItems, setCartItems] = useState([]);

    const addToCart = async (productId) => {
        const data = await addToCart(productId);
        setCartItems(data);
    };

    const calculateTotal = () => {
        return cartItems.reduce((total, item) => total + item.price, 0);
    };

    return (
        <div>
            <h1>Shopping Cart</h1>
            <div className="cart-items">
                {cartItems.map(item => (
                    <div key={item._id} className="cart-item">
                        <h2>{item.name}</h2>
                        <p>{item.price}</p>
                        <button onClick={() => removeFromCart(item._id)}>Remove</button>
                    </div>
                ))}
            </div>
            <div className="cart-total">
                <h2>Total: ${calculateTotal()}</h2>
                <button onClick={proceedToCheckout}>Proceed to Checkout</button>
            </div>
        </div>
    );
};

export default ShoppingCart;
