document.addEventListener("DOMContentLoaded", function() {
    const modal = document.getElementById('authModal');
    const profileCard = document.getElementById('userProfileCard');
    const profileLogoBtn = document.getElementById('profile_logo');

    // 1. LOGIN STATUS CHECK
    if (localStorage.getItem('isLoggedIn')) {
        applyLoginStatusColor(profileLogoBtn);
    }

    // 2. AUTO-POPUP TIMER
    if (!localStorage.getItem('isLoggedIn')) {
        setTimeout(() => {
            if (modal) {
                modal.style.display = 'flex';
            }
        }, 5000); 
    }

    // 3. LOGIN LOGIC
    const loginForm = document.getElementById('loginForm');
    if (loginForm) {
        loginForm.onsubmit = async (e) => {
            e.preventDefault();
            const email = document.getElementById('l_email').value.trim();
            const password = document.getElementById('l_pass').value;
            const roleElement = document.getElementById('loginRole');
            const role = roleElement ? roleElement.value : "User";

            const allowedAdmins = ["komal@gmail.com", "prachi@gmail.com"];

            if (role === "Admin") {
                if (!allowedAdmins.includes(email.toLowerCase())) {
                    alert("Access Denied: Only specific emails can access the Admin Panel.");
                    return;
                }
            }

            try {
                const response = await fetch(`http://localhost:8080/user/login?email=${encodeURIComponent(email)}&password=${encodeURIComponent(password)}`, {
                    method: 'POST'
                });

                const result = await response.text();
                
                if (result.trim().toLowerCase().includes("login successful")) {
                    localStorage.setItem('isLoggedIn', 'true');
                    
                    // Clear temporary credentials after successful login
                    localStorage.removeItem('tempEmail');
                    localStorage.removeItem('tempPass');

                    if (role === "Admin") {
                        localStorage.setItem('userRole', 'Admin');
                        alert("Welcome Admin!");
                        window.location.href = "../AdminPanel/admin_dashboard.html"; 
                    } else {
                        localStorage.setItem('userRole', 'User');
                        applyLoginStatusColor(profileLogoBtn);
                        if (modal) modal.style.display = 'none';
                        alert("Logged in Successfully!");
                        location.reload(); 
                    }
                } else {
                    alert("Login Failed: " + result);
                }
            } catch (error) {
                console.error("Login Error:", error);
                alert("Connection failed! Please start your Spring Boot Backend.");
            }
        };
    }

    // 4. SIGNUP LOGIC (Updated to save credentials for Auto-Fill)
    const signupForm = document.getElementById('signupForm');
    if (signupForm) {
        signupForm.onsubmit = async (e) => {
            e.preventDefault();
            
            const name = e.target.elements[0].value;
            const email = document.getElementById('s_email').value.trim();
            const passwordValue = document.getElementById('s_pass').value;
            const errorSpan = document.getElementById('passError');

            const passwordRegex = /^(?=.*[A-Z])(?=.*[0-9])(?=.*[!@#$%^&*])/;
            if (!passwordRegex.test(passwordValue)) {
                errorSpan.textContent = "* Use 1 Capital, 1 Number & 1 Special Char.";
                errorSpan.style.display = 'block';
                return;
            }

            try {
                const response = await fetch("http://localhost:8080/user/register", {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({ 
                        name: name, 
                        email: email, 
                        password: passwordValue 
                    })
                });

                const regResult = await response.text();

                if (response.ok && regResult.toLowerCase().includes("successfully")) {
                    alert("Account Created Successfully! Redirecting to Login...");
                    
                    // --- NEW LOGIC: Store credentials for Auto-Fill ---
                    localStorage.setItem('tempEmail', email);
                    localStorage.setItem('tempPass', passwordValue);

                    // Switch UI to Login Section
                    document.getElementById('signupSection').style.display = 'none';
                    document.getElementById('loginSection').style.display = 'block';

                    // Auto-fill the Login fields
                    document.getElementById('l_email').value = email;
                    document.getElementById('l_pass').value = passwordValue;
                    
                } else {
                    alert("Registration Failed: " + regResult);
                }
            } catch (error) {
                console.error("Signup Error:", error);
                alert("Server error! Please check if backend is running.");
            }
        };
    }

    // 5. UI HELPER FUNCTIONS
    if (profileLogoBtn) {
        profileLogoBtn.onclick = function(e) {
            e.preventDefault();
            e.stopPropagation();
            if (localStorage.getItem('isLoggedIn')) {
                if (profileCard) profileCard.style.display = (profileCard.style.display === 'block') ? 'none' : 'block';
            } else {
                if (modal) {
                    modal.style.display = 'flex';
                    // Check if there are saved credentials when manually opening modal
                    if(localStorage.getItem('tempEmail')) {
                        document.getElementById('l_email').value = localStorage.getItem('tempEmail');
                        document.getElementById('l_pass').value = localStorage.getItem('tempPass');
                    }
                }
            }
        };
    }

    window.onclick = function() {
        if (profileCard) profileCard.style.display = 'none';
    };

    function applyLoginStatusColor(element) {
        if (element) {
            element.style.filter = "sepia(100%) saturate(300%) hue-rotate(10deg) drop-shadow(0 0 50px #a66a3a)";
            element.style.transition = "0.5s ease";
        }
    }
});

// 6. LOGOUT FUNCTION
function logoutUser() {
    localStorage.removeItem('isLoggedIn');
    localStorage.removeItem('userRole');
    localStorage.removeItem('tempEmail'); // Also clear saved credentials on logout
    localStorage.removeItem('tempPass');
    alert("Logged out successfully!");
    location.reload();
}