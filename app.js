function signalChecker() {
    let color = document.getElementById("colorInput").value.toLowerCase();
    let message = document.getElementById("message");
    if (color === "red") {
        message.innerHTML = "Must Stop";
    } else if (color === "yellow") {
        message.innerHTML = "Ready To Move";
    } else if (color === "green") {
        message.innerHTML = "Move Now";
    } else {
        message.innerHTML =
            "Invalid Color! Please Enter Signal Color (Red ,Yellow ,Green)";
    }
} 