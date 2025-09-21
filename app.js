// Sample data from the application
const sampleData = {
    "sampleFarmers": [
        {
            "id": 1,
            "name": "राम कुमार",
            "phone": "+91-9876543210",
            "location": "Haryana",
            "farmSize": "2.5 acres",
            "crops": ["Wheat", "Rice"],
            "soilType": "Loamy"
        },
        {
            "id": 2,
            "name": "Suresh Patel",
            "phone": "+91-9876543211",
            "location": "Gujarat",
            "farmSize": "1.8 acres",
            "crops": ["Cotton", "Groundnut"],
            "soilType": "Black Cotton"
        }
    ],
    "sensorData": {
        "soilMoisture": {
            "current": 45,
            "optimal": "40-60",
            "status": "good",
            "history": [42, 38, 45, 52, 48, 45, 43]
        },
        "lightIntensity": {
            "current": 850,
            "unit": "lux",
            "status": "adequate",
            "history": [780, 820, 850, 900, 875, 850, 830]
        },
        "temperature": {
            "current": 28,
            "unit": "°C",
            "status": "optimal",
            "history": [26, 27, 28, 30, 29, 28, 27]
        },
        "humidity": {
            "current": 65,
            "unit": "%",
            "status": "good",
            "history": [62, 60, 65, 68, 70, 65, 63]
        }
    },
    "advisories": [
        {
            "type": "irrigation",
            "crop": "Wheat",
            "recommendation": "Water your wheat crop early morning (5-7 AM) with 25mm water. Current soil moisture is adequate but monitor daily.",
            "priority": "medium",
            "date": "2025-09-14"
        },
        {
            "type": "fertilization",
            "crop": "Rice",
            "recommendation": "Apply Urea (46% N) at 50 kg/acre during tillering stage. Split application recommended.",
            "priority": "high",
            "date": "2025-09-15"
        },
        {
            "type": "pest",
            "crop": "Cotton",
            "recommendation": "Monitor for bollworm activity. Use pheromone traps and neem-based pesticides if infestation detected.",
            "priority": "high",
            "date": "2025-09-13"
        }
    ],
    "weatherData": {
        "temperature": "29°C",
        "humidity": "68%",
        "windSpeed": "12 km/h",
        "rainfall": "5mm (last 24h)",
        "forecast": "Partly cloudy with chance of light rain"
    },
    "languages": [
        {"code": "en", "name": "English"},
        {"code": "hi", "name": "हिंदी"},
        {"code": "gu", "name": "ગુજરાતી"},
        {"code": "pa", "name": "ਪੰਜਾਬੀ"},
        {"code": "mr", "name": "मराठी"}
    ],
    "cropTypes": ["Wheat", "Rice", "Cotton", "Sugarcane", "Soybean", "Groundnut", "Maize", "Barley", "Vegetables"],
    "soilTypes": ["Loamy", "Clay", "Sandy", "Black Cotton", "Red", "Alluvial", "Laterite"],
    "forumPosts": [
        {
            "title": "Best irrigation practices for cotton",
            "author": "Farmer_123",
            "replies": 8,
            "lastActivity": "2 hours ago"
        },
        {
            "title": "Pest control in wheat crop",
            "author": "AgriExpert",
            "replies": 12,
            "lastActivity": "5 hours ago"
        }
    ]
};

// Global state management
let currentUser = null;
let currentLanguage = 'en';
let registrationStep = 1;
let selectedRating = 0;

