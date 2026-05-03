function validateForm() {

    document.getElementById("fullnameerror").innerHTML = "";
    document.getElementById("bdayError").innerHTML = "";
    document.getElementById("sexerror").innerHTML = "";
    document.getElementById("emailerror").innerHTML = "";
    document.getElementById("unameerror").innerHTML = "";
    document.getElementById("passworderror").innerHTML = "";
    document.getElementById("conpasserror").innerHTML = "";
    document.getElementById("successmsg").innerHTML = "";

    let isValid = true;

    let name = document.getElementById("fullname").value.trim();
    if (name.length < 2) {
        document.getElementById("fullnameerror").innerHTML = "Name must be at least 2 characters.";
        isValid = false;
    }

    let bday = document.getElementById("birthday").value;
    if (bday === "") {
        document.getElementById("bdayerror").innerHTML = "Please enter your birthdate.";
        isValid = false;
    } else {
        let birthDate = new Date(bday);
        let today = new Date();
        let age = today.getFullYear() - birthDate.getFullYear();

        if (age < 13) {
            document.getElementById("bdayerror").innerHTML = "You must be at least 13.";
            isValid = false;
        }
    }

    let sex = document.getElementsByName("sex");
    let sexSelected = false;

    for (let i = 0; i < sex.length; i++) {
        if (sex[i].checked) {
            sexSelected = true;
        }
    }

    if (!sexSelected) {
        document.getElementById("sexerror").innerHTML = "Please select a sex.";
        isValid = false;
    }

    let email = document.getElementById("email").value;
    if (!email.includes("@") || !email.includes(".")) {
        document.getElementById("emailerror").innerHTML = "Enter a valid email.";
        isValid = false;
    }

    let username = document.getElementById("username").value;
    let pattern = /^[a-zA-Z0-9]+$/;

    if (username.length < 8 || username.length > 20) {
        document.getElementById("unameerror").innerHTML = "Username must be 8–20 characters.";
        isValid = false;
    } else if (!pattern.test(username)) {
        document.getElementById("unameerror").innerHTML = "Only letters and numbers allowed.";
        isValid = false;
    }

    let password = document.getElementById("pass").value;

    if (password.length < 10) {
        document.getElementById("passworderror").innerHTML = "Password must be at least 10 characters.";
        isValid = false;
    }
    if (!/[A-Z]/.test(password)) {
        document.getElementById("passworderror").innerHTML += "<br>Must include uppercase letter.";
        isValid = false;
    }
    if (!/[a-z]/.test(password)) {
        document.getElementById("passworderror").innerHTML += "<br>Must include lowercase letter.";
        isValid = false;
    }
    if (!/[0-9]/.test(password)) {
        document.getElementById("passworderror").innerHTML += "<br>Must include a number.";
        isValid = false;
    }

    let confirm = document.getElementById("conpass").value;

    if (confirm !== password) {
        document.getElementById("conpasserror").innerHTML = "Passwords do not match.";
        isValid = false;
    }

    if (isValid) {
        document.getElementById("successmsg").innerHTML = "Signup successful!";
    }

    return isValid;
}
