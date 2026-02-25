// FlightCompare - Main JavaScript

// Demo Flight Data (Will be replaced with API data later)
const flightDatabase = {
    'DEL-BOM': [
        {
            id: 1,
            airline: 'IndiGo',
            airlineCode: '6E',
            flightNumber: '6E-2045',
            from: 'DEL',
            fromCity: 'Delhi',
            fromAirport: 'Indira Gandhi International',
            to: 'BOM',
            toCity: 'Mumbai',
            toAirport: 'Chhatrapati Shivaji Intl',
            departureTime: '06:00',
            arrivalTime: '08:30',
            duration: '2h 30m',
            stops: 'Non-Stop',
            class: 'Economy',
            baseFare: 3800,
            taxes: 700,
            totalPrice: 4500,
            checkInBaggage: '15 kg',
            cabinBaggage: '7 kg',
            meal: 'Paid',
            refundable: 'No',
            seats: 32,
            aircraft: 'Airbus A320'
        },
        {
            id: 2,
            airline: 'Air India',
            airlineCode: 'AI',
            flightNumber: 'AI-501',
            from: 'DEL',
            fromCity: 'Delhi',
            fromAirport: 'Indira Gandhi International',
            to: 'BOM',
            toCity: 'Mumbai',
            toAirport: 'Chhatrapati Shivaji Intl',
            departureTime: '07:15',
            arrivalTime: '09:45',
            duration: '2h 30m',
            stops: 'Non-Stop',
            class: 'Economy',
            baseFare: 4400,
            taxes: 800,
            totalPrice: 5200,
            checkInBaggage: '25 kg',
            cabinBaggage: '7 kg',
            meal: 'Complimentary',
            refundable: 'Yes',
            seats: 28,
            aircraft: 'Boeing 787'
        },
        {
            id: 3,
            airline: 'SpiceJet',
            airlineCode: 'SG',
            flightNumber: 'SG-8755',
            from: 'DEL',
            fromCity: 'Delhi',
            fromAirport: 'Indira Gandhi International',
            to: 'BOM',
            toCity: 'Mumbai',
            toAirport: 'Chhatrapati Shivaji Intl',
            departureTime: '08:00',
            arrivalTime: '10:20',
            duration: '2h 20m',
            stops: 'Non-Stop',
            class: 'Economy',
            baseFare: 4000,
            taxes: 800,
            totalPrice: 4800,
            checkInBaggage: '15 kg',
            cabinBaggage: '7 kg',
            meal: 'Paid',
            refundable: 'No',
            seats: 25,
            aircraft: 'Boeing 737'
        }
    ],
    'BOM-DEL': [
        {
            id: 4,
            airline: 'IndiGo',
            airlineCode: '6E',
            flightNumber: '6E-2314',
            from: 'BOM',
            fromCity: 'Mumbai',
            fromAirport: 'Chhatrapati Shivaji Intl',
            to: 'DEL',
            toCity: 'Delhi',
            toAirport: 'Indira Gandhi International',
            departureTime: '11:30',
            arrivalTime: '13:45',
            duration: '2h 15m',
            stops: 'Non-Stop',
            class: 'Economy',
            baseFare: 3900,
            taxes: 650,
            totalPrice: 4550,
            checkInBaggage: '15 kg',
            cabinBaggage: '7 kg',
            meal: 'Paid',
            refundable: 'No',
            seats: 40,
            aircraft: 'Airbus A320'
        },
        {
            id: 5,
            airline: 'Air India',
            airlineCode: 'AI',
            flightNumber: 'AI-860',
            from: 'BOM',
            fromCity: 'Mumbai',
            fromAirport: 'Chhatrapati Shivaji Intl',
            to: 'DEL',
            toCity: 'Delhi',
            toAirport: 'Indira Gandhi International',
            departureTime: '14:00',
            arrivalTime: '16:20',
            duration: '2h 20m',
            stops: 'Non-Stop',
            class: 'Economy',
            baseFare: 4600,
            taxes: 750,
            totalPrice: 5350,
            checkInBaggage: '25 kg',
            cabinBaggage: '7 kg',
            meal: 'Complimentary',
            refundable: 'Yes',
            seats: 22,
            aircraft: 'Airbus A321'
        },
        {
            id: 6,
            airline: 'SpiceJet',
            airlineCode: 'SG',
            flightNumber: 'SG-145',
            from: 'BOM',
            fromCity: 'Mumbai',
            fromAirport: 'Chhatrapati Shivaji Intl',
            to: 'DEL',
            toCity: 'Delhi',
            toAirport: 'Indira Gandhi International',
            departureTime: '16:45',
            arrivalTime: '19:00',
            duration: '2h 15m',
            stops: 'Non-Stop',
            class: 'Economy',
            baseFare: 4100,
            taxes: 700,
            totalPrice: 4800,
            checkInBaggage: '15 kg',
            cabinBaggage: '7 kg',
            meal: 'Paid',
            refundable: 'No',
            seats: 35,
            aircraft: 'Boeing 737'
        }
    ],
    'BLR-DEL': [
        {
            id: 7,
            airline: 'IndiGo',
            airlineCode: '6E',
            flightNumber: '6E-5098',
            from: 'BLR',
            fromCity: 'Bangalore',
            fromAirport: 'Kempegowda International',
            to: 'DEL',
            toCity: 'Delhi',
            toAirport: 'Indira Gandhi International',
            departureTime: '09:15',
            arrivalTime: '12:00',
            duration: '2h 45m',
            stops: 'Non-Stop',
            class: 'Economy',
            baseFare: 4200,
            taxes: 800,
            totalPrice: 5000,
            checkInBaggage: '15 kg',
            cabinBaggage: '7 kg',
            meal: 'Paid',
            refundable: 'No',
            seats: 45,
            aircraft: 'Airbus A320'
        },
        {
            id: 8,
            airline: 'Air India',
            airlineCode: 'AI',
            flightNumber: 'AI-504',
            from: 'BLR',
            fromCity: 'Bangalore',
            fromAirport: 'Kempegowda International',
            to: 'DEL',
            toCity: 'Delhi',
            toAirport: 'Indira Gandhi International',
            departureTime: '13:30',
            arrivalTime: '16:15',
            duration: '2h 45m',
            stops: 'Non-Stop',
            class: 'Economy',
            baseFare: 5000,
            taxes: 900,
            totalPrice: 5900,
            checkInBaggage: '25 kg',
            cabinBaggage: '7 kg',
            meal: 'Complimentary',
            refundable: 'Yes',
            seats: 30,
            aircraft: 'Boeing 787'
        },
        {
            id: 9,
            airline: 'SpiceJet',
            airlineCode: 'SG',
            flightNumber: 'SG-8192',
            from: 'BLR',
            fromCity: 'Bangalore',
            fromAirport: 'Kempegowda International',
            to: 'DEL',
            toCity: 'Delhi',
            toAirport: 'Indira Gandhi International',
            departureTime: '18:00',
            arrivalTime: '20:45',
            duration: '2h 45m',
            stops: 'Non-Stop',
            class: 'Economy',
            baseFare: 4500,
            taxes: 850,
            totalPrice: 5350,
            checkInBaggage: '15 kg',
            cabinBaggage: '7 kg',
            meal: 'Paid',
            refundable: 'No',
            seats: 38,
            aircraft: 'Boeing 737'
        }
    ]
};

