document.getElementById('registerForm').addEventListener('submit', function(event) {
    event.preventDefault();
    
    const fullName = document.getElementById('fullName').value.trim();
    const email = document.getElementById('email').value.trim();
    const password = document.getElementById('password').value;
    const confirmPassword = document.getElementById('confirmPassword').value;

    if (password !== confirmPassword) {
        alert("Passwords do not match! Please check and try again.");
        return;
    }else{
        window.location.href = "login.html";
    }

    console.log("Registration Submission:", { fullName, email });
    alert("Registration submitted successfully!");
});
