function validateForm() {
    let email = document.getElementById("email").value;
    let password = document.getElementById("password").value;
    let username = document.getElementById("username").value;
}

document.getElementById("emailError").innerHTML = "";
document.getElementById("passwordError").innerHTML = "";
document.getElementById("usernameError").innerHTML = "";        
document.getElementById("result").innerHTML = "";
let valid = true;
let userPattern = /^[A-Za-z][A-za-z0-9_.]{7,19}$/;

 if (!userPattern.test(username)) {
    document.getElementById("usernameError").innerHTML = "Username must start with a letter and be 8-20 characters long. It can contain letters, numbers, underscores, and periods.";
    valid = false;
}
if(!passPattern.test(password)) {
    document.getElementById("passwordError").innerHTML = "Password must be at least 8 characters long and contain at least one uppercase letter, one lowercase letter, one digit, and one special character.";
    valid = false;
}
if (!emailPattern.test(email)) {
    document.getElementById("emailError").innerHTML = "Please enter a valid email address.";
    valid = false;
}
if(valid) {
    document.getElementById("result").innerHTML = "Form submitted successfully!";
}