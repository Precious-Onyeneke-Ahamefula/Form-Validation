// Concept covered -> getElementById, -> innerText -> eventListener -> keyup event, -> click event

var userName = document.getElementById("userName");
var password = document.getElementById("password");
var signInButton = document.getElementById("signInButton");
var message = document.getElementById("message")

function clearMessage() {
message.innerHTML = "";
}

// Add eventListener, keyup event to userName and password fields

userName.addEventListener("keyup", clearMessage);
password.addEventListener("keyup", clearMessage);

signInButton.addEventListener("click", () => {
    if(userName.value == "" || password.value == "") {
         message.style.color = "black"
        message.innerHTML = "Please provide the username and password";
    } else {
        if(userName.value == "great" && password.value == "learning") {
            message.style.color = "green"
            message.innerText = "You have successfully signed in";

            userName.value = "";
            password.value = "";

        } else {
             message.style.color = "red"
            message.innerHTML = "Username and Password is invalid";
            userName.value = "";
            password.value = "";
        }
    }
})
