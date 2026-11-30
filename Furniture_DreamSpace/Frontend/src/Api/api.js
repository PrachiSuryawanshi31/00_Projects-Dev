const handleRegister = async (e) => {
    e.preventDefault(); 
    
    try {
        const response = await fetch("http://localhost:8080/user/register", {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ name, email, password }) 
        });

        const result = await response.text();
        alert(result);
    } catch (error) {
        console.error("Error:", error);
        alert("Registration failed!");
    }
};