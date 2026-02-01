// script.js - JavaScript for TravelEase Website
// REGISTER FUNCTION
async function register() {
  const email = document.getElementById("regEmail").value;
  const password = document.getElementById("regPassword").value;

  if (!email || !password) {
    alert("Please fill all fields");
    return;
  }

  const response = await fetch("http://localhost:3000/register", {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify({ email, password })
  });

  const data = await response.json();
  alert(data.message);

  if (data.message === "User registered successfully") {
    window.location.href = "index.html"; // redirect to login
  }
}

// LOGIN FUNCTION
async function login() {
  const email = document.getElementById("email").value;
  const password = document.getElementById("password").value;

  if (!email || !password) {
    alert("Please fill all fields");
    return;
  }

  const response = await fetch("http://localhost:3000/login", {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify({ email, password })
  });

  const data = await response.json();
  alert(data.message);

  if (data.message === "Login successful") {
    alert("Welcome! Login Success");
    // window.location.href = "dashboard.html"; (optional)
  }
}


// Mobile Menu Toggle
const mobileMenuBtn = document.getElementById('mobileMenuBtn');
const mobileNav = document.getElementById('mobileNav');

if (mobileMenuBtn && mobileNav) {
    mobileMenuBtn.addEventListener('click', () => {
        mobileNav.classList.toggle('active');
        const icon = mobileMenuBtn.querySelector('i');
        if (mobileNav.classList.contains('active')) {
            icon.classList.remove('fa-bars');
            icon.classList.add('fa-times');
        } else {
            icon.classList.remove('fa-times');
            icon.classList.add('fa-bars');
        }
    });
    
    // Close mobile menu when clicking outside
    document.addEventListener('click', (event) => {
        if (!mobileNav.contains(event.target) && !mobileMenuBtn.contains(event.target)) {
            mobileNav.classList.remove('active');
            const icon = mobileMenuBtn.querySelector('i');
            icon.classList.remove('fa-times');
            icon.classList.add('fa-bars');
        }
    });
}

// Tab Switching in Booking Widget
const tabButtons = document.querySelectorAll('.tab-btn');

if (tabButtons.length > 0) {
    tabButtons.forEach(button => {
        button.addEventListener('click', () => {
            // Remove active class from all tabs
            tabButtons.forEach(btn => btn.classList.remove('active'));
            // Add active class to clicked tab
            button.classList.add('active');
            
            // In a real application, you would change the form fields based on the selected tab
            // For now, we'll just update the form labels and placeholders
            updateFormForTab(button.textContent);
        });
    });
}

// Function to update form based on selected tab
function updateFormForTab(tabName) {
    const fromInput = document.getElementById('from');
    const toInput = document.getElementById('to');
    const departureLabel = document.querySelector('label[for="departure"]');
    const returnLabel = document.querySelector('label[for="return"]');
    const returnInput = document.getElementById('return');
    const tripTypeSelect = document.getElementById('trip-type');
    
    switch(tabName) {
        case 'Hotels':
            fromInput.placeholder = 'City, region, or hotel name';
            toInput.style.display = 'none';
            document.querySelector('label[for="to"]').style.display = 'none';
            departureLabel.textContent = 'Check-in';
            returnLabel.textContent = 'Check-out';
            tripTypeSelect.style.display = 'none';
            document.querySelector('label[for="trip-type"]').style.display = 'none';
            break;
        case 'Trains':
            fromInput.placeholder = 'Departure station';
            toInput.placeholder = 'Arrival station';
            toInput.style.display = 'block';
            document.querySelector('label[for="to"]').style.display = 'block';
            departureLabel.textContent = 'Departure date';
            returnLabel.textContent = 'Return date';
            tripTypeSelect.style.display = 'block';
            document.querySelector('label[for="trip-type"]').style.display = 'block';
            break;
        case 'Car Rental':
            fromInput.placeholder = 'Pick-up location';
            toInput.placeholder = 'Drop-off location';
            toInput.style.display = 'block';
            document.querySelector('label[for="to"]').style.display = 'block';
            departureLabel.textContent = 'Pick-up date';
            returnLabel.textContent = 'Drop-off date';
            tripTypeSelect.style.display = 'none';
            document.querySelector('label[for="trip-type"]').style.display = 'none';
            break;
        case 'Flight + Hotel':
            fromInput.placeholder = 'Departure city';
            toInput.placeholder = 'Destination city';
            toInput.style.display = 'block';
            document.querySelector('label[for="to"]').style.display = 'block';
            departureLabel.textContent = 'Departure';
            returnLabel.textContent = 'Return';
            tripTypeSelect.style.display = 'block';
            document.querySelector('label[for="trip-type"]').style.display = 'block';
            break;
        default: // Flights
            fromInput.placeholder = 'City or airport';
            toInput.placeholder = 'City or airport';
            toInput.style.display = 'block';
            document.querySelector('label[for="to"]').style.display = 'block';
            departureLabel.textContent = 'Departure';
            returnLabel.textContent = 'Return';
            tripTypeSelect.style.display = 'block';
            document.querySelector('label[for="trip-type"]').style.display = 'block';
            break;
    }
    
    console.log(`Switched to ${tabName} tab`);
}

