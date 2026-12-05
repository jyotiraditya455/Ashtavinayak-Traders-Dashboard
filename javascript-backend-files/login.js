async function login(event) {
    event.preventDefault(); // Prevent form submission
    
    const username = document.getElementById("username").value;
    const password = document.getElementById("password").value;


    const response = await fetch("http://localhost:5500/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ username, password }),
    });


    const data = await response.json();

    if (data.success) {
        alert("Login Successful!");
        window.location.href = "main.html"; // Redirect to dashboard
        // window.open("home.html");
        // window.close();
        
    } else {
        alert("Invalid Credentials. Please try again.");
        document.getElementById("username").value=null;
        document.getElementById("password").value=null;
    }
}
// function login_btn(){
//     var un=document.getElementById("username").value;
//     var pw=document.getElementById("password").value;

//     if (un == "JJ" && pw == "jj455")
//     {
//         alert("Login Successfully.")
//         // window.open("main.html");
//         // window.close();
//         window.location.href="main.html";
        
//         document.getElementById("username").value=null;
//     }
//     else{
//         alert("User Not Found!")
//     }
// }

function logout(){

    // window.close();
    // window.open('index.html')

    // 1. Clear session and local storage
    // sessionStorage.clear();
    // localStorage.clear();

    // 2. Redirect to the login page
    window.location.replace('index.html'); // Replace with your login page

    // 3. Add cache-busting mechanism to prevent back navigation
    setTimeout(() => {
        window.location.href = 'index.html';
    }, 100); 

    // 4. Clear history
    window.history.pushState(null, null, 'index.html'); 

}
// Disable Back and Forward Navigation
history.pushState(null, null, location.href);
window.onpopstate = function () {
history.go(1);  // Forces forward navigation when back arrow is clicked
};

// Disable keyboard shortcuts for navigation
window.addEventListener('keydown', function(e) {
if ((e.key === 'ArrowLeft' && e.altKey) ||   // Alt + ← (Back)
    (e.key === 'ArrowRight' && e.altKey)) {  // Alt + → (Forward)
    e.preventDefault();
}
});


function register(){
    // window.open("registration.html");
    // window.close();
    window.location.href="registration.html";

}

function login_here(){
    // window.history.back();
    window.location.href="index.html";
}


//FUNCTION FOR DISPLAY BODY CONTENT AFTER SELECTION FROM SIDEBAR
function changeContent(section) {
    // Hide all content sections
    const sections = document.querySelectorAll('.content-section');
    sections.forEach(function(section) {
        section.style.display = 'none';
    });

    // Show the selected content section
    const activeSection = document.getElementById(section);
    if (activeSection) {
        activeSection.style.display = 'block';
    }
}



//FUNCTION FOR SHOW PASSWORD EYE ICON
function togglePassword(passwordId, icon) {
    const passwordField = document.getElementById(passwordId);

    if (passwordField.type === "password") {
        passwordField.type = "text";
        icon.classList.remove('fa-eye');
        icon.classList.add('fa-eye-slash');  // Change to "eye-slash"
    } else {
        passwordField.type = "password";
        icon.classList.remove('fa-eye-slash');
        icon.classList.add('fa-eye');  // Change back to "eye"
    }
}