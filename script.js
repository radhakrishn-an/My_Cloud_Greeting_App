
function showGreeting() {

    // Get the entered name
    let name = document.getElementById("username").value;

    // Check whether the name is empty
    if (name.trim() === "") {
        alert("Please enter your name!");
    }
    else {
        // Display personalized greeting
        document.getElementById("greeting").innerText =
            "Hello, " + name + "!";
    }
}
