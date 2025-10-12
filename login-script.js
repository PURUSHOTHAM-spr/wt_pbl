document.addEventListener('DOMContentLoaded', () => { 
    const loginForm = document.getElementById('login-form');
    const roleSelect = document.getElementById('role');
    const usernameInput = document.getElementById('username');
    const passwordInput = document.getElementById('password');
    const loginMessage = document.getElementById('login-message');

    loginForm.addEventListener('submit', (e) => {
        e.preventDefault(); // Prevent form from submitting normally

        const role = roleSelect.value;
        const username = usernameInput.value;
        const password = passwordInput.value;

        // Simple, non-secure login check
        if (role === 'patient' && username === 'patient' && password === '123') {
            loginMessage.textContent = 'Login successful!';
            loginMessage.style.color = 'green';
            window.location.href = 'index.html'; // Redirect to homepage
        } else if (role === 'doctor' && username === 'doctor' && password === '123') {
            loginMessage.textContent = 'Login successful!';
            loginMessage.style.color = 'green';
            window.location.href = 'index.html'; // Redirect to homepage
        } else if (role === 'admin' && username === 'admin' && password === '123') {
            loginMessage.textContent = 'Login successful!';
            loginMessage.style.color = 'green';
            window.location.href = 'index.html'; // Redirect to homepage
        } else {
            loginMessage.textContent = 'Invalid username or password.';
            loginMessage.style.color = 'red';
        }
    });
});
