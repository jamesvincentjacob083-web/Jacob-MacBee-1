document.addEventListener('DOMContentLoaded', function() {
    loadOrderHistory();
});

function loadOrderHistory() {
    const receiptContainer = document.getElementById('receiptContainer');
    const orderHistory = JSON.parse(localStorage.getItem('receiptHistory')) || [];

    console.log('Loaded orders:', orderHistory);

    if (orderHistory.length === 0) {
        receiptContainer.innerHTML = `
            <div style="text-align: center; padding: 60px 20px; background: white; border-radius: 12px; box-shadow: 0 2px 8px rgba(0,0,0,0.05); max-width: 500px; margin: 0 auto;">
                <i class="fa-solid fa-file-circle-xmark" style="font-size: 4rem; color: #ccc;"></i>
                <h3 style="color: #777; margin-top: 15px; font-size: 1.3rem;">No orders yet!</h3>
                <p style="color: #999; margin-bottom: 25px; font-size: 1rem;">Place your first order to see it here.</p>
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
                        <td style="padding: 10px 8px; font-size: 0.95rem;">${item.name}</td>
                        <td style="padding: 10px 8px; text-align: center; font-size: 0.95rem;">× ${item.quantity}</td>
                        <td style="padding: 10px 8px; text-align: right; font-size: 0.95rem;">₱${item.subtotal.toFixed(2)}</td>
                    </tr>
                `;
            });
        }

        const displayNumber = orderHistory.length - index;

        receiptContainer.innerHTML += `
            <div style="background: white; border-radius: 12px; padding: 25px; margin-bottom: 25px; box-shadow: 0 2px 8px rgba(0,0,0,0.08); max-width: 650px; margin-left: auto; margin-right: auto;">
                <div style="display: flex; flex-wrap: wrap; justify-content: space-between; align-items: center; border-bottom: 2px solid #f0f0f0; padding-bottom: 15px; margin-bottom: 18px; gap: 10px;">
                    <h3 style="color: #a2be31; margin: 0; font-size: 1.25rem;">Order #${displayNumber}</h3>
                    <small style="color: #888; font-size: 0.85rem;">${order.date}</small>
                </div>
                <div style="margin-bottom: 18px; line-height: 1.8; font-size: 0.95rem;">
                    <p style="margin: 6px 0;"><strong>Name:</strong> ${order.name || '—'}</p>
                    <p style="margin: 6px 0;"><strong>Contact:</strong> ${order.phone || '—'}</p>
                    <p style="margin: 6px 0;"><strong>Address:</strong> ${order.address || '—'}</p>
                    <p style="margin: 6px 0;"><strong>Order Type:</strong> ${order.orderType || '—'}</p>
                </div>
                <div style="overflow-x: auto; margin-bottom: 10px;">
                    <table style="width: 100%; border-collapse: collapse; margin-top: 12px;">
                        <thead>
                            <tr style="border-bottom: 2px solid #e0e0e0;">
                                <th style="text-align: left; padding: 12px 8px; width: 50%;">Item</th>
                                <th style="text-align: center; padding: 12px 8px; width: 20%;">Qty</th>
                                <th style="text-align: right; padding: 12px 8px; width: 30%;">Subtotal</th>
                            </tr>
                        </thead>
                        <tbody>${itemsHTML}</tbody>
                        <tfoot>
                            <tr style="border-top: 2px solid #e0e0e0;">
                                <td colspan="2" style="padding: 15px 8px;"><strong>GRAND TOTAL:</strong></td>
                                <td style="padding: 15px 8px; text-align: right; font-size: 1.2rem; color: #a2be31; font-weight: bold;">₱${order.total.toFixed(2)}</td>
                            </tr>
                        </tfoot>
                    </table>
                </div>
            </div>
        `;
    });
}

window.clearHistory = function() {
    if (confirm(' Clear all history? This cannot be undone!')) {
        localStorage.removeItem('receiptHistory');
        loadOrderHistory();
    }
};
