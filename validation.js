

// ── Grab DOM references
const signupForm   = document.getElementById('signupForm');
const usernameInput = document.getElementById('username');
const emailInput    = document.getElementById('email');
const passwordInput = document.getElementById('password');
const termsCheckbox = document.getElementById('terms');
const successBanner = document.getElementById('successBanner');

const usernameError = document.getElementById('usernameError');
const emailError    = document.getElementById('emailError');
const passwordError = document.getElementById('passwordError');
const termsError    = document.getElementById('termsError');

// ── Helper: show error on an input 
function showError(input, span, message) {
  input.classList.add('error-input');
  span.textContent = message;
}

// ── Helper: clear
function clearError(input, span) {
  input.classList.remove('error-input');
  span.textContent = '';
}

// ── Email regex pattern 
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

// ── Main validation function 
function validateForm() {
  let isValid = true;

  // Clear all previous errors
  clearError(usernameInput, usernameError);
  clearError(emailInput, emailError);
  clearError(passwordInput, passwordError);
  termsError.textContent = '';

  //  Username — must not be empty
  if (usernameInput.value.trim() === '') {
    showError(usernameInput, usernameError, 'Username is required.');
    isValid = false;
  }

  //  Email — must not be empty AND must match pattern
  if (emailInput.value.trim() === '') {
    showError(emailInput, emailError, 'Email address is required.');
    isValid = false;
  } else if (!EMAIL_PATTERN.test(emailInput.value.trim())) {
    showError(emailInput, emailError, 'Please enter a valid email address.');
    isValid = false;
  }

  // Password — must not be empty AND must be at least 8 characters
  if (passwordInput.value === '') {
    showError(passwordInput, passwordError, 'Password is required.');
    isValid = false;
  } else if (passwordInput.value.length < 8) {
    showError(passwordInput, passwordError, 'Password must be at least 8 characters long.');
    isValid = false;
  }

  // Terms checkbox — must be checked
  if (!termsCheckbox.checked) {
    termsError.textContent = 'You must accept the Terms of Service to continue.';
    isValid = false;
  }

  return isValid;
}

// ── Form submit handler ──────────────────────────────────────
signupForm.addEventListener('submit', function (event) {
  // Part 2 requirement: prevent default tab reload
  event.preventDefault();

  const valid = validateForm();

  if (valid) {
    // Show success banner
    successBanner.classList.add('show');

    // Optionally reset form after success
    signupForm.reset();
    successBanner.scrollIntoView({ behavior: 'smooth' });
  }
});

// ── Part 3: Resend Verification Button + Countdown Timer ─────

const resendBtn = document.getElementById('resendBtn');
let countdown = 10;

// setInterval ticks every 1000ms, counting from 10 → 0
const countdownInterval = setInterval(function () {
  countdown--;

  if (countdown > 0) {
    // Dynamically update button text each tick
    resendBtn.textContent = 'Resend in ' + countdown + 's';
  } else {
    // Reached zero: stop the interval, enable the button
    clearInterval(countdownInterval);
    resendBtn.textContent = 'Resend Verification Email';
    resendBtn.disabled = false;
  }
}, 1000);

// Handle the resend click (once enabled)
resendBtn.addEventListener('click', function () {
  resendBtn.textContent = 'Email Sent!';
  resendBtn.disabled = true;

  // Re-disable for another 10 seconds on re-click
  let timer = 10;
  const reTimer = setInterval(function () {
    timer--;
    if (timer > 0) {
      resendBtn.textContent = 'Resend in ' + timer + 's';
    } else {
      clearInterval(reTimer);
      resendBtn.textContent = 'Resend Verification Email';
      resendBtn.disabled = false;
    }
  }, 1000);
});