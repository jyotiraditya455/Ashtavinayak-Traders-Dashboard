
        // // Sample Customer Data
        // let customers = [
            
        // ];

        // let currentPage = 1;
        // const rowsPerPage = 10;

        // // Render Customers
        // function renderCustomers() {
        //     const tableBody = document.getElementById('customer-table-body');
        //     tableBody.innerHTML = '';

        //     const startIndex = (currentPage - 1) * rowsPerPage;
        //     const endIndex = startIndex + rowsPerPage;
        //     const paginatedCustomers = customers.slice(startIndex, endIndex);

        //     paginatedCustomers.forEach((cust, index) => {
        //         const row = `
        //             <tr>
        //                 <td>${startIndex + index + 1}</td>
        //                 <td>${cust.name}</td>
        //                 <td>${cust.city}</td>
        //                 <td>${cust.mobile}</td>
        //                 <td>${cust.dues}</td>
        //                 <td>
        //                     <button class="btn-red">₹</button>
        //                     <button class="btn-green">✎</button>
        //                     <button class="btn-red">🗑</button>
        //                     <button class="btn-statement">Statement</button>
        //                 </td>
        //             </tr>
        //         `;
        //         tableBody.innerHTML += row;
        //     });

        //     // Handle pagination button states
        //     document.getElementById('prevBtn').disabled = currentPage === 1;
        //     document.getElementById('nextBtn').disabled = endIndex >= customers.length;
        //     document.getElementById('page-number').innerText = `Page ${currentPage}`;
        // }

        // // Pagination Controls
        // function nextPage() {
        //     currentPage++;
        //     renderCustomers();
        // }

        // function prevPage() {
        //     currentPage--;
        //     renderCustomers();
        // }

        // // Pop-up Form Controls
        // function openCustomerForm() {
        //     document.getElementById("customerForm").style.display = "block";
        // }

        // function closeCustomerForm() {
        //     document.getElementById("customerForm").style.display = "none";
        // }

        // // Add New Customer
        // function addCustomer() {
        //     const name = document.getElementById("custName").value;
        //     const city = document.getElementById("custCity").value;
        //     const mobile = document.getElementById("custMobile").value;
        //     const dues = document.getElementById("custDues").value;

        //     customers.push({ name, city, mobile, dues });
        //     closeCustomerForm();
        //     renderCustomers();
        // }

        // // Initial render
        // renderCustomers();




// // Sample Customer Data (Fetched from the Database)
// let customers = [];

// // Pagination
// let currentPage = 1;
// const rowsPerPage = 10;

// // Open and Close Customer Form
// function openCustomerForm() {
//     document.getElementById("customerForm").style.display = "block";
// }

// function closeCustomerForm() {
//     document.getElementById("customerForm").style.display = "none";
//     clearCustomerForm();
// }

// // Clear Form Fields
// function clearCustomerForm() {
//     document.getElementById("custName").value = "";
//     document.getElementById("custCity").value = "";
//     document.getElementById("custMobile").value = "";
//     document.getElementById("custDues").value = "";
// }

// // Fetch Customers from Database
// function fetchCustomers() {
//     fetch("http://localhost:5000/getCustomers")
//         .then(response => response.json())
//         .then(data => {
//             customers = data;
//             renderCustomers();
//         })
//         .catch(error => console.error("Error fetching customers:", error));
// }

// // Render Customers in Table
// function renderCustomers() {
//     const tableBody = document.getElementById('customer-table-body');
//     tableBody.innerHTML = "";

//     const startIndex = (currentPage - 1) * rowsPerPage;
//     const endIndex = startIndex + rowsPerPage;
//     const paginatedCustomers = customers.slice(startIndex, endIndex);

