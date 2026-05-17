function togglePass() {
  var input = document.getElementById('password');

  if (input.type === 'password') {
    input.type = 'text';}
    else {
    input.type = 'password';}
}

function login() {
  var email    = document.getElementById('email');
  var password = document.getElementById('password');
  var emailErr = document.getElementById('emailErr');
  var passErr  = document.getElementById('passErr');
  var success  = document.getElementById('successMsg');

  emailErr.textContent = '';
  passErr.textContent  = '';
  email.className      = '';
  password.className   = '';
  success.style.display = 'none';

  var valid = true;

  if (email.value === '') {
    emailErr.textContent = 'Email is required.';
    email.className = 'error';
    valid = false;}
    else if (!email.value.includes('@')) {
    emailErr.textContent = 'Enter a valid email.';
    email.className = 'error';
    valid = false;}
    else {
    email.className = 'valid';}

  if (password.value === '') {
    passErr.textContent = 'Password is required.';
    password.className = 'error';
    valid = false;}
   else if (password.value.length < 6) {
    passErr.textContent = 'At least 6 characters.';
    password.className = 'error';
    valid = false;}
    else {
    password.className = 'valid';}

  if (valid === true) {
    success.style.display = 'block';
    setTimeout(function() {
      success.style.display = 'none';
    }, 3000);
  }
}