// Global Variables
let currentSearchData = null;
let currentFlights = [];

// WhatsApp Configuration (Change this to your WhatsApp number)
const WHATSAPP_NUMBER = '919876543210'; // Replace with your actual WhatsApp number

// DOM Elements
const searchForm = document.getElementById('searchForm');
const resultsSection = document.getElementById('results');
const flightResults = document.getElementById('flightResults');
const swapBtn = document.getElementById('swapBtn');
const modal = document.getElementById('flightModal');
const modalBody = document.getElementById('modalBody');
const closeModal = document.querySelector('.close-modal');

// Initialize
document.addEventListener('DOMContentLoaded', function() {
    // Set minimum date to today
    const dateInput = document.getElementById('date');
    const today = new Date().toISOString().split('T')[0];
    dateInput.setAttribute('min', today);
    dateInput.value = today;

    // Event Listeners
    searchForm.addEventListener('submit', handleSearch);
    swapBtn.addEventListener('click', swapCities);
    closeModal.addEventListener('click', closeFlightModal);
    
    // Filter buttons
    document.querySelectorAll('.filter-btn').forEach(btn => {
        btn.addEventListener('click', handleFilter);
    });

    // Mobile menu
    const mobileMenuBtn = document.querySelector('.mobile-menu-btn');
    const nav = document.querySelector('.nav');
    
    if (mobileMenuBtn) {
        mobileMenuBtn.addEventListener('click', () => {
            nav.style.display = nav.style.display === 'flex' ? 'none' : 'flex';
        });
    }

    // Smooth scroll for navigation
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({ behavior: 'smooth', block: 'start' });
            }
        });
    });

    // Close modal when clicking outside
    window.addEventListener('click', (e) => {
        if (e.target === modal) {
            closeFlightModal();
        }
    });
});