//     paginatedCustomers.forEach((cust, index) => {
//         const row = `
//             <tr>
//                 <td>${startIndex + index + 1}</td>
//                 <td>${cust.name}</td>
//                 <td>${cust.city}</td>
//                 <td>${cust.mobile}</td>
//                 <td>${cust.dues}</td>
//                 <td>
//                     <button class="btn-red">₹</button>
//                     <button class="btn-green">✎</button>
//                     <button class="btn-red">🗑</button>
//                     <button class="btn-statement">Statement</button>
//                 </td>
//             </tr>
//         `;
//         tableBody.innerHTML += row;
//     });

//     // Handle pagination buttons
//     document.getElementById('prevBtn').disabled = currentPage === 1;
//     document.getElementById('nextBtn').disabled = endIndex >= customers.length;
//     document.getElementById('page-number').innerText = `Page ${currentPage}`;
// }

// // Pagination Controls
// function nextPage() {
//     if ((currentPage * rowsPerPage) < customers.length) {
//         currentPage++;
//         renderCustomers();
//     }
// }

// function prevPage() {
//     if (currentPage > 1) {
//         currentPage--;
//         renderCustomers();
//     }
// }

// // Add New Customer to Database
// function addCustomer() {
//     const name = document.getElementById("custName").value.trim();
//     const city = document.getElementById("custCity").value.trim();
//     const mobile = document.getElementById("custMobile").value.trim();
//     const dues = document.getElementById("custDues").value.trim();

//     if (!name || !city || !mobile || !dues) {
//         alert("Please fill all fields!");
//         return;
//     }

//     fetch("http://localhost:5000/addCustomer", {
//         method: "POST",
//         headers: {
//             "Content-Type": "application/json"
//         },
//         body: JSON.stringify({ name, city, mobile, dues })
//     })
//     .then(response => response.json())
//     .then(data => {
//         if (data.success) {
//             alert("Customer added successfully!");
//             closeCustomerForm();
//             fetchCustomers();  // Refresh customer table
//         } else {
//             alert("Error adding customer: " + data.message);
//         }
//     })
//     .catch(error => {
//         console.error("Error:", error);
//         alert("Failed to add customer.");
//     });
// }

// // Initial Fetch and Render
// fetchCustomers();
// renderCustomers();



// Sample Customer Data (Fetched from the Database)
let customers = [];

// Pagination
let currentPage = 1;
const rowsPerPage = 10;

// Open and Close Customer Form
function openCustomerForm() {
    document.getElementById("customerForm").style.display = "block";
}

function closeCustomerForm() {
    document.getElementById("customerForm").style.display = "none";
    clearCustomerForm();
}

// Clear Form Fields
function clearCustomerForm() {
    document.getElementById("custName").value = "";
    document.getElementById("custCity").value = "";
    document.getElementById("custMobile").value = "";
    document.getElementById("custDues").value = "";
}

// Fetch Customers from Database
function fetchCustomers() {
    fetch("http://localhost:5500/getCustomers")
        .then(response => response.json())
        .then(data => {
            customers = data;
            renderCustomers();
        })
        .catch(error => console.error("Error fetching customers:", error));
}

