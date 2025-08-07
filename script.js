// script.js

// Check if user is authenticated for a given role (e.g., "student")
function checkAuth(roleRequired) {
  const userRole = localStorage.getItem("role");
  if (userRole !== roleRequired) {
    alert("Unauthorized access. Please login first.");
    window.location.href = "index.html";
  }
}

// Logout function
function logout() {
  localStorage.clear();
  window.location.href = "index.html";
}
