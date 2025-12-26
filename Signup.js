const form = document.getElementById('Signup-form');
const userId = document.getElementById('email');          
const newPassword = document.getElementById('new-password');
const confirmPassword = document.getElementById('confirm-password');
const error = document.getElementById('Signup-error');

form.addEventListener('submit', function (e) {
  if (userId.value.trim() === '') {
    e.preventDefault();
    error.textContent = 'email is required';
    error.style.display = 'block';
    return;
  }

  if (newPassword.value !== confirmPassword.value) {
    e.preventDefault();
    error.textContent = 'Passwords do not match';
    error.style.display = 'block';
    return;
  }

  error.style.display = 'none';
});

