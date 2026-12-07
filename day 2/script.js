function validateLogin() {

    let username = document.getElementById("username").value;
    let password = document.getElementById("password").value;

    if (username === "atchaya" && password === "12345") {

        document.getElementById("message").innerHTML =
            "Login Successful! Welcome Student.";

        document.getElementById("message").style.color = "green";

    } else {

        document.getElementById("message").innerHTML =
            "thappu thappu.";

        document.getElementById("message").style.color = "red";
    }

    return false;
}