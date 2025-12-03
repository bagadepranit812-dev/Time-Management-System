document.getElementById('loginForm').addEventListener('submit', function(event) {
    event.preventDefault();

    const email = document.getElementById('email').value;
    const password = document.getElementById('password').value;

    
    const emailRegex = /^[a-zA-Z0-9._-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,6}$/;
    if (!emailRegex.test(email)) {
        document.getElementById('error-message').textContent = 'Please enter a valid email address.';
        return;
    }

    
    if (password.length < 6) {
        document.getElementById('error-message').textContent = 'Password must be at least 6 characters long.';
        return;
    }

    
    document.getElementById('error-message').textContent = 'Email or Password you entered is Invalid or Incorrect';

    
    alert('Login successful!');
});