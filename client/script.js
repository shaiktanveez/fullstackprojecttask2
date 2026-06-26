

const passwordeye = document.getElementById("passwordeye");
const passwordInput = document.getElementById("iconpassword");

passwordeye.addEventListener("click", () => {

    if (passwordInput.type === "password") {
        passwordInput.type = "text";
        passwordeye.classList.remove("fa-eye");
        passwordeye.classList.add("fa-eye-slash");
    } else {
        passwordInput.type = "password";
        passwordeye.classList.remove("fa-eye-slash");
        passwordeye.classList.add("fa-eye");
    }

});

const registerForm = document.getElementById("registerForm");

if (registerForm) {

    registerForm.addEventListener("submit", async (e) => {
        e.preventDefault();

        const username = document.getElementById("username").value;
        const email = document.getElementById("email").value;
        const mobile = document.getElementById("mobile").value;
        const password = document.getElementById("iconpassword").value;

       const response = await fetch("http://localhost:5000/register", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                username,
                email,
                mobile,
                password
            })
        });

        const data = await response.json();
        alert(data.message);

    });

}

const loginForm = document.getElementById("loginForm");

if (loginForm) {

    loginForm.addEventListener("submit", async (e) => {
        e.preventDefault();

        const email = document.getElementById("loginEmail").value;
        const password = document.getElementById("loginPassword").value;

        try {

            const response = await fetch("http://localhost:5000/login", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({ email, password })
            });

            const data = await response.json();

            alert(data.message);



           if (response.ok && data.message === "Login Successful") {

    localStorage.setItem("isLoggedIn", "true");

    localStorage.setItem("userEmail", email);

    window.location.href = "home.html";

}

        } catch (error) {
            console.log(error);
            alert("Server error");
        }
    });

}

