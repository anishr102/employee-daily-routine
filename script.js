// Mobile Navigation Toggle
const navToggle = document.querySelector('.nav-toggle');
const navMenu = document.querySelector('.nav-menu');

navToggle.addEventListener('click', () => {
    navToggle.classList.toggle('active');
    navMenu.classList.toggle('active');
});

// Smooth Scrolling for Navigation Links
document.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', (e) => {
        e.preventDefault();
        
        // Remove active class from all links
        document.querySelectorAll('.nav-link').forEach(l => l.classList.remove('active'));
        
        // Add active class to clicked link
        link.classList.add('active');
        
        // Close mobile menu
        navToggle.classList.remove('active');
        navMenu.classList.remove('active');
        
        // Smooth scroll to section
        const targetId = link.getAttribute('href');
        const targetSection = document.querySelector(targetId);
        
        if (targetSection) {
            const headerHeight = document.querySelector('.header').offsetHeight;
            const targetPosition = targetSection.offsetTop - headerHeight - 20;
            
            window.scrollTo({
                top: targetPosition,
                behavior: 'smooth'
            });
        }
    });
});

// Active Navigation Link on Scroll
window.addEventListener('scroll', () => {
    const sections = document.querySelectorAll('.section');
    const scrollPosition = window.scrollY + 100;
    
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.offsetHeight;
        const sectionId = section.getAttribute('id');
        
        if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
            document.querySelectorAll('.nav-link').forEach(link => {
                link.classList.remove('active');
                if (link.getAttribute('href') === `#${sectionId}`) {
                    link.classList.add('active');
                }
            });
        }
    });
});

// Calendar Navigation
const calendarBtns = document.querySelectorAll('.calendar-btn');
const calendarDays = document.querySelectorAll('.calendar-day:not(.empty)');

calendarBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        // This would typically change the calendar month
        // For demo purposes, we'll just add a visual effect
        const calendarWidget = document.querySelector('.calendar-widget');
        calendarWidget.style.transform = 'scale(0.98)';
        setTimeout(() => {
            calendarWidget.style.transform = 'scale(1)';
        }, 200);
    });
});

// Calendar Day Click Events
calendarDays.forEach(day => {
    day.addEventListener('click', () => {
        // Remove previous selection
        calendarDays.forEach(d => d.style.background = '');
        calendarDays.forEach(d => d.style.color = '');
        
        // Highlight selected day
        if (!day.classList.contains('has-event')) {
            day.style.background = 'var(--primary-color)';
            day.style.color = 'var(--white)';
        }
    });
});

// Resource Button Click Events
const resourceBtns = document.querySelectorAll('.resource-btn');

resourceBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        const resourceCard = btn.closest('.resource-card');
        const resourceTitle = resourceCard.querySelector('h3').textContent;
        
        // Create a simple notification
        showNotification(`Opening ${resourceTitle}...`);
        
        // Simulate loading effect
        btn.textContent = 'Loading...';
        btn.disabled = true;
        
        setTimeout(() => {
            btn.textContent = 'Access Resource';
            btn.disabled = false;
            showNotification(`${resourceTitle} is ready!`);
        }, 1500);
    });
});

// Assignment Priority Actions
const assignmentItems = document.querySelectorAll('.assignment-item');

assignmentItems.forEach(item => {
    item.addEventListener('click', () => {
        const assignmentTitle = item.querySelector('h3').textContent;
        showNotification(`Viewing: ${assignmentTitle}`);
    });
});

// Progress Bar Animation on Scroll
const observerOptions = {
    threshold: 0.5,
    rootMargin: '0px'
};

const progressObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            const progressFills = entry.target.querySelectorAll('.progress-fill');
            progressFills.forEach(fill => {
                const width = fill.style.width;
                fill.style.width = '0%';
                setTimeout(() => {
                    fill.style.width = width;
                }, 300);
            });
        }
    });
}, observerOptions);

document.querySelectorAll('.course-card').forEach(card => {
    progressObserver.observe(card);
});

// Stat Counter Animation
const statNumbers = document.querySelectorAll('.stat-number');
const statObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            const target = entry.target;
            const finalNumber = parseInt(target.textContent);
            let currentNumber = 0;
            const increment = finalNumber / 50;
            
            const counter = setInterval(() => {
                currentNumber += increment;
                if (currentNumber >= finalNumber) {
                    target.textContent = finalNumber;
                    clearInterval(counter);
                } else {
                    target.textContent = Math.floor(currentNumber);
                }
            }, 30);
            
            statObserver.unobserve(target);
        }
    });
}, observerOptions);

statNumbers.forEach(stat => {
    statObserver.observe(stat);
});

