
function login(event) {
    event.preventDefault(); // Prevent form submission
    const user_name = document.getElementById("username");
    const password = document.getElementById("password");
    const role = document.getElementById("role");
    const user = user_name.value;
    const pass = password.value;
    const userRole = role.value;

    if (user && pass && userRole) {
        // Here you would typically send the login data to the server for validation
        // For this example, we'll just log it to the console
        console.log(`Username: ${user}, Password: ${pass}, Role: ${userRole}`);
        alert(`Logged in as ${userRole}`);
        // Redirect to the dashboard or appropriate page based on role
        window.location.href = "index.html"; // Change this to the appropriate page
    } else {
        alert("Please fill in all fields.");
    }
}