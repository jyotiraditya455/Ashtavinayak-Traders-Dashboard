// Show specific popup
function showPopup(popupId) {
    document.getElementById(popupId).style.display = "block";
}

// Close specific popup
function closePopup(popupId) {
    document.getElementById(popupId).style.display = "none";
}

// Save Product
function saveProduct() {
    const product = document.getElementById("new-product").value;
    fetch('http://localhost:5500/addProduct', {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ product })
    }).then(res => res.json()).then(data => {
        alert(data.message);
        closePopup('productPopup');
        loadProducts(); // reload product dropdown
    });
}

// Save Quantity
function saveQuantity() {
    const quantity = document.getElementById("new-quantity").value;
    fetch('http://localhost:5500/addQuantity', {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ quantity })
    }).then(res => res.json()).then(data => {
        alert(data.message);
        closePopup('quantityPopup');
        loadQuantities(); // reload quantity dropdown
    });
}

// Save Vehicle
function saveVehicle() {
    const vehicle = document.getElementById("new-vehicle").value;
    fetch('http://localhost:5500/addVehicle', {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ vehicle })
    }).then(res => res.json()).then(data => {
        alert(data.message);
        closePopup('vehiclePopup');
        loadVehicles(); // reload vehicle dropdown
    });
}


// Load Customers
function loadCustomers() {
    fetch('http://localhost:5500/getCustomer')
        .then(res => res.json())
        .then(customers => {
            const select = document.getElementById("customer-select");
            select.innerHTML = `<option value="">-- Select a Customer --</option>`;
            customers.forEach(c => {
                const option = document.createElement("option");
                option.value = c.id;
                option.textContent = c.name;
                option.dataset.mobile = c.mobile;
                option.dataset.address = c.city;
                select.appendChild(option);
            });
        });
}





function fetchCustomerDetails() {
    const select = document.getElementById("customer-select");
    const selected = select.options[select.selectedIndex];
    document.getElementById("customer-contact").value = selected.dataset.mobile || "";
    document.getElementById("customer-address").value = selected.dataset.address || "";
}



// Load Products
function loadProducts() {
    fetch('http://localhost:5500/getProducts')
        .then(res => res.json())
        .then(data => {
            const select = document.getElementById("product-name");
            select.innerHTML = `<option value="">-- Select a Product --</option>`;
            data.forEach(p => {
                const opt = document.createElement("option");
                opt.value = p.name;
                opt.textContent = p.name;
                select.appendChild(opt);
            });
        });
}

// Load Quantities
function loadQuantities() {
    fetch('http://localhost:5500/getQuantities')
        .then(res => res.json())
        .then(data => {
            const select = document.getElementById("quantity");
            select.innerHTML = `<option value="">-- Select a Quantity --</option>`;
            data.forEach(q => {
                const opt = document.createElement("option");
                opt.value = q.name;
                opt.textContent = q.name;
                select.appendChild(opt);
            });
        });
}

// Load Vehicles
function loadVehicles() {
    fetch('http://localhost:5500/getVehicles')
        .then(res => res.json())
        .then(data => {
            const select = document.getElementById("Vehicle");
            select.innerHTML = `<option value="">-- Select a Vehicle --</option>`;
            data.forEach(v => {
                const opt = document.createElement("option");
                opt.value = v.name;
                opt.textContent = v.name;
                select.appendChild(opt);
            });
        });
}
// window.onload = () => {
//     loadCustomers();
//     loadProducts();
//     loadQuantities();
//     loadVehicles();
// };



let salesList = [];

function addSaleToTable(event) {
    event.preventDefault();

    const customerSelect = document.getElementById("customer-select");
    const customerId = customerSelect.value;

    if (!customerId) {
        return alert("Please select a customer!");
    }

    const product = document.getElementById("product-name").value;
    const quantity = document.getElementById("quantity").value;
    const vehicle = document.getElementById("Vehicle").value;
    const price = parseFloat(document.getElementById("price").value);

    if (!product || !quantity || !vehicle || isNaN(price)) {
        return alert("Please fill all fields correctly.");
    }

    const newSale = {
        customer_id: parseInt(customerId), // only the ID
        product,
        quantity,
        vehicle,
        price
    };

    salesList.push(newSale);
    renderSalesTable();
    clearProductForm();
    renderCustomers();
}



function renderSalesTable() {
    
    const tableBody = document.getElementById("bill-summary-body");
    tableBody.innerHTML = "";

    salesList.forEach((sale, index) => {
        const row = `
            <tr>
                <td>${index + 1}</td>
                <td>${sale.product}</td>
                <td>${sale.quantity}</td>
                <td>${sale.vehicle}</td>
                <td>₹${sale.price}</td>
            </tr>
        `;
        tableBody.innerHTML += row;
    });

    // Optional: update grand total
    const grandTotal = salesList.reduce((acc, item) => acc + item.price, 0);
    document.getElementById("grand-total").textContent = `₹${grandTotal}`;
}