// Render Customers in Table
function renderCustomers() {
    const tableBody = document.getElementById('customer-table-body');
    tableBody.innerHTML = "";

    const startIndex = (currentPage - 1) * rowsPerPage;
    const endIndex = startIndex + rowsPerPage;
    const paginatedCustomers = customers.slice(startIndex, endIndex);

    paginatedCustomers.forEach((cust, index) => {
        // const row = `
        //     <tr>
        //         <td>${startIndex + index + 1}</td>
        //         <td>${cust.name}</td>
        //         <td>${cust.city}</td>
        //         <td>${cust.mobile}</td>
        //         <td>${cust.dues}</td>
        //         <td>
        //             <button class="btn-red" onclick="">₹</button>
        //             <button class="btn-green">✎</button>
        //             <button class="btn-red">🗑</button>
        //             <button class="btn-statement">Statement</button>
        //         </td>
        //     </tr>
        // `;
        // tableBody.innerHTML += row;
        // const row = `
        //     <tr>
        //         <td>${startIndex + index + 1}</td>
        //         <td>${cust.name}</td>
        //         <td>${cust.city}</td>
        //         <td>${cust.mobile}</td>
        //         <td>${cust.dues}</td>
        //         <td>
        //             <button class="btn-red" onclick="editDues(${cust.id}, ${cust.dues})">₹</button>
        //             <button class="btn-green" onclick="openEditCustomerForm(${cust.id})">✎</button>
        //             <button class="btn-red">🗑</button>
        //             <button class="btn-statement">Statement</button>
        //         </td>
        //     </tr>
        // `;
        // tableBody.innerHTML += row;
        const row = `
            <tr>
                <td>${startIndex + index + 1}</td>
                <td>${cust.name}</td>
                <td>${cust.city}</td>
                <td>${cust.mobile}</td>
                <td>${cust.dues}</td>
                <td>
                    <button class="btn-blue" onclick="editDues(${cust.id}, ${cust.dues})">₹</button>
                    <button class="btn-green" onclick="openEditCustomerForm(${cust.id})">✎</button>
                    <button class="btn-red" onclick="deleteCustomer(${cust.id})">🗑</button>

                </td>
            </tr>
        `;
        tableBody.innerHTML += row;


    });

    // Handle pagination buttons
    document.getElementById('prevBtn').disabled = currentPage === 1;
    document.getElementById('nextBtn').disabled = endIndex >= customers.length;
    document.getElementById('page-number').innerText = `Page ${currentPage}`;
}

// Pagination Controls
function nextPage() {
    if ((currentPage * rowsPerPage) < customers.length) {
        currentPage++;
        renderCustomers();
    }
}

function prevPage() {
    if (currentPage > 1) {
        currentPage--;
        renderCustomers();
    }
}

// Add New Customer to Database
function addCustomer() {
    const name = document.getElementById("custName").value.trim();
    const city = document.getElementById("custCity").value.trim();
    const mobile = document.getElementById("custMobile").value.trim();
    const dues = document.getElementById("custDues").value.trim();

    if (!name || !city || !mobile || !dues) {
        alert("Please fill all fields!");
        return;
    }

    fetch("http://localhost:5500/addCustomer", {
        method: "POST",   
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({ name, city, mobile, dues })
    })
    .then(response => response.json())
    .then(data => {
        if (data.success) {
            alert("Customer added successfully!");
            closeCustomerForm();
            fetchCustomers(); // Refresh customer table
            updateCustomerCount(); // Update customer count
        } 
        else {
            alert("Error adding customer: " + data.message);
        }
    })
    // .catch(error => {
    //     console.error("Error:", error);
    //     alert("Failed to add customer.");
    // });
}

// Initial Fetch and Render
fetchCustomers();
renderCustomers();



// EDIT DUES FUNCTION

function editDues(customerId, currentDues) {
    const newDues = prompt("Enter new dues amount:", currentDues);
    
    if (newDues === null || newDues.trim() === "" || isNaN(newDues) || newDues < 0) {
        alert("Invalid amount entered!");
        return;
    }

    fetch("http://localhost:5500/updateDues", {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
        },
        body: JSON.stringify({ id: customerId, dues: newDues }),
    })
    .then(response => response.json())
    .then(data => {
        if (data.success) {
            document.getElementById(`dues-${customerId}`).innerText = newDues; // Update UI
            
        } else {
            alert("Failed to update dues. Try again.");
        }
    })
    .catch(error => console.error("Error updating dues:", error));
    fetchCustomers();
    renderCustomers(); // Refresh the table
}



