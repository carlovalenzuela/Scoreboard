document.addEventListener('DOMContentLoaded', (event) => {
    // Clear error message when user starts typing
    document.getElementById('username').addEventListener('input', clearError);
    document.getElementById('password').addEventListener('input', clearError);
});

function logIn() {
    // Get the values from the input fields
    const usernameInput = document.getElementById('username').value;
    const passwordInput = document.getElementById('password').value;
    const errorMessage = document.getElementById('error-message');
    // --- Viewer Credentials ---
    // In a real application, you should NOT store credentials in client-side JavaScript.
    // This is for demonstration purposes only.   
    const viewerUsername = 'viewer';
    const viewerPassword = 'viewerpass';

    const adminUsername = 'admin';
    const adminPassword = 'adminpass';

    // Check if the entered credentials match any user role
    if (usernameInput === viewerUsername && passwordInput === viewerPassword) {
        // If they match, redirect to viewer.html.
        window.location.href = './Components/viewer.html';
    } else if (usernameInput === adminUsername && passwordInput === adminPassword) {
        // If they match, redirect to admin.html.
        window.location.href = './Components/admin.html';
    } 
    
    else {
        // If no credentials match, show an alert.
        errorMessage.textContent = 'Invalid username or password.';
    }
}

function clearError() {
    const errorMessage = document.getElementById('error-message');
    if (errorMessage.textContent) {
        errorMessage.textContent = '';
    }
}
function saveSchools() {
    const checkedSchools = [];
    document.querySelectorAll('input[type="checkbox"][name="school"]:checked').forEach(checkbox => {
        checkedSchools.push(checkbox.value);
    });
    localStorage.setItem('selectedSchools', JSON.stringify(checkedSchools));
    alert('Selected schools saved!'); // Simple feedback
}

function selectAll() {
    const checkboxes = document.querySelectorAll('input[type="checkbox"][name="school"]');
    checkboxes.forEach(checkbox => {
        checkbox.checked = true;
    });
}







const checkboxes = document.querySelectorAll('input[type="checkbox"]');
function selectall(mycheckbox) {
    if(mycheckbox.checked == true){
    checkboxes.forEach(function(checkbox) {
        checkbox.checked = true;
  

    });
  }
  else{
      checkboxes.forEach(function(checkbox) {
        checkbox.checked = false;
  

    });
  }
}