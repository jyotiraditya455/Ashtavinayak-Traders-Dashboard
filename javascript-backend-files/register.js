document.addEventListener("DOMContentLoaded", () => {
    const form = document.querySelector("form");

    form.addEventListener("submit", async (e) => {
        e.preventDefault();

        const fullname = document.getElementById("fullname").value;
        const email = document.getElementById("email").value;
        const username = document.getElementById("username").value;
        const password = document.getElementById("password").value;
        const confirm_password = document.getElementById("confirm_password").value;
        const mobile_number = document.getElementById("mobile_number").value;

        // ✅ Frontend validation rules
        const nameRegex = /^[A-Za-z\s]+$/;                  // Only alphabets and spaces
        const usernameRegex = /^[A-Za-z0-9]+$/;              // Alphabets or alphanumeric
        const passwordRegex = /^(?=.*\d{2,})(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{6,8}$/;  // 6-8 chars, 2 digits, 1 special char
        const mobileRegex = /^[0-9]{10}$/;                   // 10-digit mobile number
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;     // Basic email format

        // ✅ Check for empty fields
        if (!fullname || !email || !username || !password || !confirm_password || !mobile_number) {
            alert("All fields are required.");
            return;
        }

        // ✅ Full name validation
        if (!nameRegex.test(fullname)) {
            alert("Full name must contain only alphabets.");
            return;
        }

        // ✅ Email format validation
        if (!emailRegex.test(email)) {
            alert("Invalid email format.");
            return;
        }

        // ✅ Username validation
        if (!usernameRegex.test(username)) {
            alert("Username can only contain alphabets or alphanumeric characters.");
            return;
        }

        // ✅ Password validation
        if (!passwordRegex.test(password)) {
            alert("Password must be 6-8 characters, contain at least 2 digits, 1 special character, and the rest alphabets.");
            return;
        }

        // ✅ Confirm password validation
        if (password !== confirm_password) {
            alert("Passwords do not match.");
            return;
        }

        // ✅ Mobile number validation
        if (!mobileRegex.test(mobile_number)) {
            alert("Invalid mobile number. It must be 10 digits.");
            return;
        }

        const adminData = {
        fullname,
        email,
        username,
        password,
        mobile_number,
        };

        try {
        const response = await fetch("http://localhost:5500/register", {
            method: "POST",
            headers: {
            "Content-Type": "application/json",
            },
            body: JSON.stringify(adminData),
        });

        if (response.ok) {
            const result = await response.text();
            alert(result);
            form.reset();
        } else {
            const error = await response.text();
            alert(`Error: ${error}`);
        }
        } catch (error) {
        console.error("Error:", error);
        alert("Failed to register admin!");
        }
    });
    });