// Language translations
const translations = {
    en: {
        'Smart Crop Advisory': 'Smart Crop Advisory',
        'Home': 'Home',
        'Register': 'Register',
        'Login': 'Login',
        'Dashboard': 'Dashboard',
        'About': 'About',
        'Contact': 'Contact',
        'Welcome': 'Welcome',
        'Logout': 'Logout'
    },
    hi: {
        'Smart Crop Advisory': 'स्मार्ट फसल सलाहकार',
        'Home': 'होम',
        'Register': 'रजिस्टर',
        'Login': 'लॉगिन',
        'Dashboard': 'डैशबोर्ड',
        'About': 'हमारे बारे में',
        'Contact': 'संपर्क',
        'Welcome': 'स्वागत है',
        'Logout': 'लॉगआउट'
    },
    gu: {
        'Smart Crop Advisory': 'સ્માર્ટ પાક સલાહકાર',
        'Home': 'મુખ્ય',
        'Register': 'નોંધણી',
        'Login': 'લૉગિન',
        'Dashboard': 'ડૅશબોર્ડ',
        'About': 'અમારા વિશે',
        'Contact': 'સંપર્ક',
        'Welcome': 'સ્વાગત છે',
        'Logout': 'લૉગઆઉટ'
    }
};

// Initialize application
document.addEventListener('DOMContentLoaded', function() {
    initializeApp();
    setupEventListeners();
    setupNavigation();
    setupLanguageSwitcher();
    showPage('home');
});

function initializeApp() {
    // Initialize charts placeholder
    window.charts = {};
    
    // Show home page by default
    const pages = document.querySelectorAll('.page');
    pages.forEach(page => {
        page.style.display = 'none';
        page.classList.remove('active');
    });
    
    const homePage = document.getElementById('home');
    if (homePage) {
        homePage.style.display = 'block';
        homePage.classList.add('active');
    }
    
    // Load sample sensor data
    updateSensorData();
    loadAdvisories();
    loadForumPosts();
}

function setupEventListeners() {
    // Registration form
    const registrationForm = document.getElementById('registrationForm');
    if (registrationForm) {
        registrationForm.addEventListener('submit', handleRegistration);
    }

    // Login form
    const loginForm = document.getElementById('loginForm');
    if (loginForm) {
        loginForm.addEventListener('submit', handleLogin);
    }

    // Feedback form
    const feedbackForm = document.getElementById('feedbackForm');
    if (feedbackForm) {
        feedbackForm.addEventListener('submit', handleFeedback);
    }

    // Rating system
    setupRatingSystem();

    // Advisory filters
    const advisoryFilters = document.querySelectorAll('.advisory-filter');
    advisoryFilters.forEach(filter => {
        filter.addEventListener('change', filterAdvisories);
    });

    // Logout button
    const logoutBtn = document.getElementById('logoutBtn');
    if (logoutBtn) {
        logoutBtn.addEventListener('click', handleLogout);
    }
}

function setupNavigation() {
    // Handle navigation clicks
    document.addEventListener('click', function(e) {
        const link = e.target.closest('a[href^="#"]');
        if (link) {
            e.preventDefault();
            const targetPage = link.getAttribute('href').substring(1);
            
            // Check if user needs to be logged in
            const protectedPages = ['dashboard', 'advisory', 'sensordata', 'feedback', 'forum', 'profile'];
            if (protectedPages.includes(targetPage) && !currentUser) {
                showNotification('Please login to access this page', 'warning');
                showPage('login');
                return;
            }
            
            showPage(targetPage);
        }
    });
}

function setupLanguageSwitcher() {
    const languageSelector = document.getElementById('languageSelector');
    if (languageSelector) {
        languageSelector.addEventListener('change', function() {
            currentLanguage = this.value;
            updateLanguage();
        });
    }
}

function showPage(pageId) {
    // Hide all pages
    const pages = document.querySelectorAll('.page');
    pages.forEach(page => {
        page.style.display = 'none';
        page.classList.remove('active');
    });

    // Show target page
    const targetPage = document.getElementById(pageId);
    if (targetPage) {
        targetPage.style.display = 'block';
        setTimeout(() => {
            targetPage.classList.add('active');
        }, 10);

        // Initialize page-specific content
        if (pageId === 'dashboard') {
            initializeDashboard();
        } else if (pageId === 'sensordata') {
            initializeSensorCharts();
        } else if (pageId === 'advisory') {
            loadAdvisories();
        } else if (pageId === 'forum') {
            loadForumPosts();
        }

        // Update URL hash
        window.history.pushState({}, '', `#${pageId}`);
    }
}

