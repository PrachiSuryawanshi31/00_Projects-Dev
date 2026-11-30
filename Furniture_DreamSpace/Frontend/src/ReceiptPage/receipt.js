document.addEventListener('DOMContentLoaded', () => {
    const orderData = JSON.parse(localStorage.getItem('lastOrder'));

    if (!orderData) {
        alert("Order not found!");
        window.location.href = "../HomePage/index.html";
        return;
    }

    // Set Header Details
    document.getElementById('res-order-id').innerText = orderData.orderID || "N/A";
    document.getElementById('res-date').innerText = new Date().toLocaleDateString('en-IN', {
        day: '2-digit',
        month: 'long',
        year: 'numeric'
    });
    document.getElementById('res-name').innerText = orderData.customerName || "Customer";
    document.getElementById('res-address').innerText = orderData.address || "N/A";
    document.getElementById('res-total').innerText = orderData.totalAmount;

    const itemsTable = document.getElementById('res-items');
    itemsTable.innerHTML = ""; // Clear the table

    // add all products to the table
    if (orderData.items && orderData.items.length > 0) {
        orderData.items.forEach(item => {
            const quantity = (item.qty && item.qty !== "undefined") ? parseInt(item.qty) : 1;
            const priceStr = String(item.price).replace(/[₹,]/g, '');
            const priceNum = parseFloat(priceStr) || 0;
            const subtotal = priceNum * quantity;

            const row = `
                <tr>
                    <td>${item.name}</td>
                    <td>₹${priceNum.toLocaleString('en-IN')}</td>
                    <td>${quantity}</td>
                    <td><strong>₹${subtotal.toLocaleString('en-IN')}</strong></td>
                </tr>
            `;
            itemsTable.insertAdjacentHTML('beforeend', row);
        });
    }
});

async function savePDF() {
    const element = document.getElementById('receipt-content');
    const downloadBtn = document.querySelector('.btn-download');

    // Disable button
    downloadBtn.innerText = "Processing...";
    downloadBtn.style.opacity = "0.7";

    const opt = {
        margin:       [10, 10, 10, 10],
        filename:     'DreamSpace_Receipt.pdf',
        image:        { type: 'jpeg', quality: 0.98 },
        html2canvas:  { 
            scale: 2, 
            useCORS: true,
            scrollY: 0, 
            windowHeight: element.scrollHeight, // Measure full container height
        },
        jsPDF:        { unit: 'mm', format: 'a4', orientation: 'portrait' },
        pagebreak:    { mode: ['avoid-all', 'css', 'legacy'] }
    };

    try {
        await html2pdf().set(opt).from(element).save();
    } catch (error) {
        console.error("PDF Error:", error);
    } finally {
        downloadBtn.innerText = "Download Receipt (PDF)";
        downloadBtn.style.opacity = "1";
    }
}

function goToHome() {
    localStorage.removeItem('lastOrder');
    window.location.href = "../HomePage/index.html";
}