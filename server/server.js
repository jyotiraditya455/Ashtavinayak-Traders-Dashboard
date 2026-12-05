const express = require("express");
const mysql = require("mysql2");
const cors = require("cors");
const bodyParser = require("body-parser");
const router = express.Router();

const app = express();
app.use(cors());
app.use(bodyParser.json());


// MySQL Database Connection
const db = mysql.createConnection({
    host: "localhost",
    user: "root", // Replace with your MySQL username
    password: "harshu@455", // Replace with your MySQL password
    database: "ashtavinayak_traders", // Replace with your database name
});

db.connect((err) => {
    if (err) {
        console.error("Database connection failed:", err);
    } else {
        console.log("Connected to MySQL Database");
    }
});

// Login API
app.post("/login", (req, res) => {
    const { username, password } = req.body;

    const sql = "SELECT * FROM admins WHERE username = ? AND password = ?";
    db.query(sql, [username, password], (err, result) => {
        if (err) {
            return res.status(500).json({ error: "Internal Server Error" });
        }
        if (result.length > 0) {
            res.json({ success: true, message: "Login successful" });
        } else {
            res.status(401).json({ success: false, message: "Invalid credentials" });
        }
    });
});

// const bcrypt = require("bcrypt");



// ✅ Route to insert admin data into the database
app.post("/register", (req, res) => {
    const { fullname, email, username, password, mobile_number } = req.body;
  
    if (!fullname || !email || !username || !password || !mobile_number) {
      return res.status(400).send("All fields are required!");
    }
  
    const sql = `
      INSERT INTO admins (fullname, email, username, password, mobile_number) 
      VALUES (?, ?, ?, ?, ?)
    `;
  
    db.query(sql, [fullname, email, username, password, mobile_number], (err, result) => {
      if (err) {
        console.error("Error inserting admin:", err);
        return res.status(500).send("Failed to register admin, Try different username.");
      }
      console.log("Admin registered:", result);
      res.status(201).send("Admin registered successfully!");

    //   For redirecting to login page.
    //   window.history.back();
    });
  });




// Route to Add Customer
app.post("/addCustomer", (req, res) => {
    const { name, city, mobile, dues } = req.body;

    if (!name || !city || !mobile || !dues) {
        return res.status(400).json({ success: false, message: "All fields are required" });
    }

    const sql = "INSERT INTO customers (name, city, mobile, dues) VALUES (?, ?, ?, ?)";
    db.query(sql, [name, city, mobile, dues], (err, result) => {
        if (err) {
            console.error("Error inserting customer:", err);
            return res.status(500).json({ success: false, message: "Database error" });
        }
        res.json({ success: true, message: "Customer added successfully!" });
    });
});

// Route to Fetch Customers
app.get("/getCustomers", (req, res) => {
    const sql = "SELECT * FROM customers ORDER BY id DESC";
    db.query(sql, (err, results) => {
        if (err) {
            console.error("Error fetching customers:", err);
            return res.status(500).json({ success: false, message: "Database error" });
        }
        res.json(results);
    });
});


app.post("/updateDues", (req, res) => {
    const { id, dues } = req.body;
    
    const sql = "UPDATE customers SET dues = ? WHERE id = ?";
    db.query(sql, [dues, id], (err, result) => {
        if (err) {
            console.error("Error updating dues:", err);
            return res.status(500).json({ success: false, message: "Database error" });
        }
        res.json({ success: true, message: "Dues updated successfully" });
    });
});


// FOR UPDATE CUSTOMER DETAILS
app.post("/updateCustomer", (req, res) => {
    const { id, name, city, mobile, dues } = req.body;

    const sql = "UPDATE customers SET name = ?, city = ?, mobile = ?, dues = ? WHERE id = ?";
    db.query(sql, [name, city, mobile, dues, id], (err, result) => {
        if (err) {
            console.error("Error updating customer:", err);
            return res.status(500).json({ success: false, message: "Database error" });
        }
        res.json({ success: true, message: "Customer updated successfully" });
    });
});