// function generateBill() {
//     if (salesList.length === 0) {
//         return alert("Add at least one sale before generating bill.");
//     }

//     fetch("http://localhost:5500/addSales", {
//         method: "POST",
//         headers: { "Content-Type": "application/json" },
//         body: JSON.stringify({ sales: salesList })
//     })
//     .then(res => res.json())
//     .then(data => {
//         if (data.success) {
//             alert("Sales inserted successfully!");
//             salesList = [];
//             renderSalesTable();
//             clearProductForm();
//             document.getElementById("bill_id").value = data.bill_id || ''; // if backend returns bill_id
//         } else {
//             alert("Error inserting sales.");
//         }
//     })
//     .catch(error => {
//         console.error("Error saving sales:", error);
//         alert("Something went wrong.");
//     });
// }

// function generateBill() {
//     if (salesList.length === 0) {
//         return alert("Add at least one sale before submitting.");
//     }

//     fetch("http://localhost:5500/addSales", {
//         method: "POST",
//         headers: { "Content-Type": "application/json" },
//         body: JSON.stringify({ sales: salesList })
//     })
//     .then(res => res.json())
//     .then(data => {
//         if (data.success) {
//             alert("Sales recorded successfully!");
//             salesList = [];
//             renderSalesTable();
//         } else {
//             alert("Failed to save sales.");
//         }
//     });
// }


function generateBill() {
    if (salesList.length === 0) return alert("Add at least one sale first.");

    const customerId = document.getElementById("customer-select").value;

    fetch("http://localhost:5500/generateBill", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
            customerId,
            sales: salesList
        })
    })
    .then(res => res.json())
    .then(data => {
        if (data.success) {
            alert("Bill generated!");
            salesList = [];
            renderSalesTable();
            document.getElementById("grand-total").textContent = "₹0";
            clearAll();
        } else {
            alert("Error generating bill.");
        }
    });
    
}






function clearProductForm() {
    document.getElementById("product-name").value = "";
    document.getElementById("quantity").value = "";
    document.getElementById("Vehicle").value = "";
    document.getElementById("price").value = "";
}


function clearAll() {
    // ✅ Clear all form inputs
    document.getElementById("customer-select").value = "";
    document.getElementById("customer-contact").value = "";
    document.getElementById("customer-address").value = "";

    document.getElementById("bill_id").value = "";

    // ✅ Reset grand total display
    document.getElementById("grand-total").innerText = "₹0";
}




//LOAD BILL DATA <button class="btn-blue" onclick="editBill(${bill.bill_id})">Edit Bill</button>
function loadBillsTable() {
    fetch('http://localhost:5500/getAllBills')
        .then(res => res.json())
        .then(data => {
            const tbody = document.getElementById('bills-table-body');
            tbody.innerHTML = ''; // Clear existing rows

            if (!data.success) {
                tbody.innerHTML = '<tr><td colspan="7">Failed to load bills.</td></tr>';
                return;
            }

            data.data.forEach(bill => {
                const tr = document.createElement('tr');
                tr.innerHTML = `
                    <td>${bill.bill_id}</td>
                    <td>${bill.customer_name}</td>
                    <td>${bill.products}</td>
                    <td>${bill.total_amount}</td>
                    <td>${bill.status || 'Unpaid'}</td>
                    <td class="sales-buttons-container">
                        <button class="btn-green" onclick="markBillAsPaid(${bill.bill_id})"><i class="fa-solid fa-square-check"></i></button>
                        <button class="btn-red" onclick="deleteBill(${bill.bill_id})"><i class="fa-solid fa-trash"></i></button>
                        <button class="btn-blue" onclick="downloadBillPDF(${bill.bill_id})">
                            <i class="fa-solid fa-file-arrow-down"></i>
                        </button>
                    </td>
                `;
                tbody.appendChild(tr);
            });
        })
        .catch(err => {
            console.error("Error loading bills:", err);
        });
}

//BILL PDF DOWNLOAD
function downloadBillPDF(billId) {
    window.open(`http://localhost:5500/generateBillPDF/${billId}`, '_blank');
}




// Mark Bill as Paid
function markBillAsPaid(billId) {
    if (confirm("Mark this bill as paid?")) {
        fetch(`http://localhost:5500/markBillAsPaid/${billId}`, {
            method: 'POST'
        })
        .then(res => res.json())
        .then(data => {
            if (data.success) {
                alert("Marked as paid successfully!");
                loadBillsTable(); // reload bills
                fetchCustomers();
                renderCustomers();
            } else {
                alert("Failed to mark as paid.");
            }
        });
    }
}







function deleteBill(billId) {
    if (confirm("Are you sure you want to delete this bill?")) {
        fetch(`http://localhost:5500/deleteBill/${billId}`, {
            method: 'DELETE'
        })
        .then(res => res.json())
        .then(data => {
            if (data.success) {
                alert("Bill deleted successfully!");
                loadBills(); // reload bills
            } else {
                alert("Failed to delete bill.");
            }
        });
    }
}





