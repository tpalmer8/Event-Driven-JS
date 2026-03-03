const form = document.getElementById("registrationForm");

    form.addEventListener("submit", function(event) {
        event.preventDefault();

        let isValid = true;

        document.getElementById('firstNameError').innerText = '';
        document.getElementById('lastNameError').innerText = '';
        document.getElementById('emailError').innerText = '';
        document.getElementById('passwordError').innerText = '';
        document.getElementById('confirmPasswordError').innerText = '';
        document.getElementById('ageError').innerText = '';
        document.getElementById('phoneNumberError').innerText = '';

        //Validate First Name (non-empty, at least 2 characters)
        const firstName = document.getElementById("firstName").value; 
        if (firstName.trim() === "") {
            document.getElementById('firstNameError').innerText = 'First name is required.';
            isValid = false;
        }
        else if (firstName.length < 2) {
            document.getElementById('firstNameError').innerText = 'First name must be at least 2 characters long.';
            isValid = false;
        }

        //Validate Last Name (non-empty, at least 2 characters)
        const lastName = document.getElementById("lastName").value; 
        if (lastName.trim() === "") {
            document.getElementById('lastNameError').innerText = 'Last name is required.';
            isValid = false;
        }
        else if (lastName.length < 2) {
            document.getElementById('lastNameError').innerText = 'Last name must be at least 2 characters long.';
            isValid = false;
        }

        //Validate Email (must match email format)
        const email = document.getElementById("email").value;
        const emailPattern = /^[^ ]+@[^ ]+\.[a-z]{3,5}$/;
        if (!emailPattern.test(email)) {
            document.getElementById("emailError").innerText = "Invalid email format.";
            isValid = false;
        }

        //Validate Password (must be at least 8 characters, have at least one number, and have at least one uppercase letter)
        const password = document.getElementById("password").value;
        const passwordReq = /^(?=.*\d)(?=.*[a-z])(?=.*[A-Z]).{8}$/;
        if (password.length < 8) {
            document.getElementById("passwordError").innerText = "Password required and must be at least 8 characters.";
            isValid = false;
        }
        else if (!passwordReq.test(password)) {
            document.getElementById("passwordError").innerText = "Password must contain at least one number and uppercase letter.";
            isValid = false;
        }

        //Validate Confirm Password (must match password exactly)
        const confirmPassword = document.getElementById("confirmPassword").value;
        if (confirmPassword != password) {
            document.getElementById("confirmPasswordError").innerText = "Passwords must match.";
            isValid = false;
        }

        //Validate Age (must be between 18 and 100, if provided)
        const age = document.getElementById("age").value;
        if (age.length > 0){
            if (age < 18 || age > 100) {
                document.getElementById("ageError").innerText = "Age must be between 18 and 100 inclusively.";
                isValid = false;
            }
        }
        
        //Validate Phone Number (must match the format XXX-XXX-XXXX, if provided)
        const phoneNumber = document.getElementById("phoneNumber").value;
        const pNPattern = /^\d{3}-\d{3}-\d{4}$/;
        if (phoneNumber.length > 0){
            if (!pNPattern.test(phoneNumber)) {
                document.getElementById("phoneNumberError").innerText = "Phone Number must follow the format XXX-XXX-XXXX.";
                isValid = false;
            }
        }

        let formData = new FormData(form);
        let data = Object.fromEntries(formData);
        let jsonData = JSON.stringify(data);
        console.log(jsonData);
    });