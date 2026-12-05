const receiptContainer = document.getElementById('receiptContainer');
const orderHistory = JSON.parse(localStorage.getItem('receiptHistory')) || [];

if (orderHistory.length === 0) {
    receiptContainer.innerHTML = `
        <div style="text-align: center; padding: 40px; background: white; border-radius: 8px;">
            <i class="fa-solid fa-file-circle-xmark" style="font-size: 3rem; color: #ccc;"></i>
            <h3 style="color: #777; margin-top: 15px;">No orders yet!</h3>
            <p style="color: #999;">Place your first order to see it here.</p>
            <a href="index.html #order" class="btn primary-btn" style="margin-top: 15px;">Place an Order</a>
        </div>
    `;
} else {
    orderHistory.forEach(function(order, index) {
        let itemsHTML = '';
        
        if (order.items && Array.isArray(order.items)) {
            order.items.forEach(function(item) {
                itemsHTML += `
                <tr>
                    <td style="padding: 4px 0;">${item.name}</td>
                    <td style="padding: 4px 0; text-align: center;">× ${item.quantity}</td>
                    <td style="padding: 4px 0; text-align: right;">₱${item.subtotal.toFixed(2)}</td>
                </tr>
                `;
            });
        }
        
        receiptContainer.innerHTML += `
        <div style="background: white; border-radius: 8px; padding: 20px; margin-bottom: 20px; box-shadow: 0 2px 5px rgba(0,0,0,0.1);">
            <div style="display: flex; justify-content: space-between; border-bottom: 1px solid #eee; padding-bottom: 10px; margin-bottom: 15px;">
                <h3 style="color: #a2be31;">Order #${index + 1}</h3>
                <small style="color: #777;">${order.date}</small>
            </div>
            <p><strong>Name:</strong> ${order.name}</p>
            <p><strong>Contact:</strong> ${order.phone}</p>
            <p><strong>Order Type:</strong> ${order.orderType}</p>
            
            <table style="width: 100%; border-collapse: collapse; margin-top: 10px;">
                <thead>
                    <tr style="border-bottom: 1px solid #ddd;">
                        <th style="text-align: left; padding-bottom: 8px;">Item</th>
                        <th style="text-align: center; padding-bottom: 8px;">Qty</th>
                        <th style="text-align: right; padding-bottom: 8px;">Subtotal</th>
                    </tr>
                </thead>
                <tbody>
                    ${itemsHTML}
                </tbody>
                <tfoot>
                    <tr style="border-top: 2px solid #ddd;">
                        <td colspan="2" style="padding-top: 10px;"><strong>GRAND TOTAL:</strong></td>
                        <td style="padding-top: 10px; text-align: right; font-size: 1.1rem; color: #a2be31; font-weight: bold;">₱${order.total.toFixed(2)}</td>
                    </tr>
                </tfoot>
            </table>
        </div>
        `;
    });
}

function clearHistory() {
    if (confirm('Clear all history? This cannot be undone!')) {
        localStorage.removeItem('receiptHistory');
        location.reload();
    }
}
