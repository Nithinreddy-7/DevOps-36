document.getElementById('registrationForm').addEventListener('submit', function (e) {
  e.preventDefault();

  let isValid = true;

  // Clear previous errors
  document.querySelectorAll('.error').forEach(el => (el.textContent = ''));
  document.querySelectorAll('input, select').forEach(el => el.classList.remove('invalid'));

  const fullName = document.getElementById('fullName');
  const email = document.getElementById('email');
  const phone = document.getElementById('phone');
  const eventName = document.getElementById('eventName');
  const age = document.getElementById('age');

  // Full Name validation
  if (fullName.value.trim().length < 3) {
    showError(fullName, 'fullNameError', 'Name must be at least 3 characters long.');
    isValid = false;
  }

  // Email validation
  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailPattern.test(email.value.trim())) {
    showError(email, 'emailError', 'Please enter a valid email address.');
    isValid = false;
  }

  // Phone validation (10 digit)
  const phonePattern = /^[0-9]{10}$/;
  if (!phonePattern.test(phone.value.trim())) {
    showError(phone, 'phoneError', 'Phone number must be exactly 10 digits.');
    isValid = false;
  }

  // Event selection validation
  if (eventName.value === '') {
    showError(eventName, 'eventNameError', 'Please select an event.');
    isValid = false;
  }

  // Age validation
  const ageValue = parseInt(age.value, 10);
  if (isNaN(ageValue) || ageValue < 1 || ageValue > 120) {
    showError(age, 'ageError', 'Please enter a valid age.');
    isValid = false;
  }

  const successMessage = document.getElementById('successMessage');

  if (isValid) {
    successMessage.classList.remove('hidden');
    document.getElementById('registrationForm').reset();
  } else {
    successMessage.classList.add('hidden');
  }
});

function showError(inputEl, errorId, message) {
  inputEl.classList.add('invalid');
  document.getElementById(errorId).textContent = message;
}
