document.querySelector("form").addEventListener("submit", function(e){
    e.preventDefault();

    document.querySelectorAll(".error").forEach(el => el.remove());

    let isValid = true;

    function showError(input, message){
        let small = document.createElement("div");
        small.className = "error";
        small.innerText = message;
        input.parentElement.appendChild(small);
        isValid = false;
    }

    // REGEX
    const nameRegex = /^[A-Za-z\s]{3,}$/;
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
    const phoneRegex = /^[0-9]{10,15}$/;
    const usernameRegex = /^[a-zA-Z0-9_]{4,}$/;
    const passwordRegex = /^(?=.*[A-Z])(?=.*[a-z])(?=.*\d).{6,}$/;

    // Full Name
    let fullname = document.getElementById("fullname");
    if(!nameRegex.test(fullname.value)){
        showError(fullname, "Enter valid full name (letters only)");
    }

    // Email
    let email = document.getElementById("email");
    if(!emailRegex.test(email.value)){
        showError(email, "Enter valid email address");
    }

    // Phone
    let phone = document.getElementById("phone");
    if(!phoneRegex.test(phone.value)){
        showError(phone, "Enter valid phone number (10–15 digits)");
    }

    // Username
    let username = document.getElementById("username");
    if(!usernameRegex.test(username.value)){
        showError(username, "Username must be 4+ characters");
    }

    // Password
    let password = document.getElementById("password");
    if(!passwordRegex.test(password.value)){
        showError(password, "Password must contain A-Z, a-z, number & 6+ chars");
    }

    // Gender
    let genderChecked = document.querySelector("input[name='gender']:checked");
    if(!genderChecked){
        alert("Please select gender");
        isValid = false;
    }

    // Selects
    let category = document.getElementById("category");
    if(category.value === ""){
        showError(category, "Select membership category");
    }

    let subscription = document.getElementById("subscription");
    if(subscription.value === ""){
        showError(subscription, "Select subscription duration");
    }

    if(isValid){
        alert("🎉 Registration Successful!");
        this.reset();
    }
});
