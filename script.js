// Department Distribution Chart
const deptChart = document.getElementById('departmentChart');
if (deptChart) {
    new Chart(deptChart, {
        type: 'doughnut',
        data: {
            labels: ['Engineering', 'Business', 'Arts', 'Science', 'Medicine'],
            datasets: [{
                data: [30, 25, 15, 20, 10],
                backgroundColor: [
                    '#4361ee',
                    '#4cc9f0',
                    '#f72585',
                    '#ffba08',
                    '#4895ef'
                ]
            }]
        },
        options: {
            responsive: true,
            plugins: {
                legend: {
                    display: false // We're using our custom legend
                }
            }
        }
    });
}

// Page Navigation
document.addEventListener('DOMContentLoaded', function() {
    // Get all menu items
    const menuItems = document.querySelectorAll('.menu-item');
    
    // Add click event listeners to menu items
    menuItems.forEach(item => {
        item.addEventListener('click', function(e) {
            e.preventDefault();
            
            // Get the target page from data attribute
            const targetPage = this.getAttribute('data-page');
            
            // Remove active class from all menu items
            menuItems.forEach(menuItem => {
                menuItem.classList.remove('active');
            });
            
            // Add active class to clicked menu item
            this.classList.add('active');
            
            // Hide all content sections
            document.getElementById('admin-dashboard').style.display = 'none';
            document.getElementById('student-portal').style.display = 'none';
            document.getElementById('faculty-portal').style.display = 'none';
            
            // Show the appropriate content based on target page
            if (targetPage === 'students') {
                document.getElementById('student-portal').style.display = 'block';
            } else if (targetPage === 'faculty') {
                document.getElementById('faculty-portal').style.display = 'block';
            } else {
                document.getElementById('admin-dashboard').style.display = 'block';
            }
        });
    });
    
    // Back to dashboard buttons
    document.getElementById('back-to-dashboard').addEventListener('click', function(e) {
        e.preventDefault();
        
        // Show admin dashboard, hide student portal
        document.getElementById('admin-dashboard').style.display = 'block';
        document.getElementById('student-portal').style.display = 'none';
        
        // Update menu active state
        menuItems.forEach(menuItem => {
            menuItem.classList.remove('active');
            if (menuItem.getAttribute('data-page') === 'dashboard') {
                menuItem.classList.add('active');
            }
        });
    });
    
    document.getElementById('back-to-dashboard-faculty').addEventListener('click', function(e) {
        e.preventDefault();
        
        // Show admin dashboard, hide faculty portal
        document.getElementById('admin-dashboard').style.display = 'block';
        document.getElementById('faculty-portal').style.display = 'none';
        
        // Update menu active state
        menuItems.forEach(menuItem => {
            menuItem.classList.remove('active');
            if (menuItem.getAttribute('data-page') === 'dashboard') {
                menuItem.classList.add('active');
            }
        });
    });
    
    // Student portal navigation
    const studentNavItems = document.querySelectorAll('.student-portal-nav-item');
    studentNavItems.forEach(item => {
        item.addEventListener('click', function() {
            // Remove active class from all items
            studentNavItems.forEach(navItem => {
                navItem.classList.remove('active');
            });
            
            // Add active class to clicked item
            this.classList.add('active');
            
            // Get the target panel
            const targetPanel = this.getAttribute('data-target');
            
            // Hide all panels
            document.querySelectorAll('.student-portal-content-panel').forEach(panel => {
                panel.style.display = 'none';
            });
            
            // Show the target panel
            if (targetPanel) {
                document.getElementById($,{targetPanel}-panel).style.display = 'block';
            }
        });
    });
});