// Registration functionality
function nextStep() {
    const currentStepElement = document.getElementById(`step${registrationStep}`);
    const inputs = currentStepElement.querySelectorAll('input[required], select[required]');
    let isValid = true;

    // Validate current step
    inputs.forEach(input => {
        if (!input.value.trim()) {
            input.classList.add('is-invalid');
            isValid = false;
        } else {
            input.classList.remove('is-invalid');
        }
    });

    if (!isValid) {
        showNotification('Please fill in all required fields', 'error');
        return;
    }

    // Hide current step
    currentStepElement.style.display = 'none';

    // Show next step
    registrationStep++;
    document.getElementById(`step${registrationStep}`).style.display = 'block';

    // Update progress bar
    const progress = (registrationStep / 3) * 100;
    document.getElementById('registrationProgress').style.width = progress + '%';
}

function prevStep() {
    // Hide current step
    document.getElementById(`step${registrationStep}`).style.display = 'none';

    // Show previous step
    registrationStep--;
    document.getElementById(`step${registrationStep}`).style.display = 'block';

    // Update progress bar
    const progress = (registrationStep / 3) * 100;
    document.getElementById('registrationProgress').style.width = progress + '%';
}

function handleRegistration(e) {
    e.preventDefault();
    
    // Collect form data
    const formData = {
        fullName: document.getElementById('fullName').value,
        phone: document.getElementById('phone').value,
        email: document.getElementById('email').value,
        state: document.getElementById('state').value,
        address: document.getElementById('address').value,
        farmSize: document.getElementById('farmSize').value,
        soilType: document.getElementById('soilType').value,
        crops: Array.from(document.getElementById('crops').selectedOptions).map(opt => opt.value),
        deviceId: document.getElementById('deviceId').value,
        password: document.getElementById('password').value
    };

    // Simulate registration
    showNotification('Registration successful! Please login to continue.', 'success');
    
    // Reset form and redirect to login
    e.target.reset();
    registrationStep = 1;
    document.getElementById('registrationProgress').style.width = '33%';
    document.getElementById('step2').style.display = 'none';
    document.getElementById('step3').style.display = 'none';
    document.getElementById('step1').style.display = 'block';
    
    setTimeout(() => {
        showPage('login');
    }, 2000);
}

function handleLogin(e) {
    e.preventDefault();
    
    const username = document.getElementById('loginUsername').value;
    const password = document.getElementById('loginPassword').value;
    
    // Simple validation - in real app this would be server-side
    if (username && password) {
        // Use sample farmer data
        currentUser = sampleData.sampleFarmers[0];
        
        // Update UI
        document.getElementById('userName').textContent = currentUser.name;
        document.getElementById('userWelcome').style.display = 'inline';
        document.getElementById('logoutBtn').style.display = 'inline-block';
        document.getElementById('dashboard-nav').style.display = 'block';
        
        showNotification(`Welcome back, ${currentUser.name}!`, 'success');
        showPage('dashboard');
    } else {
        showNotification('Please enter valid credentials', 'error');
    }
}

function handleLogout() {
    currentUser = null;
    document.getElementById('userWelcome').style.display = 'none';
    document.getElementById('logoutBtn').style.display = 'none';
    document.getElementById('dashboard-nav').style.display = 'none';
    
    showNotification('Logged out successfully', 'success');
    showPage('home');
}

// Dashboard functionality
function initializeDashboard() {
    if (!currentUser) return;
    
    updateSensorData();
    loadRecentAdvisories();
}

function updateSensorData() {
    const sensorData = sampleData.sensorData;
    
    // Update sensor cards
    document.getElementById('soilMoisture').textContent = sensorData.soilMoisture.current + '%';
    document.getElementById('lightIntensity').textContent = sensorData.lightIntensity.current + ' ' + sensorData.lightIntensity.unit;
    document.getElementById('temperature').textContent = sensorData.temperature.current + sensorData.temperature.unit;
    document.getElementById('humidity').textContent = sensorData.humidity.current + sensorData.humidity.unit;
}

