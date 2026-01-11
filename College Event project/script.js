// Data Storage
let events = [
    {
        id: 1,
        name: 'Tech Symposium 2024',
        category: 'Technical',
        date: '2024-12-20',
        time: '10:00',
        venue: 'Main Auditorium',
        description: 'Annual technical symposium featuring workshops and competitions',
        capacity: 200,
        registered: 145,
        organizer: 'Computer Science Dept'
    },
    {
        id: 2,
        name: 'Cultural Fest',
        category: 'Cultural',
        date: '2024-12-25',
        time: '17:00',
        venue: 'College Ground',
        description: 'Inter-college cultural festival with music, dance, and drama',
        capacity: 500,
        registered: 320,
        organizer: 'Cultural Committee'
    },
    {
        id: 3,
        name: 'Sports Day',
        category: 'Sports',
        date: '2024-12-18',
        time: '08:00',
        venue: 'Sports Complex',
        description: 'Annual sports day with various athletic events and competitions',
        capacity: 300,
        registered: 280,
        organizer: 'Sports Department'
    }
];

let registrations = [];

// Initialize
document.addEventListener('DOMContentLoaded', function() {
    renderEvents();
    updateRegistrationCount();
});

// View Management
function showView(viewName) {
    document.querySelectorAll('.view').forEach(v => v.classList.remove('active'));
    document.querySelectorAll('.nav-btn').forEach(b => b.classList.remove('active'));
    
    document.getElementById(viewName + '-view').classList.add('active');
    event.target.classList.add('active');
    
    if (viewName === 'registered') {
        renderRegistrations();
    }
}

// Render Events
function renderEvents(filteredEvents = events) {
    const grid = document.getElementById('events-grid');
    grid.innerHTML = '';
    
    if (filteredEvents.length === 0) {
        grid.innerHTML = '<div class="empty-state"><div class="empty-state-icon">🔍</div><p>No events found</p></div>';
        return;
    }
    
    filteredEvents.forEach(event => {
        const isRegistered = registrations.some(r => r.eventId === event.id);
        const percentage = (event.registered / event.capacity) * 100;
        
        const card = document.createElement('div');
        card.className = 'event-card';
        card.innerHTML = `
            <div class="event-header">${event.name.charAt(0)}</div>
            <div class="event-body">
                <div class="event-title-row">
                    <h3 class="event-title">${event.name}</h3>
                    <span class="event-category">${event.category}</span>
                </div>
                <p class="event-description">${event.description}</p>
                <div class="event-details">
                    <div class="event-detail">📅 ${event.date}</div>
                    <div class="event-detail">🕐 ${formatTime(event.time)}</div>
                    <div class="event-detail">📍 ${event.venue}</div>
                    <div class="event-detail">👥 ${event.registered} / ${event.capacity} registered</div>
                </div>
                <div class="progress-bar">
                    <div class="progress-fill" style="width: ${percentage}%"></div>
                </div>
                ${isRegistered ? 
                    `<button class="btn-cancel" onclick="cancelRegistration(${event.id})">Cancel Registration</button>` :
                    `<button class="btn-register" ${event.registered >= event.capacity ? 'disabled' : ''} onclick="registerEvent(${event.id})">
                        ${event.registered >= event.capacity ? 'Event Full' : 'Register Now'}
                    </button>`
                }
            </div>
        `;
        grid.appendChild(card);
    });
}

// Filter Events
function filterEvents() {
    const searchTerm = document.getElementById('search-input').value.toLowerCase();
    const category = document.getElementById('category-filter').value;
    
    const filtered = events.filter(event => {
        const matchesSearch = event.name.toLowerCase().includes(searchTerm) || 
                            event.description.toLowerCase().includes(searchTerm);
        const matchesCategory = category === 'all' || event.category === category;
        return matchesSearch && matchesCategory;
    });
    
    renderEvents(filtered);
}

// Register for Event
function registerEvent(eventId) {
    const event = events.find(e => e.id === eventId);
    
    if (event.registered < event.capacity) {
        event.registered++;
        registrations.push({
            id: registrations.length + 1,
            eventId: eventId,
            eventName: event.name,
            studentName: 'Current User',
            registrationDate: new Date().toLocaleDateString()
        });
        
        alert('✅ Successfully registered for ' + event.name);
        renderEvents();
        updateRegistrationCount();
    } else {
        alert('❌ Event is full!');
    }
}

// Cancel Registration
function cancelRegistration(eventId) {
    const event = events.find(e => e.id === eventId);
    event.registered = Math.max(0, event.registered - 1);
    
    registrations = registrations.filter(r => r.eventId !== eventId);
    
    alert('Registration cancelled');
    renderEvents();
    renderRegistrations();
    updateRegistrationCount();
}

// Render Registrations
function renderRegistrations() {
    const list = document.getElementById('registered-list');
    list.innerHTML = '';
    
    if (registrations.length === 0) {
        list.innerHTML = `
            <div class="empty-state">
                <div class="empty-state-icon">📅</div>
                <p>You haven't registered for any events yet</p>
                <button class="btn-primary" onclick="showView('events')" style="max-width: 200px; margin: 0 auto;">Browse Events</button>
            </div>
        `;
        return;
    }
    
    registrations.forEach(reg => {
        const event = events.find(e => e.id === reg.eventId);
        if (event) {
            const card = document.createElement('div');
            card.className = 'registered-card';
            card.innerHTML = `
                <div class="registered-info">
                    <h3>${event.name}</h3>
                    <div class="registered-detail">📅 ${event.date} at ${formatTime(event.time)}</div>
                    <div class="registered-detail">📍 ${event.venue}</div>
                    <div style="color: #a0aec0; font-size: 0.8rem; margin-top: 5px;">Registered on: ${reg.registrationDate}</div>
                </div>
                <button class="btn-cancel" onclick="cancelRegistration(${event.id})">Cancel</button>
            `;
            list.appendChild(card);
        }
    });
}

// Add New Event
function addEvent(e) {
    e.preventDefault();
    
    const newEvent = {
        id: events.length + 1,
        name: document.getElementById('event-name').value,
        category: document.getElementById('event-category').value,
        date: document.getElementById('event-date').value,
        time: document.getElementById('event-time').value,
        venue: document.getElementById('event-venue').value,
        description: document.getElementById('event-description').value,
        capacity: parseInt(document.getElementById('event-capacity').value),
        registered: 0,
        organizer: document.getElementById('event-organizer').value
    };
    
    events.push(newEvent);
    
    document.getElementById('event-form').reset();
    
    alert('✅ Event created successfully!');
    showView('events');
    renderEvents();
}

// Helper Functions
function formatTime(time) {
    const [hours, minutes] = time.split(':');
    const hour = parseInt(hours);
    const ampm = hour >= 12 ? 'PM' : 'AM';
    const displayHour = hour % 12 || 12;
    return `${displayHour}:${minutes} ${ampm}`;
}

function updateRegistrationCount() {
    document.getElementById('reg-count').textContent = `(${registrations.length})`;
}