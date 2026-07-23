 document.getElementById('registrationForm').addEventListener('submit', function(event) {
      event.preventDefault();
      
      const userIdInput = document.getElementById('userId');
      const contactInput = document.getElementById('contact');
      const passwordInput = document.getElementById('password');
      const confirmPasswordInput = document.getElementById('confirmPassword');
      
      let isFormValid = true;

      function showError(inputElement, message) {
        const errorSpan = inputElement.parentElement.querySelector('.error-message');
        if (message) {
          errorSpan.textContent = message;
          errorSpan.style.color = '#e74c3c';
          errorSpan.style.fontSize = '12px';
          inputElement.style.borderColor = '#e74c3c';
          isFormValid = false;
        } else {
          errorSpan.textContent = '';
          inputElement.style.borderColor = '#cccccc';
        }
      }
      
      if (userIdInput.value.trim() === '') {
        showError(userIdInput, 'User ID is required.');
      } else {
        showError(userIdInput, null);
      }

      if (contactInput.value.trim() === '') {
        showError(contactInput, 'Contact number is required.');
      } else {
        showError(contactInput, null);
      }

      if (passwordInput.value.length < 6) {
        showError(passwordInput, 'Password must be at least 6 characters.');
      } else {
        showError(passwordInput, null);
      }

      if (confirmPasswordInput.value !== passwordInput.value) {
        showError(confirmPasswordInput, 'Passwords do not match.');
      } else {
        showError(confirmPasswordInput, null);
      }

      if (isFormValid) {
        
        const userData = {
          userId: userIdInput.value.trim(),
          contact: contactInput.value.trim(),
          password: passwordInput.value 
        };

        console.log("Successfully Registered User Data Object:", userData);

        localStorage.setItem('registeredUser', JSON.stringify(userData));

        alert('Registration complete! Data saved successfully.');
        
        document.getElementById('registrationForm').reset();
      }
    });