// Swap Cities Function
function swapCities() {
    const fromSelect = document.getElementById('from');
    const toSelect = document.getElementById('to');
    const temp = fromSelect.value;
    fromSelect.value = toSelect.value;
    toSelect.value = temp;
}

// Handle Search
function handleSearch(e) {
    e.preventDefault();
    
    const from = document.getElementById('from').value;
    const to = document.getElementById('to').value;
    const date = document.getElementById('date').value;
    const passengers = document.getElementById('passengers').value;
    const flightClass = document.getElementById('class').value;

    // Validation
    if (!from || !to) {
        alert('Please select both departure and destination cities');
        return;
    }

    if (from === to) {
        alert('Departure and destination cities cannot be the same');
        return;
    }

    // Store search data
    currentSearchData = {
        from,
        to,
        date,
        passengers,
        class: flightClass
    };

    // Get flights
    const route = `${from}-${to}`;
    currentFlights = flightDatabase[route] || generateDefaultFlights(from, to);

    // Display results
    displayFlights(currentFlights);
    
    // Scroll to results
    resultsSection.style.display = 'block';
    resultsSection.scrollIntoView({ behavior: 'smooth' });
}

// Generate Default Flights (if route not in database)
function generateDefaultFlights(from, to) {
    const airlines = [
        { name: 'IndiGo', code: '6E' },
        { name: 'Air India', code: 'AI' },
        { name: 'SpiceJet', code: 'SG' }
    ];

    return airlines.map((airline, index) => ({
        id: Date.now() + index,
        airline: airline.name,
        airlineCode: airline.code,
        flightNumber: `${airline.code}-${Math.floor(1000 + Math.random() * 9000)}`,
        from,
        fromCity: from,
        fromAirport: 'International Airport',
        to,
        toCity: to,
        toAirport: 'International Airport',
        departureTime: `${6 + index * 2}:00`,
        arrivalTime: `${9 + index * 2}:30`,
        duration: '3h 30m',
        stops: 'Non-Stop',
        class: 'Economy',
        baseFare: 4000 + (index * 500),
        taxes: 750 + (index * 50),
        totalPrice: 4750 + (index * 550),
        checkInBaggage: airline.name === 'Air India' ? '25 kg' : '15 kg',
        cabinBaggage: '7 kg',
        meal: airline.name === 'Air India' ? 'Complimentary' : 'Paid',
        refundable: airline.name === 'Air India' ? 'Yes' : 'No',
        seats: 20 + Math.floor(Math.random() * 30),
        aircraft: airline.name === 'Air India' ? 'Boeing 787' : 'Airbus A320'
    }));
}

// Display Flights
function displayFlights(flights) {
    flightResults.innerHTML = '';

    if (flights.length === 0) {
        flightResults.innerHTML = `
            <div style="grid-column: 1/-1; text-align: center; padding: 40px;">
                <i class="fas fa-plane-slash" style="font-size: 64px; color: var(--primary-orange); margin-bottom: 20px;"></i>
                <h3>No flights found for this route</h3>
                <p>Please try a different route or date</p>
            </div>
        `;
        return;
    }

    flights.forEach(flight => {
        const card = createFlightCard(flight);
        flightResults.appendChild(card);
    });
}

