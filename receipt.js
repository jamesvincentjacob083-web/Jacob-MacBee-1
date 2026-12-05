document.addEventListener('DOMContentLoaded', function() {
    loadOrderHistory();
});

function loadOrderHistory() {
    const receiptContainer = document.getElementById('receiptContainer');
    const orderHistory = JSON.parse(localStorage.getItem('receiptHistory')) || [];

    if (orderHistory.length === 0) {
        receiptContainer.innerHTML = `
            <div style="text-align: center; padding: 60px 20px; background: white; border-radius: 12px; box-shadow: 0 2px 8px rgba(0,0,0,0.05);">
                <i class="fa-solid fa-file-circle-xmark" style="font-size: 4rem; color: #ccc;"></i>
                <h3 style="color: #777; margin-top: 15px;">No orders yet!</h3>
                <p style="color: #999; margin-bottom: 25px;">Place your first order to see it here.</p>
                <a href="index.html#order" class="btn primary-btn">Place an Order</a>
            </div>
        `;
        return;
    }

    receiptContainer.innerHTML = '';
    orderHistory.slice().reverse().forEach(function(order, index) {
        let itemsHTML = '';

        if (order.items && Array.isArray(order.items)) {
            order.items.forEach(function(item) {
                itemsHTML += `
                    <tr>
                        <td style="padding: 6px 0;">${item.name}</td>
                        <td style="padding: 6px 0; text-align: center;">× ${item.quantity}</td>
                        <td style="padding: 6px 0; text-align: right;">₱${item.subtotal.toFixed(2)}</td>
                    </tr>
                `;
            });
        }

        const displayNumber = orderHistory.length - index;

        receiptContainer.innerHTML += `
            <div style="background: white; border-radius: 12px; padding: 25px; margin-bottom: 20px; box-shadow: 0 2px 8px rgba(0,0,0,0.08);">
                <div style="display: flex; justify-content: space-between; border-bottom: 1px solid #eee; padding-bottom: 12px; margin-bottom: 15px;">
                    <h3 style="color: #a2be31; margin: 0;">Order #${displayNumber}</h3>
                    <small style="color: #777; font-size: 0.85rem;">${order.date}</small>
                </div>
                <p style="margin: 5px 0;"><strong>Name:</strong> ${order.name}</p>
                <p style="margin: 5px 0;"><strong>Contact:</strong> ${order.phone}</p>
                <p style="margin: 5px 0;"><strong>Address:</strong> ${order.address || '—'}</p>
                <p style="margin: 5px 0;"><strong>Order Type:</strong> ${order.orderType}</p>
                
                <table style="width: 100%; border-collapse: collapse; margin-top: 12px;">
                    <thead>
                        <tr style="border-bottom: 1px solid #ddd;">
                            <th style="text-align: left; padding: 8px 0;">Item</th>
                            <th style="text-align: center; padding: 8px 0;">Qty</th>
                            <th style="text-align: right; padding: 8px 0;">Subtotal</th>
                        </tr>
                    </thead>
                    <tbody>
                        ${itemsHTML}
                    </tbody>
                    <tfoot>
                        <tr style="border-top: 2px solid #ddd;">
                            <td colspan="2" style="padding-top: 12px;"><strong>GRAND TOTAL:</strong></td>
                            <td style="padding-top: 12px; text-align: right; font-size: 1.15rem; color: #a2be31; font-weight: bold;">₱${order.total.toFixed(2)}</td>
                        </tr>
                    </tfoot>
                </table>
            </div>
        `;
    });
}

function clearHistory() {
    if (confirm(' Clear all history? This cannot be undone!')) {
        localStorage.removeItem('receiptHistory');
        loadOrderHistory();
    }
}
