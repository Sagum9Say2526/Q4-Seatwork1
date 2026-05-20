var u = "admin";
var p = "12345";

function verbNoun() {
    let userNameInput = document.getElementById("User").value;
    let passCodeInput = document.getElementById("Pass").value;

    if (u === userNameInput && p === passCodeInput) {
        window.alert("Welcome!");
    } else { (u !== userNameInput && p !== passCodeInput)
        window.alert("Username or password incorrect.");
    }
}