// EDIT CUSTOMER FUNCTION
function openEditCustomerForm(customerId) {
    // Find the customer data from the list
    const customer = customers.find(cust => cust.id === customerId);
    
    if (!customer) return alert("Customer not found!");

    // Fill the form with existing customer data
    document.getElementById("editCustId").value = customer.id;
    document.getElementById("editCustName").value = customer.name;
    document.getElementById("editCustCity").value = customer.city;
    document.getElementById("editCustMobile").value = customer.mobile;
    document.getElementById("editCustDues").value = customer.dues;

    // Show the edit form
    document.getElementById("editCustomerForm").style.display = "block";
}

// Close the edit form
function closeEditCustomerForm() {
    document.getElementById("editCustomerForm").style.display = "none";
}



function updateCustomer() {
    const id = document.getElementById("editCustId").value;
    const name = document.getElementById("editCustName").value;
    const city = document.getElementById("editCustCity").value;
    const mobile = document.getElementById("editCustMobile").value;
    const dues = document.getElementById("editCustDues").value;

    if (!name || !city || !mobile || isNaN(dues)) {
        alert("Please enter valid details!");
        return;
    }

    // Send the updated data to the backend
    fetch("http://localhost:5500/updateCustomer", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id, name, city, mobile, dues }),
    })
    .then(response => response.json())
    .then(data => {
        if (data.success) {
            // Update the UI
            const customer = customers.find(cust => cust.id == id);
            if (customer) {
                customer.name = name;
                customer.city = city;
                customer.mobile = mobile;
                customer.dues = dues;
            }

            closeEditCustomerForm();
            updateCustomerCount();
            renderCustomers(); // Refresh the table
        } else {
            alert("Failed to update customer.");
        }
    })
    .catch(error => console.error("Error updating customer:", error));
}



// Delete Customer Function
function deleteCustomer(customerId) {
    if (!confirm("Are you sure you want to delete this customer?")) return;

    fetch(`http://localhost:5500/deleteCustomer/${customerId}`, {
        method: "DELETE",
    })
    .then(response => response.json())
    .then(data => {
        if (data.success) {
            // Remove from the local customers array
            customers = customers.filter(cust => cust.id !== customerId);
            renderCustomers(); // Refresh the table
            updateCustomerCount(); // Update customer count
        } else {
            alert("Failed to delete customer.");
        }
    })
    .catch(error => console.error("Error deleting customer:", error));
}


// SEARCH CUSTOMER FUNCTION
function renderFilteredCustomers(filteredCustomers) {
    const tableBody = document.getElementById("customer-table-body");
    tableBody.innerHTML = ""; // Clear the table

    filteredCustomers.forEach((cust, index) => {
        const row = `
            <tr>
                <td>${index + 1}</td>
                <td>${cust.name}</td>
                <td>${cust.city}</td>
                <td>${cust.mobile}</td>
                <td>${cust.dues}</td>
                <td>
                    <button class="btn-blue" onclick="editDues(${cust.id}, ${cust.dues})">₹</button>
                    <button class="btn-green" onclick="openEditCustomerForm(${cust.id})">✎</button>
                    <button class="btn-red" onclick="deleteCustomer(${cust.id})">🗑</button>
                    
                </td>
            </tr>
        `;
        tableBody.innerHTML += row;
    });
}

function searchCustomer() {
    let searchQuery = document.getElementById("search").value.toLowerCase();
    
    // Filter customers based on search input
    let filteredCustomers = customers.filter(cust =>
        cust.name.toLowerCase().includes(searchQuery)
    );

    renderFilteredCustomers(filteredCustomers);
}


// COUNT FUNCTIONs
// Count updater when the window loads
window.onload = function () {
    updateCustomerCount();
    updateLaborCount();
    loadCustomers();
    loadProducts();
    loadQuantities();
    loadVehicles();
    renderCustomers();
};

// CUSTOMER COUNT FUNCTION
function updateCustomerCount() {
    fetch("http://localhost:5500/getCustomers")
        .then(response => response.json())
        .then(data => {
            document.getElementById("customer-count").innerText = data.length;
        })
        .catch(error => console.error("Error fetching customer count:", error));
}



