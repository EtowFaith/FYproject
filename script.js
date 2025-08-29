<script src="https://cdn.jsdelivr.net/npm/bootstrap@5.3.0/dist/js/bootstrap.bundle.min.js"></script>
  
        // Global state management
        let currentUser = null;
        let currentPage = 'homePage';

        // Page navigation functions
        function showPage(pageId) {
            // Hide all pages
            document.querySelectorAll('.page').forEach(page => {
                page.classList.remove('active');
            });
            
            // Show selected page
            document.getElementById(pageId).classList.add('active');
            currentPage = pageId;
        }

        // Intern dashboard section navigation
        function showInternSection(sectionId) {
            // Remove active class from all nav links
            document.querySelectorAll('.sidebar .nav-link').forEach(link => {
                link.classList.remove('active');
            });
            
            // Add active class to clicked nav link
            event.target.classList.add('active');
            
            // Hide all intern sections
            document.querySelectorAll('.intern-section').forEach(section => {
                section.style.display = 'none';
            });
            
            // Show selected section
            const targetSection = document.getElementById(`intern-${sectionId}`);
            if (targetSection) {
                targetSection.style.display = 'block';
                targetSection.classList.add('fade-in');
            }
        }

        // Authentication functions
        function handleLogin(event) {
            event.preventDefault();
            
            const email = document.getElementById('loginEmail').value;
            const password = document.getElementById('loginPassword').value;
            const userType = document.getElementById('loginUserType').value;
            
            // Simple validation (in real app, this would be server-side)
            if (email && password && userType) {
                currentUser = {
                    email: email,
                    userType: userType,
                    name: 'John Doe' // This would come from server
                };
                
                // Redirect based on user type
                if (userType === 'intern') {
                    showPage('internDashboard');
                } else {
                    showPage('supervisorDashboard');
                }
                
                // Update user name in dashboard
                const nameElement = document.getElementById('internName');
                if (nameElement) {
                    nameElement.textContent = currentUser.name;
                }
                
                // Show success message
                showNotification('Login successful!', 'success');
            }
        }

        function handleSignup(event) {
            event.preventDefault();
            
            const name = document.getElementById('signupName').value;
            const email = document.getElementById('signupEmail').value;
            const password = document.getElementById('signupPassword').value;
            const confirmPassword = document.getElementById('signupConfirmPassword').value;
            const userType = document.getElementById('signupUserType').value;
            
            // Validation
            if (password !== confirmPassword) {
                showNotification('Passwords do not match!', 'error');
                return;
            }
            
            if (name && email && password && userType) {
                // In real app, this would be sent to server
                showNotification('Account created successfully! Please login.', 'success');
                showPage('loginPage');
                
                // Pre-fill login form
                document.getElementById('loginEmail').value = email;
                document.getElementById('loginUserType').value = userType;
            }
        }

        function toggleAdditionalFields() {
            const userType = document.getElementById('signupUserType').value;
            const additionalFields = document.getElementById('additionalFields');
            
            let fieldsHTML = '';
            
            if (userType === 'intern') {
                fieldsHTML = `
                    <div class="form-group">
                        <label class="form-label">Student ID</label>
                        <input type="text" class="form-control" required>
                    </div>
                    <div class="form-group">
                        <label class="form-label">School Name</label>
                        <input type="text" class="form-control" required>
                    </div>
                    <div class="form-group">
                        <label class="form-label">Internship Company</label>
                        <input type="text" class="form-control">
                    </div>
                `;
            } else if (userType === 'intern_supervisor') {
                fieldsHTML = `
                    <div class="form-group">
                        <label class="form-label">Company Name</label>
                        <input type="text" class="form-control" required>
                    </div>
                    <div class="form-group">
                        <label class="form-label">Department</label>
                        <input type="text" class="form-control" required>
                    </div>
                `;
            } else if (userType === 'school_supervisor') {
                fieldsHTML = `
                    <div class="form-group">
                        <label class="form-label">School Name</label>
                        <input type="text" class="form-control" required>
                    </div>
                    <div class="form-group">
                        <label class="form-label">Department</label>
                        <input type="text" class="form-control" required>
                    </div>
                `;
            }
            
            additionalFields.innerHTML = fieldsHTML;
        }

        function logout() {
            currentUser = null;
            showPage('homePage');
            showNotification('Logged out successfully!', 'info');
        }

        // Report submission function
        function submitReport(event) {
            event.preventDefault();
            showNotification('Report submitted successfully!', 'success');
            showInternSection('reports');
        }

        // Notification system
        function showNotification(message, type = 'info') {
            const notification = document.createElement('div');
            notification.className = `alert alert-${type === 'error' ? 'danger' : type} position-fixed`;
            notification.style.cssText = 'top: 20px; right: 20px; z-index: 9999; min-width: 300px;';
            notification.innerHTML = `
                <div class="d-flex justify-content-between align-items-center">
                    <span>${message}</span>
                    <button type="button" class="btn-close" onclick="this.parentElement.parentElement.remove()"></button>
                </div>
            `;
            
            document.body.appendChild(notification);
            
            // Auto remove after 5 seconds
            setTimeout(() => {
                if (notification.parentElement) {
                    notification.remove();
                }
            }, 5000);
        }

        // Mobile responsiveness
        function toggleSidebar() {
            const sidebar = document.querySelector('.sidebar');
            sidebar.classList.toggle('show');
        }

        // Initialize app
        document.addEventListener('DOMContentLoaded', function() {
            // Add mobile menu button if needed
            if (window.innerWidth <= 768) {
                const navbar = document.querySelector('.top-navbar');
                if (navbar) {
                    const menuButton = document.createElement('button');
                    menuButton.className = 'btn btn-outline-secondary d-md-none';
                    menuButton.innerHTML = '<i class="fas fa-bars"></i>';
                    menuButton.onclick = toggleSidebar;
                    navbar.querySelector('.d-flex').insertBefore(menuButton, navbar.querySelector('.d-flex').firstChild);
                }
            }
            
            // Initialize charts if on dashboard
            if (currentPage === 'internDashboard') {
                initializeCharts();
            }
        });

        // Chart initialization (basic implementation)
        function initializeCharts() {
            // This would typically use a charting library like Chart.js
            // For now, we're using CSS-based charts as implemented in the HTML
        }

        // Add some interactive features
        document.addEventListener('click', function(e) {
            // Close mobile sidebar when clicking outside
            if (window.innerWidth <= 768 && !e.target.closest('.sidebar') && !e.target.closest('[onclick="toggleSidebar()"]')) {
                const sidebar = document.querySelector('.sidebar');
                if (sidebar && sidebar.classList.contains('show')) {
                    sidebar.classList.remove('show');
                }
            }
        });

        // Handle window resize
        window.addEventListener('resize', function() {
            if (window.innerWidth > 768) {
                const sidebar = document.querySelector('.sidebar');
                if (sidebar) {
                    sidebar.classList.remove('show');
                }
            }
        });
  