// Route to Delete Customer
app.delete("/deleteCustomer/:id", (req, res) => {
    const customerId = req.params.id;

    const sql = "DELETE FROM customers WHERE id = ?";
    db.query(sql, [customerId], (err, result) => {
        if (err) {
            console.error("Error deleting customer:", err);
            return res.status(500).json({ success: false, message: "Database error" });
        }
        res.json({ success: true, message: "Customer deleted successfully" });
    });
});



// Route to Add Labor
app.post("/addLabor", (req, res) => {
    const { name, city, mobile, salary } = req.body;

    if (!name || !city || !mobile || !salary) {
        return res.status(400).json({ success: false, message: "All fields are required" });
    }

    const sql = "INSERT INTO labor (name, city, mobile, salary) VALUES (?, ?, ?, ?)";
    db.query(sql, [name, city, mobile, salary], (err, result) => {
        if (err) {
            console.error("Error inserting labor:", err);
            return res.status(500).json({ success: false, message: "Database error" });
        }
        res.json({ success: true, message: "Labor added successfully!" });
    });
});

// Route to Fetch All Labor
app.get("/getLabors", (req, res) => {
    const sql = "SELECT * FROM labor ORDER BY id DESC";
    db.query(sql, (err, results) => {
        if (err) {
            console.error("Error fetching labors:", err);
            return res.status(500).json({ success: false, message: "Database error" });
        }
        res.json(results);
    });
});

// Route to Update Labor
app.post("/updateLabor", (req, res) => {
    const { id, name, city, mobile, salary } = req.body;

    const sql = "UPDATE labor SET name = ?, city = ?, mobile = ?, salary = ? WHERE id = ?";
    db.query(sql, [name, city, mobile, salary, id], (err, result) => {
        if (err) {
            console.error("Error updating labor:", err);
            return res.status(500).json({ success: false, message: "Database error" });
        }
        res.json({ success: true, message: "Labor updated successfully" });
    });
});

// Route to Delete Labor
app.delete("/deleteLabor/:id", (req, res) => {
    const laborId = req.params.id;

    const sql = "DELETE FROM labor WHERE id = ?";
    db.query(sql, [laborId], (err, result) => {
        if (err) {
            console.error("Error deleting labor:", err);
            return res.status(500).json({ success: false, message: "Database error" });
        }
        res.json({ success: true, message: "Labor deleted successfully" });
    });
});


//SALARY RECEIPT API
app.post("/addSalaryReceipt", (req, res) => {
    const { labor_id, name, mobile, salary, fromDate, toDate } = req.body;
    const currentDate = new Date();

    const sql = `
        INSERT INTO salary_receipts 
        (labor_id, labor_name, mobile, salary_amount, from_date, to_date, created_at) 
        VALUES (?, ?, ?, ?, ?, ?, ?)
    `;

    db.query(sql, [labor_id, name, mobile, salary, fromDate, toDate, currentDate], (err, result) => {
        if (err) {
            console.error("Error inserting salary receipt:", err);
            return res.status(500).json({ success: false, message: "Database error" });
        }
        res.json({ success: true, message: "Salary receipt recorded." });
    });
});


//SALES API
// Add Product
app.post('/addProduct', (req, res) => {
    const { product } = req.body;
    db.query("INSERT INTO products (name) VALUES (?)", [product], (err) => {
        if (err) return res.json({ success: false, message: "DB error" });
        res.json({ success: true, message: "Product added!" });
    });
});

// Add Quantity
app.post('/addQuantity', (req, res) => {
    const { quantity } = req.body;
    db.query("INSERT INTO quantities (name) VALUES (?)", [quantity], (err) => {
        if (err) return res.json({ success: false, message: "DB error" });
        res.json({ success: true, message: "Quantity added!" });
    });
});

// Add Vehicle
app.post('/addVehicle', (req, res) => {
    const { vehicle } = req.body;
    db.query("INSERT INTO vehicles (name) VALUES (?)", [vehicle], (err) => {
        if (err) return res.json({ success: false, message: "DB error" });
        res.json({ success: true, message: "Vehicle added!" });
    });
});

