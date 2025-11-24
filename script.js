// PRODUCT LIST (25+ items - you can add more)
const products = [
    // Clothes
    {id: 1, name: "Men T-Shirt", price: 18, image: "https://via.placeholder.com/250"},
    {id: 2, name: "Women Dress", price: 35, image: "https://via.placeholder.com/250"},
    {id: 3, name: "Hoodie", price: 28, image: "https://via.placeholder.com/250"},
    {id: 4, name: "Blue Jeans", price: 32, image: "https://via.placeholder.com/250"},

    // Shoes
    {id: 5, name: "Nike Sneakers", price: 75, image: "https://via.placeholder.com/250"},
    {id: 6, name: "Adidas Running", price: 65, image: "https://via.placeholder.com/250"},

    // Phones
    {id: 7, name: "iPhone 14 Pro", price: 1200, image: "https://via.placeholder.com/250"},
    {id: 8, name: "Samsung S23", price: 950, image: "https://via.placeholder.com/250"},
    {id: 9, name: "Tecno Spark 10", price: 180, image: "https://via.placeholder.com/250"},

    // Laptops
    {id: 10, name: "Dell Inspiron", price: 590, image: "https://via.placeholder.com/250"},
    {id: 11, name: "MacBook Air M1", price: 999, image: "https://via.placeholder.com/250"},
    {id: 12, name: "HP Pavilion", price: 650, image: "https://via.placeholder.com/250"},

    // TVs
    {id: 13, name: "Samsung 50\" TV", price: 420, image: "https://via.placeholder.com/250"},
    {id: 14, name: "LG 55\" Smart TV", price: 520, image: "https://via.placeholder.com/250"},

    // Accessories
    {id: 15, name: "AirPods Pro", price: 220, image: "https://via.placeholder.com/250"},
    {id: 16, name: "Bluetooth Speaker", price: 48, image: "https://via.placeholder.com/250"},
    {id: 17, name: "Smart Watch", price: 80, image: "https://via.placeholder.com/250"},

    // More electronics
    {id: 18, name: "Wireless Headphones", price: 55, image: "https://via.placeholder.com/250"},
    {id: 19, name: "Samsung Earbuds", price: 90, image: "https://via.placeholder.com/250"},

    // Extra clothing
    {id: 20, name: "Men Suit", price: 120, image: "https://via.placeholder.com/250"},
    {id: 21, name: "Women Top", price: 25, image: "https://via.placeholder.com/250"},
    {id: 22, name: "Sports Shorts", price: 20, image: "https://via.placeholder.com/250"},

    // Footwear
    {id: 23, name: "Leather Boots", price: 95, image: "https://via.placeholder.com/250"},
    {id: 24, name: "Casual Shoes", price: 45, image: "https://via.placeholder.com/250"},
    {id: 25, name: "Flip Flops", price: 15, image: "https://via.placeholder.com/250"},
];

// Load Products into Page
const container = document.getElementById("products");
products.forEach(p => {
    container.innerHTML += `
        <div class="product">
            <img src="${p.image}">
            <h3>${p.name}</h3>
            <p>$${p.price}</p>
            <button onclick="addToCart(${p.id})">Add to Cart</button>
        </div>
    `;
});

// Cart System
let cart = [];

function addToCart(id) {
    const item = products.find(p => p.id === id);
    cart.push(item);
    updateCart();
}

function updateCart() {
    document.getElementById("cartCount").innerText = cart.length;

    const cartItems = document.getElementById("cartItems");
    const cartTotal = document.getElementById("cartTotal");
    cartItems.innerHTML = "";

    let total = 0;
    cart.forEach(item => {
        total += item.price;

        cartItems.innerHTML += `
            <div class="cart-item">
                <span>${item.name}</span>
                <span>$${item.price}</span>
            </div>
        `;
    });

    cartTotal.innerText = total;
}

// Cart sidebar controls
document.getElementById("openCart").onclick = () => {
    document.getElementById("cartSidebar").style.right = "0";
};

document.getElementById("closeCart").onclick = () => {
    document.getElementById("cartSidebar").style.right = "-400px";
};

// Checkout logic
document.getElementById("checkoutBtn").onclick = () => {
    const method = document.getElementById("paymentMethod").value;

    alert(
        "Payment Method: " + method +
        "\nTotal: $" + document.getElementById("cartTotal").innerText +
        "\n\n(This is demo checkout — no real payment processed.)"
    );

    cart = [];
    updateCart();
};
