// scripts.js

// Function to fetch products from the back-end API
async function fetchProducts() {
    try {
        const response = await axios.get('/api/products');
        return response.data;
    } catch (err) {
        console.error(err);
    }
}

// Function to add a product to the cart
async function addToCart(productId) {
    try {
        const response = await axios.post('/api/cart', { productId });
        return response.data;
    } catch (err) {
        console.error(err);
    }
}

// Function to register a new user
async function registerUser(username, email, password, authMethod) {
    try {
        const response = await axios.post('/api/auth/register', {
            username,
            email,
            password,
            authMethod,
        });
        return response.data;
    } catch (err) {
        console.error(err);
    }
}

// Function to log in a user
async function loginUser(email, password) {
    try {
        const response = await axios.post('/api/auth/login', { email, password });
        return response.data;
    } catch (err) {
        console.error(err);
    }
}

// Function to create an order
async function createOrder(user, totalPrice, paymentMethod, paymentStatus) {
    try {
        const response = await axios.post('/api/orders', {
            user,
            totalPrice,
            paymentMethod,
            paymentStatus,
        });
        return response.data;
    } catch (err) {
        console.error(err);
    }
}

// Function to book an appointment
async function bookAppointment(user, service, appointmentTime, status) {
    try {
        const response = await axios.post('/api/appointments', {
            user,
            service,
            appointmentTime,
            status,
        });
        return response.data;
    } catch (err) {
        console.error(err);
    }
}