// GET customers
app.get('/getCustomer', (req, res) => {
    db.query("SELECT * FROM customers", (err, rows) => {
        if (err) return res.status(500).json({ error: err });
        res.json(rows);
    });
});



// GET products
app.get('/getProducts', (req, res) => {
    db.query("SELECT * FROM products", (err, rows) => {
        if (err) return res.status(500).json({ error: err });
        res.json(rows);
    });
});

// GET quantities
app.get('/getQuantities', (req, res) => {
    db.query("SELECT * FROM quantities", (err, rows) => {
        if (err) return res.status(500).json({ error: err });
        res.json(rows);
    });
});

// GET vehicles
app.get('/getVehicles', (req, res) => {
    db.query("SELECT * FROM vehicles", (err, rows) => {
        if (err) return res.status(500).json({ error: err });
        res.json(rows);
    });
});



//SALES API
// app.post('/addSales', (req, res) => {
//     const sales = req.body.sales;

//     const sql = `INSERT INTO sales (customer_id, product, quantity, price, vehicle) VALUES ?`;
//     const values = sales.map(s => [s.customer_id, s.product, s.quantity, s.price, s.vehicle]);

//     db.query(sql, [values], (err, result) => {
//         if (err) {
//             console.error(err);
//             return res.json({ success: false });
//         }
//         res.json({ success: true, bill_id: result.insertId });
//     });
// });

// app.post('/addSales', (req, res) => {
//     const sales = req.body.sales;

//     const sql = `INSERT INTO sales (customer_id, product, quantity, price, vehicle) VALUES ?`;
//     const values = sales.map(s => [s.customer_id, s.product, s.quantity, s.price, s.vehicle]);

//     db.query(sql, [values], (err, result) => {
//         if (err) {
//             console.error(err);
//             return res.json({ success: false });
//         }
//         res.json({ success: true, bill_id: result.insertId });
//     });
// });

app.post('/addSales', (req, res) => {
    const sales = req.body.sales;

    const values = sales.map(s => [
        s.customer_id, // ✅ ID from DB
        s.product,
        s.quantity,
        s.price,
        s.vehicle
    ]);

    const sql = "INSERT INTO sales (customer_id, product, quantity, price, vehicle) VALUES ?";
    db.query(sql, [values], (err, result) => {
        if (err) {
            console.error("Insert Error:", err);
            return res.json({ success: false });
        }
        res.json({ success: true });
    });
});



// app.post('/generateBill', async (req, res) => {
//     const { customerId, sales } = req.body;

//     const connection = await db.getConnection();

//     try {
//         await connection.beginTransaction();

//         // Insert a new bill
//         const [billResult] = await connection.query(
//             "INSERT INTO bills (customer_id, bill_date) VALUES (?, NOW())",
//             [customerId]
//         );
//         const billId = billResult.insertId;

//         // Insert all sales with bill ID
//         for (const sale of sales) {
//             await connection.query(
//                 `INSERT INTO sales (customer_id, product, quantity, price, vehicle, bill_id)
//                  VALUES (?, ?, ?, ?, ?, ?)`,
//                 [customerId, sale.product, sale.quantity, sale.price, sale.vehicle, billId]
//             );
//         }

//         // Calculate total bill amount
//         const totalAmount = sales.reduce((acc, s) => acc + parseFloat(s.price), 0);

//         // Update customer's dues
//         await connection.query(
//             "UPDATE customers SET dues = dues + ? WHERE id = ?",
//             [totalAmount, customerId]
//         );

//         await connection.commit();
//         res.json({ success: true, billId });
//     } catch (err) {
//         await connection.rollback();
//         console.error("Error generating bill:", err);
//         res.status(500).json({ success: false, error: err.message });
//     } finally {
//         connection.release();
//     }
// });



















// Start Server

// Without transaction safety (not recommended for critical operations)
// app.post('/generateBill', (req, res) => {
//     const { customerId, sales } = req.body;

//     db.query("INSERT INTO bills (customer_id, bill_date) VALUES (?, NOW())", [customerId], (err, result) => {
//         if (err) return res.status(500).json({ success: false, message: err.message });

