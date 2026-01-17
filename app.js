

let form = document.getElementById("loginForm")

// let emailTextBox = document.getElementById("emailText")

// let passText = document.getElementById("passwordText")

// Save Email & Pass

let saveEmailText = ""
let savePassText = ""

//flag

let visibleEmail = false;
let visiblePass = false;





function errorAlert(m) {
    Swal.fire({
        icon: "error",
        title: "Oops...",
        text: `${m}`,
        // footer: '<a href="#">Why do I have this issue?</a>'
    });
}

form.addEventListener("submit", function emailLogic(e) {
    let email = document.getElementById("email")

    let pass = document.getElementById("password")
    e.preventDefault()

    if (email.value.trim() == "") {
        errorAlert("please enter email")
        return
    }
    let regex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/

    if (!regex.test(email.value)) {
        errorAlert("Please Enter a valid email")
        return
    }

    if (pass.value.trim() == "") {
        errorAlert("Please Enter a password")
        return
    }

    if (pass.value.length < 8) {
        errorAlert("Password must be at least 8 characters")
        return
    }

    // emailTextBox = email.value;

    // passText = pass.value;

    // console.log(emailTextBox);

    // console.log(passText);



    //Save Data

    saveEmailText = email.value
    savePassText = pass.value

    //Flag

    visibleEmail = false;
    visiblePass = false;

    document.getElementById("emailText").innerText = "";
    document.getElementById("passwordText").innerText = "";

    document.getElementById("outputBox").style.display = "block";

    document.getElementById("loginForm").style.display = "none"


})


// Show Email
function showEmail() {
    let emailTextBox = document.getElementById("emailText");

    if (!visibleEmail) {
        emailTextBox.innerText = "Email: " + saveEmailText;
        visibleEmail = true
    } else {
        emailTextBox.innerText = ""
        visibleEmail = false
    }

}

// Show Password


function showPassword() {
    let passBoxText = document.getElementById("passwordText");

    if (!visiblePass) {
        passBoxText.innerText = "Password: " + savePassText;
        visiblePass = true;
    } else {
        passBoxText.innerText = "";
        visiblePass = false;
    }
}


// function editData(){

// }

function editData() {
    let email = document.getElementById("email").value
    let pass = document.getElementById("password").value

    email = saveEmailText;
    pass = savePassText;

    document.getElementById("outputBox").style.display = "none"
    document.getElementById("loginForm").style.display = "block"

}


function deleteData(e) {
    saveEmailText = "";

    savePassText = "";

    visibleEmail = false;

    visiblePass = false;

    let email = document.getElementById("email").value = ""
    let pass = document.getElementById("password").value = ""

    let emailTextBox = document.getElementById("emailText").innerText = "";
    let passTextBox = document.getElementById("passwordText").innerText = "";

    document.getElementById("outputBox").style.display = "none"
    document.getElementById("loginForm").style.display = "block"


    Swal.fire({
        title: "Delete Ho gia",
        icon: "success",
        draggable: true
    });



}