// Notification System
function showNotification(message) {
    // Remove existing notification if any
    const existingNotification = document.querySelector('.notification');
    if (existingNotification) {
        existingNotification.remove();
    }
    
    // Create notification element
    const notification = document.createElement('div');
    notification.className = 'notification';
    notification.textContent = message;
    
    // Add styles
    notification.style.cssText = `
        position: fixed;
        top: 100px;
        right: 20px;
        background: var(--primary-color);
        color: white;
        padding: 1rem 1.5rem;
        border-radius: 8px;
        box-shadow: var(--shadow-hover);
        z-index: 1001;
        transform: translateX(100%);
        transition: transform 0.3s ease;
        max-width: 300px;
    `;
    
    document.body.appendChild(notification);
    
    // Animate in
    setTimeout(() => {
        notification.style.transform = 'translateX(0)';
    }, 100);
    
    // Remove after 3 seconds
    setTimeout(() => {
        notification.style.transform = 'translateX(100%)';
        setTimeout(() => {
            notification.remove();
        }, 300);
    }, 3000);
}

// Search Functionality (if needed in future)
function addSearchFunctionality() {
    // This could be expanded to add a search bar
    const searchInput = document.createElement('input');
    searchInput.type = 'text';
    searchInput.placeholder = 'Search assignments, courses, resources...';
    searchInput.style.cssText = `
        padding: 0.8rem 1rem;
        border: 1px solid var(--border-color);
        border-radius: 25px;
        width: 300px;
        font-size: 1rem;
        margin-left: auto;
        margin-right: 2rem;
    `;
    
    const navContainer = document.querySelector('.nav-container');
    navContainer.appendChild(searchInput);
    
    searchInput.addEventListener('input', (e) => {
        const searchTerm = e.target.value.toLowerCase();
        // Implement search logic here
        console.log('Searching for:', searchTerm);
    });
}

// Theme Toggle (optional feature)
function addThemeToggle() {
    const themeToggle = document.createElement('button');
    themeToggle.innerHTML = '<i class="fas fa-moon"></i>';
    themeToggle.style.cssText = `
        background: none;
        border: none;
        font-size: 1.2rem;
        cursor: pointer;
        color: var(--text-color);
        margin-left: 1rem;
    `;
    
    const navContainer = document.querySelector('.nav-container');
    navContainer.appendChild(themeToggle);
    
    let isDarkMode = false;
    
    themeToggle.addEventListener('click', () => {
        isDarkMode = !isDarkMode;
        
        if (isDarkMode) {
            document.documentElement.style.setProperty('--bg-color', '#1a1a1a');
            document.documentElement.style.setProperty('--text-color', '#ffffff');
            document.documentElement.style.setProperty('--text-light', '#cccccc');
            document.documentElement.style.setProperty('--white', '#2d2d2d');
            document.documentElement.style.setProperty('--border-color', '#404040');
            themeToggle.innerHTML = '<i class="fas fa-sun"></i>';
        } else {
            document.documentElement.style.setProperty('--bg-color', '#f8f9fa');
            document.documentElement.style.setProperty('--text-color', '#333');
            document.documentElement.style.setProperty('--text-light', '#666');
            document.documentElement.style.setProperty('--white', '#ffffff');
            document.documentElement.style.setProperty('--border-color', '#e0e0e0');
            themeToggle.innerHTML = '<i class="fas fa-moon"></i>';
        }
    });
}

// Initialize on page load
document.addEventListener('DOMContentLoaded', () => {
    // Add smooth scroll behavior
    document.documentElement.style.scrollBehavior = 'smooth';
    
    // Set initial active nav link based on scroll position
    const initialSection = document.querySelector('.section');
    if (initialSection) {
        const sectionId = initialSection.getAttribute('id');
        const initialLink = document.querySelector(`.nav-link[href="#${sectionId}"]`);
        if (initialLink) {
            initialLink.classList.add('active');
        }
    }
    
    // Optional: Uncomment to enable search functionality
    // addSearchFunctionality();
    
    // Optional: Uncomment to enable theme toggle
    // addThemeToggle();
});

// Print functionality
function printPage() {
    window.print();
}

// Keyboard shortcuts
document.addEventListener('keydown', (e) => {
    // Ctrl/Cmd + P for print
    if ((e.ctrlKey || e.metaKey) && e.key === 'p') {
        e.preventDefault();
        printPage();
    }
    
    // Escape to close mobile menu
    if (e.key === 'Escape') {
        navToggle.classList.remove('active');
        navMenu.classList.remove('active');
    }
});

// Performance optimization: Debounce scroll events
function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

// Apply debounce to scroll event
const debouncedScroll = debounce(() => {
    // Scroll-based animations can go here
}, 10);

window.addEventListener('scroll', debouncedScroll);