//         const billId = result.insertId;

//         const values = sales.map(sale => [customerId, sale.product, sale.quantity, sale.price, sale.vehicle, billId]);

//         db.query(
//             "INSERT INTO sales (customer_id, product, quantity, price, vehicle, bill_id) VALUES ?",
//             [values],
//             (err2) => {
//                 if (err2) return res.status(500).json({ success: false, message: err2.message });

//                 const total = sales.reduce((sum, s) => sum + parseFloat(s.price), 0);

//                 db.query(
//                     "UPDATE customers SET dues = dues + ? WHERE id = ?",
//                     [total, customerId],
//                     (err3) => {
//                         if (err3) return res.status(500).json({ success: false, message: err3.message });

//                         res.json({ success: true, billId });
//                     }
//                 );
//             }
//         );
//     });
// });
app.post('/generateBill', (req, res) => {
    const { customerId, sales } = req.body;

    const total = sales.reduce((sum, s) => sum + parseFloat(s.price), 0);

    db.query(
        "INSERT INTO bills (customer_id, bill_date, total_amount) VALUES (?, NOW(), ?)",
        [customerId, total],
        (err, result) => {
            if (err) return res.status(500).json({ success: false, message: err.message });

            const billId = result.insertId;

            const values = sales.map(sale => [
                customerId,
                sale.product,
                sale.quantity,
                sale.price,
                sale.vehicle,
                billId
            ]);

            db.query(
                "INSERT INTO sales (customer_id, product, quantity, price, vehicle, bill_id) VALUES ?",
                [values],
                (err2) => {
                    if (err2) return res.status(500).json({ success: false, message: err2.message });

                    db.query(
                        "UPDATE customers SET dues = dues + ? WHERE id = ?",
                        [total, customerId],
                        (err3) => {
                            if (err3) return res.status(500).json({ success: false, message: err3.message });

                            res.json({ success: true, billId });
                        }
                    );
                }
            );
        }
    );
});


//BILL API
app.get('/getAllBills', (req, res) => {
    const sql = `
        SELECT 
            b.id AS bill_id,
            c.name AS customer_name,
            b.bill_date,
            b.total_amount,
            GROUP_CONCAT(CONCAT(s.product, ' (', s.quantity, ' x ', s.price, ')') SEPARATOR ', ') AS products
        FROM bills b
        JOIN customers c ON b.customer_id = c.id
        JOIN sales s ON s.bill_id = b.id
        WHERE b.status != 'Paid' OR b.status IS NULL
        GROUP BY b.id, c.name, b.bill_date, b.total_amount
        ORDER BY b.id ASC
    `;

    db.query(sql, (err, rows) => {
        if (err) {
            console.error('Error fetching bills:', err.message);
            return res.status(500).json({ success: false, message: 'Internal server error' });
        }
        res.json({ success: true, data: rows });
    });
});
// app.get('/getAllBills', (req, res) => {
//     const sql = `
//         SELECT 
//             b.id AS bill_id,
//             c.name AS customer_name,
//             GROUP_CONCAT(s.product SEPARATOR ', ') AS products,
//             GROUP_CONCAT(s.quantity SEPARATOR ', ') AS quantities,
//             SUM(s.price) AS total_amount,
//             b.status
//         FROM bills b
//         JOIN customers c ON b.customer_id = c.id
//         JOIN sales s ON s.bill_id = b.id
//         WHERE b.status != 'Paid' OR b.status IS NULL
//         GROUP BY b.id
//         ORDER BY b.id DESC
//     `;

//     db.query(sql, (err, result) => {
//         if (err) return res.status(500).json({ success: false, message: err.message });
//         res.json({ success: true, bills: result });
//     });
// });



// app.post('/markBillAsPaid/:billId', (req, res) => {
//     const billId = req.params.billId;

//     // First, get the customer ID and total amount of the bill
//     const getBillSql = "SELECT customer_id, total_amount FROM bills WHERE id = ?";
//     db.query(getBillSql, [billId], (err, results) => {
//         if (err || results.length === 0) return res.status(500).json({ success: false, message: "Bill not found." });

