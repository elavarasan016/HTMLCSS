function validateForm() {

    var name = document.getElementById("name").value;
    var email = document.getElementById("email").value;
    var mobile = document.getElementById("mobile").value;
    var gender = document.getElementsByName("gender");
    var hobby = document.getElementById("hobby").value;

    // Name check
    if (name == "") {
        alert("Name cannot be empty");
        return false;
    }

    // Email empty check
    if (email == "") {
        alert("Email cannot be empty");
        return false;
    }

    // Email format check
    var emailPattern = /^[^ ]+@[^ ]+\.[a-z]{2,3}$/;
    if (!email.match(emailPattern)) {
        alert("Invalid email format");
        return false;
    }

    // Mobile empty check
    if (mobile == "") {
        alert("Mobile number cannot be empty");
        return false;
    }

    // Mobile number validation
    var mobilePattern = /^[0-9]{10}$/;
    if (!mobile.match(mobilePattern)) {
        alert("Mobile number must be exactly 10 digits");
        return false;
    }

    // Gender validation
    if (!gender[0].checked && !gender[1].checked) {
        alert("Please select gender");
        return false;
    }

    // Hobby validation
    if (hobby == "") {
        alert("Please select a hobby");
        return false;
    }

    alert("Form submitted successfully");
    return true;
}
