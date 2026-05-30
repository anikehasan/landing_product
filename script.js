// Function to load products into the grid
function loadProducts() {
    const productGrid = document.getElementById('productGrid');
    products.forEach(product => {
        const productCard = document.createElement('div');
        productCard.classList.add('product-card');
        productCard.setAttribute('data-product-id', product.id);
        productCard.innerHTML = `
            <img src="images/${product.image}" alt="${product.name}">
            <div class="product-info">
                <h3>${product.name}</h3>
                <p class="description">${product.shortDescription}</p>
                <p class="price">$${product.price.toFixed(2)}</p>
                <button class="btn btn-primary order-btn">Order</button>
            </div>
        `;
        productGrid.appendChild(productCard);
    });
}

// Get modal elements
const productDetailsModal = document.getElementById('productDetailsModal');
const orderFormModal = document.getElementById('orderFormModal');
const closeButtons = document.querySelectorAll('.close-button');

// Get product details modal elements
const modalProductImage = productDetailsModal.querySelector('.modal-product-image');
const modalProductName = productDetailsModal.querySelector('.modal-product-name');
const modalProductFullDescription = productDetailsModal.querySelector('.modal-product-full-description');
const modalProductBenefits = productDetailsModal.querySelector('.modal-product-benefits ul');
const modalProductPrice = productDetailsModal.querySelector('.modal-product-price');
const orderModalBtn = productDetailsModal.querySelector('.order-modal-btn');

// Get order form elements
const orderForm = document.getElementById('orderForm');
const orderProductNameInput = document.getElementById('orderProductName');

let selectedProduct = null; // To store the product currently being viewed/ordered

// Event listener for product cards to open product details modal
document.addEventListener('click', function(event) {
    const productCard = event.target.closest('.product-card');
    if (productCard) {
        const productId = parseInt(productCard.getAttribute('data-product-id'));
        selectedProduct = products.find(p => p.id === productId);

        if (selectedProduct) {
            modalProductImage.src = `images/${selectedProduct.image}`;
            modalProductName.textContent = selectedProduct.name;
            modalProductFullDescription.textContent = selectedProduct.fullDescription;
            modalProductPrice.textContent = `$${selectedProduct.price.toFixed(2)}`;

            // Clear previous benefits and add new ones
            modalProductBenefits.innerHTML = '';
            selectedProduct.benefits.forEach(benefit => {
                const li = document.createElement('li');
                li.textContent = benefit;
                modalProductBenefits.appendChild(li);
            });

            productDetailsModal.style.display = 'flex';
        }
    }

    // Handle "Order" button click directly from product card
    if (event.target.classList.contains('order-btn')) {
        const productId = parseInt(event.target.closest('.product-card').getAttribute('data-product-id'));
        selectedProduct = products.find(p => p.id === productId);
        if (selectedProduct) {
            openOrderForm(selectedProduct);
        }
    }
});

// Event listener for "Order Now" button in Product Details Modal
orderModalBtn.addEventListener('click', function() {
    if (selectedProduct) {
        productDetailsModal.style.display = 'none'; // Close details modal
        openOrderForm(selectedProduct);
    }
});


// Function to open the order form
function openOrderForm(product) {
    orderProductNameInput.value = product.name; // Set product name in hidden field
    document.getElementById('productQuantity').value = 1; // Reset quantity
    document.getElementById('orderNotes').value = ''; // Clear notes
    orderFormModal.style.display = 'flex';
}


// Close modal functionality
closeButtons.forEach(button => {
    button.addEventListener('click', function() {
        this.closest('.modal').style.display = 'none';
    });
});

window.addEventListener('click', function(event) {
    if (event.target == productDetailsModal) {
        productDetailsModal.style.display = 'none';
    }
    if (event.target == orderFormModal) {
        orderFormModal.style.display = 'none';
    }
});


// Form submission (conceptual - requires backend for actual Messenger integration)
orderForm.addEventListener('submit', function(event) {
    event.preventDefault();

    const customerName = document.getElementById('customerName').value;
    const customerPhone = document.getElementById('customerPhone').value;
    const customerAddress = document.getElementById('customerAddress').value;
    const productName = document.getElementById('orderProductName').value;
    const quantity = document.getElementById('productQuantity').value;
    const notes = document.getElementById('orderNotes').value;

    const orderDetails = {
        customerName,
        customerPhone,
        customerAddress,
        productName,
        quantity,
        notes
    };

    console.log("Order Details Submitted:", orderDetails);

    // --- IMPORTANT: This is where you would integrate with a backend
    // to send data to Facebook Messenger/Page Inbox.
    // Example (pseudo-code, requires server-side implementation):
    // fetch('/api/send-messenger-order', {
    //     method: 'POST',
    //     headers: {
    //         'Content-Type': 'application/json',
    //     },
    //     body: JSON.stringify(orderDetails),
    // })
    // .then(response => response.json())
    // .then(data => {
    //     if (data.success) {
    //         alert('Order placed successfully! We will contact you shortly.');
    //         orderFormModal.style.display = 'none';
    //         orderForm.reset();
    //     } else {
    //         alert('There was an error placing your order. Please try again.');
    //     }
    // })
    // .catch((error) => {
    //     console.error('Error:', error);
    //     alert('A network error occurred. Please try again.');
    // });
    // ---

    alert('Order submitted (conceptually)! Check console for details. Real Messenger integration requires backend.');
    orderFormModal.style.display = 'none';
    orderForm.reset();
});


// FAQ Accordion
document.querySelectorAll('.accordion-header').forEach(button => {
    button.addEventListener('click', () => {
        const accordionContent = button.nextElementSibling;

        button.classList.toggle('active');

        if (button.classList.contains('active')) {
            accordionContent.style.maxHeight = accordionContent.scrollHeight + 'px';
        } else {
            accordionContent.style.maxHeight = 0;
        }
    });
});


// Smooth scroll for "Order Now" in Hero
function scrollToProducts() {
    document.getElementById('products').scrollIntoView({
        behavior: 'smooth'
    });
}

// Initial load
document.addEventListener('DOMContentLoaded', () => {
    loadProducts();
});