function loadRecentAdvisories() {
    const advisoryList = document.getElementById('advisoryList');
    if (!advisoryList) return;
    
    const advisories = sampleData.advisories.slice(0, 3); // Show only recent 3
    
    advisoryList.innerHTML = advisories.map(advisory => `
        <div class="advisory-item priority-${advisory.priority} d-flex align-items-start mb-3">
            <div class="advisory-icon ${advisory.type}">
                <i class="bi bi-${getAdvisoryIcon(advisory.type)}"></i>
            </div>
            <div class="flex-grow-1">
                <h6 class="mb-1">${advisory.crop} - ${capitalizeFirst(advisory.type)}</h6>
                <p class="mb-1 text-muted">${advisory.recommendation}</p>
                <small class="text-secondary">${formatDate(advisory.date)}</small>
            </div>
            <span class="badge bg-${getPriorityColor(advisory.priority)}">${advisory.priority}</span>
        </div>
    `).join('');
}

function loadAdvisories() {
    const advisoryDetails = document.getElementById('advisoryDetails');
    if (!advisoryDetails) return;
    
    const advisories = sampleData.advisories;
    
    advisoryDetails.innerHTML = advisories.map(advisory => `
        <div class="card mb-4 advisory-item priority-${advisory.priority}" data-category="${advisory.type}">
            <div class="card-body">
                <div class="d-flex align-items-start">
                    <div class="advisory-icon ${advisory.type}">
                        <i class="bi bi-${getAdvisoryIcon(advisory.type)}"></i>
                    </div>
                    <div class="flex-grow-1">
                        <div class="d-flex justify-content-between align-items-start mb-2">
                            <h5 class="card-title mb-0">${advisory.crop} - ${capitalizeFirst(advisory.type)} Advisory</h5>
                            <span class="badge bg-${getPriorityColor(advisory.priority)}">${advisory.priority} priority</span>
                        </div>
                        <p class="card-text">${advisory.recommendation}</p>
                        <div class="d-flex justify-content-between align-items-center">
                            <small class="text-muted">Date: ${formatDate(advisory.date)}</small>
                            <div>
                                <button class="btn btn-sm btn-outline-primary me-2">
                                    <i class="bi bi-download"></i> Download
                                </button>
                                <button class="btn btn-sm btn-outline-secondary">
                                    <i class="bi bi-printer"></i> Print
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    `).join('');
}

function filterAdvisories() {
    const checkedFilters = Array.from(document.querySelectorAll('.advisory-filter:checked')).map(cb => cb.value);
    const advisoryCards = document.querySelectorAll('.advisory-item[data-category]');
    
    advisoryCards.forEach(card => {
        const category = card.getAttribute('data-category');
        if (checkedFilters.includes(category)) {
            card.style.display = 'block';
        } else {
            card.style.display = 'none';
        }
    });
}