// Set minimum date for departure to today
function initializeDateInputs() {
    const today = new Date();
    const tomorrow = new Date(today);
    tomorrow.setDate(tomorrow.getDate() + 1);
    
    const departureInput = document.getElementById('departure');
    const returnInput = document.getElementById('return');
    
    if (departureInput && returnInput) {
        // Format dates as YYYY-MM-DD
        const formatDate = (date) => {
            return date.toISOString().split('T')[0];
        };
        
        departureInput.min = formatDate(today);
        departureInput.value = formatDate(tomorrow);
        
        // Set return date to 7 days after departure
        const nextWeek = new Date(tomorrow);
        nextWeek.setDate(nextWeek.getDate() + 7);
        returnInput.min = formatDate(tomorrow);
        returnInput.value = formatDate(nextWeek);
        
        // Update return date minimum when departure changes
        departureInput.addEventListener('change', function() {
            returnInput.min = this.value;
            
            // If return date is before new departure date, update it
            if (returnInput.value < this.value) {
                const newReturnDate = new Date(this.value);
                newReturnDate.setDate(newReturnDate.getDate() + 7);
                returnInput.value = formatDate(newReturnDate);
            }
        });
    }
}

// Search button click handler
function initializeSearchButton() {
    const searchBtn = document.querySelector('.search-btn');
    
    if (searchBtn) {
        searchBtn.addEventListener('click', function() {
            const from = document.getElementById('from').value;
            const to = document.getElementById('to').value;
            const departure = document.getElementById('departure').value;
            const returnDate = document.getElementById('return').value;
            const passengers = document.getElementById('passengers').value;
            const tripType = document.getElementById('trip-type').value;
            const activeTab = document.querySelector('.tab-btn.active').textContent;
            
            if (!from) {
                alert('Please fill in the required fields');
                return;
            }
            
            // In a real application, this would submit the form or redirect to search results
            alert(`Searching for ${activeTab} ${tripType && activeTab === 'Flights' ? `(${tripType})` : ''} from ${from} ${to ? `to ${to}` : ''} departing ${departure}${returnDate && activeTab !== 'Hotels' ? ` and returning ${returnDate}` : ''} for ${passengers}.`);
        });
    }
}

// Initialize all functions when DOM is loaded
document.addEventListener('DOMContentLoaded', function() {
    initializeDateInputs();
    initializeSearchButton();
    
    // Add smooth scrolling for anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;
            
            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                window.scrollTo({
                    top: targetElement.offsetTop - 80,
                    behavior: 'smooth'
                });
            }
        });
    });
});