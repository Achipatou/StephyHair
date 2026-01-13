// checkout.js

import React, { useState } from 'react';
import axios from 'axios';

const Checkout = () => {
    const [user, setUser] = useState('');
    const [totalPrice, setTotalPrice] = useState(0);
    const [paymentMethod, setPaymentMethod] = useState('');
    const [paymentStatus, setPaymentStatus] = useState('');

    const createOrder = async () => {
        const data = await createOrder(user, totalPrice, paymentMethod, paymentStatus);
        // Handle order creation response
    };

    return (
        <div>
            <h1>Checkout</h1>
            <form onSubmit={createOrder}>
                <div>
                    <label>User ID:</label>
                    <input
                        type="text"
                        value={user}
                        onChange={(e) => setUser(e.target.value)}
                    />
                </div>
                <div>
                    <label>Total Price:</label>
                    <input
                        type="number"
                        value={totalPrice}
                        onChange={(e) => setTotalPrice(e.target.value)}
                    />
                </div>
                <div>
                    <label>Payment Method:</label>
                    <input
                        type="text"
                        value={paymentMethod}
                        onChange={(e) => setPaymentMethod(e.target.value)}
                    />
                </div>
                <div>
                    <label>Payment Status:</label>
                    <input
                        type="text"
                        value={paymentStatus}
                        onChange={(e) => setPaymentStatus(e.target.value)}
                    />
                </div>
                <button type="submit">Place Order</button>
            </form>
        </div>
    );
};

export default Checkout;