// Create Flight Card
function createFlightCard(flight) {
    const card = document.createElement('div');
    card.className = 'flight-card fade-in';
    card.dataset.airline = flight.airline.toLowerCase().replace(' ', '');

    const airlineClass = flight.airline.toLowerCase().replace(' ', '');

    card.innerHTML = `
        <div class="airline-header">
            <div class="airline-info">
                <div class="airline-logo ${airlineClass}">
                    ${flight.airlineCode}
                </div>
                <div class="airline-details">
                    <h3>${flight.airline}</h3>
                    <div class="flight-number">${flight.flightNumber}</div>
                </div>
            </div>
            <div class="flight-class-badge">${flight.class}</div>
        </div>

        <div class="flight-route">
            <div class="route-point">
                <div class="city">${flight.from}</div>
                <div class="time">${flight.departureTime}</div>
                <div class="airport">${flight.fromCity}</div>
            </div>
            <div class="route-line">
                <i class="fas fa-plane route-icon"></i>
                <div class="duration">${flight.duration}</div>
                <div class="stops">${flight.stops}</div>
            </div>
            <div class="route-point">
                <div class="city">${flight.to}</div>
                <div class="time">${flight.arrivalTime}</div>
                <div class="airport">${flight.toCity}</div>
            </div>
        </div>

        <div class="flight-details">
            <div class="detail-item">
                <i class="fas fa-suitcase"></i>
                <span>${flight.checkInBaggage}</span>
            </div>
            <div class="detail-item">
                <i class="fas fa-utensils"></i>
                <span>${flight.meal}</span>
            </div>
            <div class="detail-item">
                <i class="fas fa-chair"></i>
                <span>${flight.seats} Seats</span>
            </div>
            <div class="detail-item">
                <i class="fas fa-undo"></i>
                <span>${flight.refundable}</span>
            </div>
        </div>

        <div class="price-section">
            <div class="price-breakdown">
                <div class="price-label">Base Fare</div>
                <div class="base-fare">₹${flight.baseFare.toLocaleString()}</div>
                <div class="price-label">+ Taxes: ₹${flight.taxes.toLocaleString()}</div>
            </div>
            <div class="total-price">
                <div class="price-amount">₹${flight.totalPrice.toLocaleString()}</div>
                <div class="price-per-person">per person</div>
            </div>
        </div>

        <div class="card-actions">
            <button class="btn btn-details" onclick="showFlightDetails(${flight.id})">
                <i class="fas fa-info-circle"></i> View Details
            </button>
            <button class="btn btn-whatsapp" onclick="bookViaWhatsApp(${flight.id})">
                <i class="fab fa-whatsapp"></i> Book Now
            </button>
        </div>
    `;

    return card;
}

// Handle Filter
function handleFilter(e) {
    const filterValue = e.target.dataset.filter;
    
    // Update active button
    document.querySelectorAll('.filter-btn').forEach(btn => {
        btn.classList.remove('active');
    });
    e.target.classList.add('active');

    // Filter flights
    const cards = document.querySelectorAll('.flight-card');
    cards.forEach(card => {
        if (filterValue === 'all') {
            card.style.display = 'block';
        } else {
            card.style.display = card.dataset.airline === filterValue ? 'block' : 'none';
        }
    });
}

