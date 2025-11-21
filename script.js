welcomeMessage();

/// Fuction to prompt user for their name and display a welcome message
function welcomeMessage() {
    /// Prompt the user to enter their name
    let userName = prompt("please enter your name:");

    /// if the user did not enter a name, delfaut to "Guest"
    if (userName === '' || userName === null) {
        userName = "Guest";
    }

    /// Update the welcome message on the webpage 
    document.getElementById("welcome-speech").innerText = welcome, " + userName + "!";
}

/// Function to validate the message form (to be implemented)
function validateForm() {
    
}