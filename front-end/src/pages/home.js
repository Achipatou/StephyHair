import React from 'react';
import Header from '../components/header';
import Footer from '../components/footer';
import ProductCard from '../components/productCard';

const Home = () => {
    const featuredProducts = [
        { id: 1, name: 'Body Wave Wig', price: '$59.99', image: 'body-wave-wig.jpg' },
        { id: 2, name: 'Straight Wig', price: '$69.99', image: 'straight-wig.jpg' },
        { id: 3, name: 'Deep Wave Wig', price: '$79.99', image: 'deep-wave-wig.jpg' },
    ];

    return (
        <div>
            <Header />
            <main>
                <section class="hero">
                    <h1>Welcome to Stephy Hair</h1>
                    <p>Your one-stop shop for wigs and hairdo services</p>
                    <button onClick={shopNow}>Shop Now</button>
                </section>
                <section class="featured-products">
                    <h2>Featured Products</h2>
                    <div id="product-cards">
                        {featuredProducts.map(product => (
                            <ProductCard key={product.id} product={product} />
                        ))}
                    </div>
                </section>
            </main>
            <Footer />
        </div>
    );
};

function shopNow() {
    window.location.href = '/product-catalog';
}

export default Home;