// Sensor data charts
function initializeSensorCharts() {
    // Destroy existing charts
    Object.values(window.charts).forEach(chart => {
        if (chart) chart.destroy();
    });

    const sensorData = sampleData.sensorData;
    const chartColors = ['#1FB8CD', '#FFC185', '#B4413C', '#ECEBD5', '#5D878F', '#DB4545', '#D2BA4C'];

    // Soil Moisture Chart
    const moistureCtx = document.getElementById('moistureChart');
    if (moistureCtx) {
        window.charts.moisture = new Chart(moistureCtx, {
            type: 'line',
            data: {
                labels: ['Day 1', 'Day 2', 'Day 3', 'Day 4', 'Day 5', 'Day 6', 'Day 7'],
                datasets: [{
                    label: 'Soil Moisture (%)',
                    data: sensorData.soilMoisture.history,
                    borderColor: chartColors[0],
                    backgroundColor: chartColors[0] + '20',
                    fill: true,
                    tension: 0.4
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                scales: {
                    y: {
                        beginAtZero: true,
                        max: 100
                    }
                }
            }
        });
    }

    // Temperature Chart
    const tempCtx = document.getElementById('temperatureChart');
    if (tempCtx) {
        window.charts.temperature = new Chart(tempCtx, {
            type: 'line',
            data: {
                labels: ['Day 1', 'Day 2', 'Day 3', 'Day 4', 'Day 5', 'Day 6', 'Day 7'],
                datasets: [{
                    label: 'Temperature (°C)',
                    data: sensorData.temperature.history,
                    borderColor: chartColors[2],
                    backgroundColor: chartColors[2] + '20',
                    fill: true,
                    tension: 0.4
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false
            }
        });
    }

    // Light Intensity Chart
    const lightCtx = document.getElementById('lightChart');
    if (lightCtx) {
        window.charts.light = new Chart(lightCtx, {
            type: 'bar',
            data: {
                labels: ['Day 1', 'Day 2', 'Day 3', 'Day 4', 'Day 5', 'Day 6', 'Day 7'],
                datasets: [{
                    label: 'Light Intensity (lux)',
                    data: sensorData.lightIntensity.history,
                    backgroundColor: chartColors[1],
                    borderColor: chartColors[1],
                    borderWidth: 1
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                scales: {
                    y: {
                        beginAtZero: true
                    }
                }
            }
        });
    }
}

// Rating system
function setupRatingSystem() {
    const ratingStars = document.querySelectorAll('.rating-star');
    
    ratingStars.forEach((star, index) => {
        star.addEventListener('click', function() {
            selectedRating = parseInt(this.getAttribute('data-rating'));
            document.getElementById('rating').value = selectedRating;
            
            // Update visual feedback
            ratingStars.forEach((s, i) => {
                if (i < selectedRating) {
                    s.classList.remove('bi-star');
                    s.classList.add('bi-star-fill', 'active');
                } else {
                    s.classList.remove('bi-star-fill', 'active');
                    s.classList.add('bi-star');
                }
            });
        });

        star.addEventListener('mouseenter', function() {
            const hoverRating = parseInt(this.getAttribute('data-rating'));
            ratingStars.forEach((s, i) => {
                if (i < hoverRating) {
                    s.classList.add('active');
                } else {
                    s.classList.remove('active');
                }
            });
        });
    });

    // Reset on mouse leave
    const ratingContainer = document.querySelector('.rating-container');
    if (ratingContainer) {
        ratingContainer.addEventListener('mouseleave', function() {
            ratingStars.forEach((s, i) => {
                if (i < selectedRating) {
                    s.classList.add('active');
                } else {
                    s.classList.remove('active');
                }
            });
        });
    }
}

function handleFeedback(e) {
    e.preventDefault();
    
    if (selectedRating === 0) {
        showNotification('Please select a rating', 'warning');
        return;
    }
    
    const feedbackData = {
        rating: selectedRating,
        category: document.getElementById('feedbackCategory').value,
        comments: document.getElementById('feedbackComments').value,
        shareStory: document.getElementById('shareStory').checked
    };
    
    showNotification('Thank you for your feedback!', 'success');
    e.target.reset();
    selectedRating = 0;
    
    // Reset rating stars
    document.querySelectorAll('.rating-star').forEach(star => {
        star.classList.remove('bi-star-fill', 'active');
        star.classList.add('bi-star');
    });
}

// Forum functionality
function loadForumPosts() {
    const forumPostsContainer = document.getElementById('forumPosts');
    if (!forumPostsContainer) return;
    
    const posts = sampleData.forumPosts;
    
    forumPostsContainer.innerHTML = posts.map(post => `
        <div class="card mb-3">
            <div class="card-body">
                <div class="d-flex justify-content-between align-items-start">
                    <div>
                        <h5 class="card-title">${post.title}</h5>
                        <p class="card-text text-muted">by ${post.author}</p>
                    </div>
                    <div class="text-end">
                        <small class="text-muted">${post.lastActivity}</small>
                        <br>
                        <span class="badge bg-primary">${post.replies} replies</span>
                    </div>
                </div>
                <div class="mt-3">
                    <button class="btn btn-sm btn-outline-primary">View Discussion</button>
                    <button class="btn btn-sm btn-outline-secondary">Reply</button>
                </div>
            </div>
        </div>
    `).join('');
}

function submitNewPost() {
    const title = document.getElementById('postTitle').value;
    const category = document.getElementById('postCategory').value;
    const content = document.getElementById('postContent').value;
    
    if (!title || !category || !content) {
        showNotification('Please fill in all fields', 'warning');
        return;
    }
    
    showNotification('Post created successfully!', 'success');
    
    // Close modal
    const modal = bootstrap.Modal.getInstance(document.getElementById('newPostModal'));
    if (modal) modal.hide();
    
    // Reset form
    document.getElementById('newPostForm').reset();
    
    // Reload forum posts (would add new post in real application)
    loadForumPosts();
}

// Language switching
function updateLanguage() {
    document.documentElement.lang = currentLanguage;
    
    // Update all translatable elements
    document.querySelectorAll('[data-en]').forEach(element => {
        const key = element.getAttribute(`data-${currentLanguage}`);
        if (key) {
            if (element.tagName === 'INPUT' && element.type === 'submit') {
                element.value = key;
            } else {
                element.textContent = key;
            }
        }
    });
}

// Utility functions
function showNotification(message, type = 'info') {
    // Remove existing notifications
    const existingNotifications = document.querySelectorAll('.notification');
    existingNotifications.forEach(notification => notification.remove());
    
    const notification = document.createElement('div');
    notification.className = `notification ${type}`;
    notification.innerHTML = `
        <div class="d-flex justify-content-between align-items-center">
            <span>${message}</span>
            <button type="button" class="btn-close btn-close-white" onclick="this.parentElement.parentElement.remove()"></button>
        </div>
    `;
    
    document.body.appendChild(notification);
    
    // Show notification
    setTimeout(() => notification.classList.add('show'), 100);
    
    // Auto remove after 5 seconds
    setTimeout(() => {
        notification.classList.remove('show');
        setTimeout(() => notification.remove(), 300);
    }, 5000);
}

function getAdvisoryIcon(type) {
    const icons = {
        irrigation: 'droplet-fill',
        fertilization: 'flower2',
        pest: 'bug-fill'
    };
    return icons[type] || 'info-circle-fill';
}

function getPriorityColor(priority) {
    const colors = {
        high: 'danger',
        medium: 'warning',
        low: 'success'
    };
    return colors[priority] || 'info';
}

function capitalizeFirst(str) {
    return str.charAt(0).toUpperCase() + str.slice(1);
}

function formatDate(dateString) {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', { 
        year: 'numeric', 
        month: 'short', 
        day: 'numeric' 
    });
}

// Handle browser navigation
window.addEventListener('popstate', function(e) {
    const page = window.location.hash.substring(1) || 'home';
    showPage(page);
});

// Initialize page based on URL hash
window.addEventListener('load', function() {
    const page = window.location.hash.substring(1) || 'home';
    showPage(page);
});

// Mobile responsive behavior
function handleResize() {
    if (window.innerWidth < 768) {
        // Mobile-specific adjustments
        const navbar = document.querySelector('.navbar-collapse');
        if (navbar && navbar.classList.contains('show')) {
            const bsCollapse = bootstrap.Collapse.getInstance(navbar);
            if (bsCollapse) bsCollapse.hide();
        }
    }
    
    // Resize charts
    Object.values(window.charts).forEach(chart => {
        if (chart && chart.resize) {
            chart.resize();
        }
    });
}

window.addEventListener('resize', handleResize);

// PWA-like features
if ('serviceWorker' in navigator) {
    window.addEventListener('load', function() {
        // This would register a service worker in a real PWA
        console.log('PWA features would be initialized here');
    });
}

// Simulate real-time sensor data updates
function simulateRealTimeUpdates() {
    if (!currentUser) return;
    
    setInterval(() => {
        // Simulate small changes in sensor values
        const moisture = sampleData.sensorData.soilMoisture.current + (Math.random() - 0.5) * 2;
        const temp = sampleData.sensorData.temperature.current + (Math.random() - 0.5) * 1;
        const light = sampleData.sensorData.lightIntensity.current + (Math.random() - 0.5) * 50;
        const humidity = sampleData.sensorData.humidity.current + (Math.random() - 0.5) * 2;
        
        // Update values
        sampleData.sensorData.soilMoisture.current = Math.max(0, Math.min(100, moisture));
        sampleData.sensorData.temperature.current = Math.max(0, Math.min(50, temp));
        sampleData.sensorData.lightIntensity.current = Math.max(0, Math.min(1200, light));
        sampleData.sensorData.humidity.current = Math.max(0, Math.min(100, humidity));
        
        // Update display if on dashboard
        if (document.getElementById('dashboard').classList.contains('active')) {
            updateSensorData();
        }
    }, 30000); // Update every 30 seconds
}

// Start real-time simulation when user logs in
document.addEventListener('userLoggedIn', simulateRealTimeUpdates);

// Form validation helpers
function validateEmail(email) {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(email);
}

function validatePhone(phone) {
    const re = /^[\+]?[1-9][\d]{0,15}$/;
    return re.test(phone.replace(/\s/g, ''));
}

// Add custom validation styles
document.addEventListener('input', function(e) {
    if (e.target.type === 'email') {
        if (e.target.value && !validateEmail(e.target.value)) {
            e.target.classList.add('is-invalid');
        } else {
            e.target.classList.remove('is-invalid');
        }
    }
    
    if (e.target.type === 'tel') {
        if (e.target.value && !validatePhone(e.target.value)) {
            e.target.classList.add('is-invalid');
        } else {
            e.target.classList.remove('is-invalid');
        }
    }
});

// Initialize tooltips and popovers if Bootstrap JS is loaded
document.addEventListener('DOMContentLoaded', function() {
    // Initialize Bootstrap tooltips
    const tooltipTriggerList = document.querySelectorAll('[data-bs-toggle="tooltip"]');
    const tooltipList = [...tooltipTriggerList].map(tooltipTriggerEl => new bootstrap.Tooltip(tooltipTriggerEl));
    
    // Initialize Bootstrap popovers
    const popoverTriggerList = document.querySelectorAll('[data-bs-toggle="popover"]');
    const popoverList = [...popoverTriggerList].map(popoverTriggerEl => new bootstrap.Popover(popoverTriggerEl));
});

// Accessibility improvements
document.addEventListener('keydown', function(e) {
    // ESC key closes modals and notifications
    if (e.key === 'Escape') {
        const notifications = document.querySelectorAll('.notification.show');
        notifications.forEach(notification => notification.remove());
    }
});

// Focus management for better accessibility
function manageFocus() {
    const focusableElements = 'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])';
    const modal = document.querySelector('.modal.show');
    
    if (modal) {
        const focusableContent = modal.querySelectorAll(focusableElements);
        const firstFocusable = focusableContent[0];
        const lastFocusable = focusableContent[focusableContent.length - 1];
        
        // Focus first element
        if (firstFocusable) firstFocusable.focus();
        
        // Trap focus
        modal.addEventListener('keydown', function(e) {
            if (e.key === 'Tab') {
                if (e.shiftKey) {
                    if (document.activeElement === firstFocusable) {
                        lastFocusable.focus();
                        e.preventDefault();
                    }
                } else {
                    if (document.activeElement === lastFocusable) {
                        firstFocusable.focus();
                        e.preventDefault();
                    }
                }
            }
        });
    }
}

// Call focus management when modals are shown
document.addEventListener('shown.bs.modal', manageFocus);