// Show Flight Details Modal
function showFlightDetails(flightId) {
    const flight = currentFlights.find(f => f.id === flightId);
    if (!flight) return;

    modalBody.innerHTML = `
        <div class="modal-header">
            <h2 class="modal-title">${flight.airline} - ${flight.flightNumber}</h2>
            <p class="modal-subtitle">${flight.fromCity} (${flight.from}) → ${flight.toCity} (${flight.to})</p>
        </div>

        <div class="modal-section">
            <h3><i class="fas fa-plane-departure"></i> Flight Information</h3>
            <div class="detail-grid">
                <div class="detail-row">
                    <span class="detail-label">Flight Number:</span>
                    <span class="detail-value">${flight.flightNumber}</span>
                </div>
                <div class="detail-row">
                    <span class="detail-label">Airline:</span>
                    <span class="detail-value">${flight.airline}</span>
                </div>
                <div class="detail-row">
                    <span class="detail-label">Aircraft:</span>
                    <span class="detail-value">${flight.aircraft}</span>
                </div>
                <div class="detail-row">
                    <span class="detail-label">Class:</span>
                    <span class="detail-value">${flight.class}</span>
                </div>
            </div>
        </div>

        <div class="modal-section">
            <h3><i class="fas fa-clock"></i> Schedule</h3>
            <div class="detail-grid">
                <div class="detail-row">
                    <span class="detail-label">Departure:</span>
                    <span class="detail-value">${flight.departureTime} from ${flight.fromAirport}</span>
                </div>
                <div class="detail-row">
                    <span class="detail-label">Arrival:</span>
                    <span class="detail-value">${flight.arrivalTime} at ${flight.toAirport}</span>
                </div>
                <div class="detail-row">
                    <span class="detail-label">Duration:</span>
                    <span class="detail-value">${flight.duration}</span>
                </div>
                <div class="detail-row">
                    <span class="detail-label">Stops:</span>
                    <span class="detail-value">${flight.stops}</span>
                </div>
            </div>
        </div>

        <div class="modal-section">
            <h3><i class="fas fa-suitcase-rolling"></i> Baggage Allowance</h3>
            <div class="detail-grid">
                <div class="detail-row">
                    <span class="detail-label">Check-in Baggage:</span>
                    <span class="detail-value">${flight.checkInBaggage}</span>
                </div>
                <div class="detail-row">
                    <span class="detail-label">Cabin Baggage:</span>
                    <span class="detail-value">${flight.cabinBaggage}</span>
                </div>
            </div>
        </div>

        <div class="modal-section">
            <h3><i class="fas fa-utensils"></i> Services & Amenities</h3>
            <div class="detail-grid">
                <div class="detail-row">
                    <span class="detail-label">Meals:</span>
                    <span class="detail-value">${flight.meal}</span>
                </div>
                <div class="detail-row">
                    <span class="detail-label">Refundable:</span>
                    <span class="detail-value">${flight.refundable}</span>
                </div>
                <div class="detail-row">
                    <span class="detail-label">Available Seats:</span>
                    <span class="detail-value">${flight.seats} seats</span>
                </div>
            </div>
        </div>

        <div class="modal-section">
            <h3><i class="fas fa-rupee-sign"></i> Fare Breakdown</h3>
            <div class="detail-grid">
                <div class="detail-row">
                    <span class="detail-label">Base Fare:</span>
                    <span class="detail-value">₹${flight.baseFare.toLocaleString()}</span>
                </div>
                <div class="detail-row">
                    <span class="detail-label">Taxes & Fees:</span>
                    <span class="detail-value">₹${flight.taxes.toLocaleString()}</span>
                </div>
                <div class="detail-row" style="border-top: 2px solid var(--primary-orange); font-weight: 700; font-size: 18px;">
                    <span class="detail-label">Total Price:</span>
                    <span class="detail-value" style="color: var(--primary-orange);">₹${flight.totalPrice.toLocaleString()}</span>
                </div>
            </div>
        </div>

        <button class="btn btn-whatsapp" onclick="bookViaWhatsApp(${flight.id})" style="width: 100%; margin-top: 20px;">
            <i class="fab fa-whatsapp"></i> Book via WhatsApp
        </button>
    `;

    modal.style.display = 'block';
}

// Close Modal
function closeFlightModal() {
    modal.style.display = 'none';
}

// Book via WhatsApp
function bookViaWhatsApp(flightId) {
    const flight = currentFlights.find(f => f.id === flightId);
    if (!flight) return;

    const passengers = currentSearchData ? currentSearchData.passengers : '1';
    const totalAmount = flight.totalPrice * parseInt(passengers);

    const message = `🛫 *Flight Booking Request*

✈️ *Flight Details:*
Airline: ${flight.airline}
Flight No: ${flight.flightNumber}
Route: ${flight.fromCity} (${flight.from}) → ${flight.toCity} (${flight.to})
Date: ${currentSearchData ? currentSearchData.date : 'Not specified'}

⏰ *Schedule:*
Departure: ${flight.departureTime}
Arrival: ${flight.arrivalTime}
Duration: ${flight.duration}
Stops: ${flight.stops}

👥 *Passenger Information:*
Number of Passengers: ${passengers}
Class: ${flight.class}

💰 *Fare Details:*
Base Fare: ₹${flight.baseFare.toLocaleString()} per person
Taxes: ₹${flight.taxes.toLocaleString()} per person
Price per person: ₹${flight.totalPrice.toLocaleString()}
Total Amount: ₹${totalAmount.toLocaleString()}

📋 *Inclusions:*
- Check-in Baggage: ${flight.checkInBaggage}
- Cabin Baggage: ${flight.cabinBaggage}
- Meals: ${flight.meal}
- Refundable: ${flight.refundable}
- Available Seats: ${flight.seats}

Please confirm availability and share payment details. Thank you!`;

    const whatsappURL = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
    window.open(whatsappURL, '_blank');
}

// Utility: Format Date
function formatDate(dateString) {
    const options = { weekday: 'short', year: 'numeric', month: 'short', day: 'numeric' };
    return new Date(dateString).toLocaleDateString('en-IN', options);
}

// Scroll Animation
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('fade-in');
        }
    });
}, observerOptions);

// Observe elements for animation
document.querySelectorAll('.about-card, .contact-item').forEach(el => {
    observer.observe(el);
});