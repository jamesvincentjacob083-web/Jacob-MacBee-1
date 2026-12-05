// === MOBILE MENU ===
const menuBtn = document.getElementById('menuBtn');
const closeMenu = document.getElementById('closeMenu');
const mobileMenu = document.getElementById('mobileMenu');
const overlay = document.getElementById('overlay');

function openMenu() {
    mobileMenu.classList.add('open');
    overlay.classList.add('open');
}

function closeMenuFunc() {
    mobileMenu.classList.remove('open');
    overlay.classList.remove('open');
}

menuBtn.addEventListener('click', openMenu);
closeMenu.addEventListener('click', closeMenuFunc);
overlay.addEventListener('click', closeMenuFunc);

document.querySelectorAll('.mobile-link').forEach(link => {
    link.addEventListener('click', closeMenuFunc);
});

// === MENU FILTER ===
const filterBtns = document.querySelectorAll('.filter-btn');
const menuCards = document.querySelectorAll('.menu-card');

filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        filterBtns.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        
        const filter = btn.dataset.filter;
        menuCards.forEach(card => {
            if (filter === 'all' || card.dataset.category === filter) {
                card.style.display = 'block';
            } else {
                card.style.display = 'none';
            }
        });
    });
});

// === ORDER FORM & QUANTITY ===
const orderForm = document.getElementById('orderForm');
const totalDisplay = document.getElementById('totalDisplay');

// Update checkbox when quantity changes
document.querySelectorAll('.qty-input').forEach(input => {
    input.addEventListener('input', function() {
        const id = this.id.replace('qty-', '');
        const checkbox = document.getElementById(id);
        if (parseInt(this.value) > 0) {
            checkbox.checked = true;
        } else {
            checkbox.checked = false;
        }
        updateTotal();
    });
});

// Plus buttons
document.querySelectorAll('.qty-btn.plus').forEach(btn => {
    btn.addEventListener('click', function() {
        const id = this.dataset.id;
        const qtyInput = document.getElementById('qty-' + id);
        qtyInput.value = parseInt(qtyInput.value) + 1;
        qtyInput.dispatchEvent(new Event('input'));
    });
});

// Minus buttons
document.querySelectorAll('.qty-btn.minus').forEach(btn => {
    btn.addEventListener('click', function() {
        const id = this.dataset.id;
        const qtyInput = document.getElementById('qty-' + id);
        if (parseInt(qtyInput.value) > 0) {
            qtyInput.value = parseInt(qtyInput.value) - 1;
            qtyInput.dispatchEvent(new Event('input'));
        }
    });
});

// Calculate total
function updateTotal() {
    let grandTotal = 0;
    
    const items = [
        { id: 'item1', name: 'Classic Burger', price: 95 },
        { id: 'item2', name: 'Crispy Chicken Meal', price: 79 },
        { id: 'item3', name: 'Value Combo', price: 178 },
        { id: 'item4', name: 'Golden Fries', price: 65 }
    ];
    
    items.forEach(item => {
        const qty = parseInt(document.getElementById('qty-' + item.id).value) || 0;
        grandTotal += item.price * qty;
    });
    
    totalDisplay.textContent = '₱' + grandTotal.toFixed(2);
}

// Submit order
orderForm.addEventListener('submit', function(e) {
    e.preventDefault();
    
    const name = document.getElementById('name').value;
    const phone = document.getElementById('phone').value;
    const address = document.getElementById('address').value;
    const orderType = document.getElementById('type').value;
    
    const orderItems = [];
    let grandTotal = 0;
    
    const items = [
        { id: 'item1', name: 'Classic Burger', price: 95 },
        { id: 'item2', name: 'Crispy Chicken Meal', price: 79 },
        { id: 'item3', name: 'Value Combo', price: 178 },
        { id: 'item4', name: 'Golden Fries', price: 65 }
    ];
    
    items.forEach(item => {
        const qty = parseInt(document.getElementById('qty-' + item.id).value) || 0;
        if (qty > 0) {
            const subtotal = item.price * qty;
            orderItems.push({
                name: item.name,
                quantity: qty,
                price: item.price,
                subtotal: subtotal
            });
            grandTotal += subtotal;
        }
    });
    
    if (orderItems.length === 0) {
        document.getElementById('formMessage').textContent = '⚠️ Please add at least one item!';
        return;
    }
    
    const newOrder = {
        name: name,
        phone: phone,
        address: address,
        orderType: orderType,
        items: orderItems,
        total: grandTotal,
        date: new Date().toLocaleString()
    };
    
    let orderHistory = JSON.parse(localStorage.getItem('receiptHistory')) || [];
    orderHistory.push(newOrder);
    localStorage.setItem('receiptHistory', JSON.stringify(orderHistory));
    
    document.getElementById('formMessage').textContent = `Thanks, ${name}! Total: ₱${grandTotal.toFixed(2)}. Redirecting...`;
    
    setTimeout(function() {
        orderForm.reset();
        document.querySelectorAll('.qty-input').forEach(input => input.value = 0);
        updateTotal();
        window.location.href = "receipt.html";
    }, 1200);
});