//         const { customer_id, total_amount } = results[0];

//         // Update bill status and reduce dues
//         const updateSql = `
//             UPDATE bills b
//             JOIN customers c ON b.customer_id = c.id
//             SET b.status = 'Paid',
//                 c.dues = c.dues - ?
//             WHERE b.id = ?
//         `;

//         db.query(updateSql, [total_amount, billId], (err2) => {
//             if (err2) return res.status(500).json({ success: false, message: err2.message });
//             res.json({ success: true });
//         });
//     });
// });
app.post('/markBillAsPaid/:billId', (req, res) => {
    const billId = req.params.billId;

    // First, get the customer ID and total amount of the bill
    const getBillSql = "SELECT customer_id, total_amount FROM bills WHERE id = ?";
    db.query(getBillSql, [billId], (err, results) => {
        if (err || results.length === 0) {
            return res.status(500).json({ success: false, message: "Bill not found." });
        }

        const { customer_id, total_amount } = results[0];

        // Update bill status, dues, and paid_date
        const updateSql = `
            UPDATE bills b
            JOIN customers c ON b.customer_id = c.id
            SET b.status = 'Paid',
                b.paid_date = CURDATE(),
                c.dues = c.dues - ?
            WHERE b.id = ?
        `;

        db.query(updateSql, [total_amount, billId], (err2) => {
            if (err2) return res.status(500).json({ success: false, message: err2.message });
            res.json({ success: true });
        });
    });
});





app.delete('/deleteBill/:billId', (req, res) => {
    const billId = req.params.billId;

    const sql = "DELETE FROM bills WHERE id = ?";
    db.query(sql, [billId], (err) => {
        if (err) return res.status(500).json({ success: false, message: err.message });
        res.json({ success: true });
    });
});




// Generate PDF Bill
const PDFDocument = require('pdfkit');
const fs = require('fs');
const path = require('path');
const { pipeline } = require('stream');



app.get('/generateBillPDF/:billId', (req, res) => {
    const billId = req.params.billId;

    const billQuery = `
        SELECT b.id as bill_id, b.bill_date, c.name as customer_name, c.city, c.mobile, c.dues 
        FROM bills b 
        JOIN customers c ON b.customer_id = c.id 
        WHERE b.id = ?
    `;

    const salesQuery = `SELECT * FROM sales WHERE bill_id = ?`;

    db.query(billQuery, [billId], (err, billResults) => {
        if (err || billResults.length === 0) return res.status(500).send("Bill not found");

        const bill = billResults[0];

        db.query(salesQuery, [billId], (err2, sales) => {
            if (err2) return res.status(500).send("Sales fetch error");

            const doc = new PDFDocument({ margin: 40 });
            const filename = `Bill_${bill.bill_id}.pdf`;
            doc.rect(0, 0, doc.page.width, doc.page.height)
            .fill('#faf75f'); // Light yellow
            doc.fillColor('black'); // Reset fill color for text

            res.setHeader('Content-disposition', 'attachment; filename="' + filename + '"');
            res.setHeader('Content-type', 'application/pdf');
            doc.pipe(res);

            // Header
            doc.font("Helvetica-Bold");
            doc.fontSize(22).text('Ashtavinayak Traders', { align: 'center' });
            doc.font("Helvetica");
            doc.fontSize(14).text('Vadanage - Nigave Road, Kolhapur - 416229\n+91 7721004455', { align: 'center' });
            doc.moveDown();
            doc.fontSize(13);
            doc.text(`Bill No: ${bill.bill_id}`);
            doc.moveDown(0.2);
            doc.text(`Date: ${new Date(bill.bill_date).toLocaleDateString()}`);
            doc.moveDown(0.2);
            doc.text(`Customer: ${bill.customer_name}`);
            doc.moveDown(0.2);
            doc.text(`Mobile: ${bill.mobile} | Address: ${bill.city}`);
            doc.moveDown();
            // Table Header

            const startY = doc.y;
            const colX = [40, 90, 190, 300, 380, 480];

            doc.font("Helvetica-Bold");
            doc.fontSize(15);
            doc.text('SN.', colX[0], startY);
            doc.text('Vehicle', colX[1], startY);
            doc.text('Product', colX[2], startY);
            doc.text('Qty', colX[3], startY);
            doc.text('Rate', colX[4], startY);
            doc.text('Amount', colX[5], startY);

            doc.moveDown(0.5);
            doc.font("Helvetica");
            doc.fontSize(14);
            let total = 0;
            let rowY = doc.y;

            sales.forEach((sale, index) => {
                const amount = parseFloat(sale.price);
                total += amount;

                doc.text(`${index + 1}`, colX[0], rowY);
                doc.text(sale.vehicle, colX[1], rowY);
                doc.text(sale.product, colX[2], rowY);
                doc.text(sale.quantity, colX[3], rowY);
                doc.text(`${amount.toFixed(2)}`, colX[4], rowY);
                doc.text(`${amount.toFixed(2)}`, colX[5], rowY);

                rowY += 20; // Move to next row
            });

            doc.moveDown(1);

            doc.fontSize(15).font("Helvetica-Bold").text(`${total.toFixed(2)}`);
            
            

            doc.end();
        });
    });
});




