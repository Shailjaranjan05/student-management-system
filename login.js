
const loginForm = document.getElementById("loginForm");
const errorMessage = document.getElementById("errorMessage");

loginForm.addEventListener("submit", async (e) => {
    e.preventDefault();

    const email = document.getElementById("email").value;
    const password = document.getElementById("password").value;

    try {
        const response = await fetch("http://localhost:5000/api/auth/login", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({ email, password })
        });

        const result = await response.json();

        if (!response.ok) {
            errorMessage.textContent = result.message;
            return;
        }

        localStorage.setItem("isLoggedIn", "true");

        window.location.href = "index.html";

    } catch (error) {
        errorMessage.textContent = "Unable to connect to server.";
    }
});
