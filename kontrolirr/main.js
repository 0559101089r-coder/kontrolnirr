document.addEventListener('DOMContentLoaded', () => {
    const container = document.getElementById('products-container');
    const API_URL = 'https://fakestoreapi.com/products/';

    async function fetchProducts() {
        try {
            const response = await fetch(API_URL);

            if (!response.ok) {
    throw new Error(`Ошибка HTTP: ${response.status}`);
}

            const products = await response.json();
            displayProducts(products);

        } catch (error) {
            console.error('Ошибка при получении данных:', error);
            container.innerHTML = '<p class="error-message">Не удалось загрузить товары. Попробуйте позже.</p>';
        }
    }

    function displayProducts(products) {
        if (products.length === 0) {
            container.innerHTML = '<p>Товары не найдены.</p>';
            return;
        }

        container.innerHTML = products.map(product => `
            <div class="product-card">
                <img src="${product.image}" alt="${product.title}" class="product-image">
                <h2 class="product-title">${product.title}</h2>
                <p class="product-description">${product.description}</p>
                <div class="product-price">$${Number(product.price).toFixed(2)}</div>
            </div>
        `).join('');
    }

    fetchProducts();
});