//Report API
// app.get('/getCustomerSalesReport', (req, res) => {
//     const { customerId, fromDate, toDate } = req.query;

//     const sql = `
//         SELECT s.*, b.bill_date as date
//         FROM sales s
//         JOIN bills b ON s.bill_id = b.id
//         WHERE b.customer_id = ? AND b.bill_date BETWEEN ? AND ?
//         ORDER BY b.bill_date ASC
//     `;

//     db.query(sql, [customerId, fromDate, toDate], (err, results) => {
//         if (err) return res.status(500).json({ error: err.message });
//         res.json(results);
//     });
// });
app.get("/getCustomerSalesReport", (req, res) => {
    const { customerId, fromDate, toDate } = req.query;

    const query = `
        SELECT s.*, b.bill_date AS date, b.status, c.dues
        FROM sales s
        JOIN bills b ON s.bill_id = b.id
        JOIN customers c ON s.customer_id = c.id
        WHERE s.customer_id = ? AND DATE(b.bill_date) BETWEEN ? AND ?
        ORDER BY b.bill_date
    `;

    db.query(query, [customerId, fromDate, toDate], (err, results) => {
        if (err) {
            console.error("Error fetching customer sales report:", err);
            return res.status(500).json({ error: "Database error" });
        }

        res.json(results);
    });
});


app.get('/getCustomerById/:id', (req, res) => {
    db.query('SELECT * FROM customers WHERE id = ?', [req.params.id], (err, result) => {
        if (err) return res.status(500).json({ error: err.message });
        res.json(result[0]);
    });
});

//LABOR API
app.get("/getLaborById/:id", (req, res) => {
    const laborId = req.params.id;
    db.query("SELECT * FROM labor WHERE id = ?", [laborId], (err, results) => {
        if (err || results.length === 0) {
            return res.status(404).json({ error: "Labor not found" });
        }
        res.json(results[0]);
    });
});


app.get("/getLaborSalaryReport", (req, res) => {
    const { laborId, fromDate, toDate } = req.query;

    const sql = `
        SELECT * FROM salary_receipts 
        WHERE labor_id = ? 
        AND from_date >= ? AND to_date <= ?
        ORDER BY created_at ASC
    `;

    db.query(sql, [laborId, fromDate, toDate], (err, results) => {
        if (err) {
            console.error("Error fetching salary report:", err);
            return res.status(500).json({ error: "Database error" });
        }

        res.json(results);
    });
});

app.get('/getLabors', (req, res) => {
    const sql = "SELECT id, name, mobile, city FROM labor ORDER BY name";

    db.query(sql, (err, results) => {
        if (err) {
            console.error("Error fetching labors:", err);
            return res.status(500).json({ success: false, message: "Database error" });
        }

        res.json(results);
    });
});






app.listen(5500, () => {
    console.log("Server is running on port 5500");
});
