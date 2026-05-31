document.getElementById('auth-form').addEventListener('submit', function(e) {
    e.preventDefault();
    
    const name = document.getElementById('username').value.trim();
    const email = document.getElementById('useremail').value.trim();

    if (name && email) {
        // LocalStorage ga saqlaymiz
        localStorage.setItem('quiz_user_name', name);
        localStorage.setItem('quiz_user_email', email);
        
        // Dashboardga yo'naltiramiz
        window.location.href = 'dashboard.html';
    }
});