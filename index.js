// 1. Initialize cart from LocalStorage or start empty
let cart = JSON.parse(localStorage.getItem('marvelCart')) || [];

// 2. Function to update the Navbar count
function updateCartDisplay() {
    const cartBadge = document.getElementById('cart-count');
    if (cartBadge) {
        cartBadge.innerText = cart.length;
    }
}


// 3. Add to Cart Logic (Now grabs the Image too!)
const addButtons = document.querySelectorAll('.add-btn');

addButtons.forEach(button => {
    button.addEventListener('click', function() {
        // Find the main card container
        const card = this.closest('.card2') || this.parentElement;
        
        const nameElement = card.querySelector('.p-name');
        const priceElement = card.querySelector('.p-price');
        // GRAB THE IMAGE: Look for the <img> tag inside the card
        const imgElement = card.querySelector('img');

        if (nameElement && priceElement) {
            const name = nameElement.innerText.trim();
            const priceText = priceElement.innerText;
            const price = parseInt(priceText.replace(/\D/g, ''));
            // Get the image source (e.g., "Iphone 17_Pro MAX.png")
            const imageSrc = imgElement ? imgElement.getAttribute('src') : '';

            if (!isNaN(price)) {
                // Add the image to the object we save
                cart.push({ name, price, image: imageSrc });
                saveCart();
                updateCartDisplay();
                alert(`${name} added to cart!`);
            }
        }
    });
});

// 4. Display Function (Now draws the Image!)
function displayCartItems() {
    const cartItemsList = document.getElementById('cart-items-list');
    if (!cartItemsList) return; 

    cartItemsList.innerHTML = ''; 

    if (cart.length === 0) {
        cartItemsList.innerHTML = '<p style="text-align:center; padding: 20px; font-weight:bold; ">Your cart is empty.</p>';
    } else {
        cart.forEach((item, index) => {
            const safePrice = (item.price && !isNaN(item.price)) ? item.price.toLocaleString() : "0";

            cartItemsList.innerHTML += `
                <div class="cart-item" style="border: 2px solid #000000; margin: 10px; padding: 15px; display: flex; align-items: center; gap: 15px; border-radius: 10px; background: #fff;">
                    <img src="${item.image}" alt="${item.name}" style="width: 60px; height: 60px; object-fit: contain; border-radius: 5px;">
                    
                    <div style="flex-grow: 1;">
                        <strong style="font-size: 1.5rem; color: black;">${item.name}</strong><br>
                        <span style="color: #000000; ">₦${safePrice}</span>
                    </div>
                    
                    <button onclick="removeFromCart(${index})" style="background: #ff4444; color: white; border: none; padding: 8px 12px; border-radius: 5px; cursor: pointer;">
                        Delete
                    </button>
                </div>
            `;
        });
    }
}

// 5. Delete One Item
function removeFromCart(index) {
    cart.splice(index, 1);
    saveCart();
    displayCartItems();
    updateCartDisplay();
    updateTotalPrice();
}

// 6. Calculate Total Price
function updateTotalPrice() {
    const totalElement = document.getElementById('cart-total');
    if (!totalElement) return;

    let total = 0;
    cart.forEach(item => {
        total += item.price;
    });
    totalElement.innerText = `₦${total.toLocaleString()}`;
}

// 7. Clear Everything
function clearFullcart() {
    if (cart.length > 0 && confirm("Empty your entire cart?")) {
        cart = [];
        saveCart();
        displayCartItems();
        updateCartDisplay();
        updateTotalPrice();
    }
}

// Helper: Save to LocalStorage
function saveCart() {
    localStorage.setItem('marvelCart', JSON.stringify(cart));
}

// Run immediately on page load
updateCartDisplay();
displayCartItems();
updateTotalPrice();

function confirmOrder() {
    if (cart.length > 0 && confirm("Confirm your order")) {
        cart = [];
        saveCart();
        displayCartItems();
        updateCartDisplay();
        updateTotalPrice();
    }
}





