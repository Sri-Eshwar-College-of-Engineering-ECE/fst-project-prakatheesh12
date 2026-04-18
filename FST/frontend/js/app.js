document.addEventListener('DOMContentLoaded', () => {
    let allRooms = [];
    
    // Elements
    const roomsGrid = document.getElementById('rooms-grid');
    const loading = document.getElementById('loading');
    const sortSelect = document.getElementById('sort-price');
    const searchBtn = document.getElementById('search-btn');
    const closeBookingBtn = document.getElementById('close-booking-modal');
    const bookingForm = document.getElementById('booking-form');

    // Init
    loadRooms();

    async function loadRooms() {
        loading.style.display = 'flex';
        try {
            allRooms = await api.getRooms();
            renderRooms(allRooms);
        } catch (error) {
            showToast('Failed to load rooms. Is backend running?', 'error');
        } finally {
            loading.style.display = 'none';
        }
    }

    function renderRooms(roomsToRender) {
        roomsGrid.innerHTML = '';
        if (roomsToRender.length === 0) {
            roomsGrid.innerHTML = '<p>No rooms found matching your criteria.</p>';
            return;
        }

        roomsToRender.forEach(room => {
            const card = document.createElement('div');
            card.className = 'card';
            card.innerHTML = `
                <div class="card-img-wrapper">
                    <img src="${room.imageUrl}" alt="${room.name}" class="card-img" onerror="this.src='https://images.unsplash.com/photo-1566073771259-6a8506099945?q=80&w=2070&auto=format&fit=crop'">
                </div>
                <div class="card-content">
                    <div class="card-header">
                        <span class="card-type">${room.type}</span>
                        <div class="card-price">$${room.price}<span>/night</span></div>
                    </div>
                    <h3>${room.name}</h3>
                    <p class="card-desc">${room.description}</p>
                    <button class="btn primary full-width" onclick="initBooking(${room.id}, '${room.name}')">Book Now</button>
                </div>
            `;
            roomsGrid.appendChild(card);
        });
    }

    // Sort Logic
    sortSelect.addEventListener('change', (e) => {
        const order = e.target.value;
        const sorted = [...allRooms].sort((a, b) => {
            return order === 'asc' ? a.price - b.price : b.price - a.price;
        });
        renderRooms(sorted);
    });

    // Search Logic (Basic client-side for now)
    searchBtn.addEventListener('click', () => {
        const typeFilter = document.getElementById('room-type').value;
        let filtered = allRooms;
        
        if (typeFilter) {
            filtered = allRooms.filter(r => r.type === typeFilter);
        }
        
        renderRooms(filtered);
    });

    // Booking Modal
    window.initBooking = (roomId, roomName) => {
        const currentUserStr = localStorage.getItem('currentUser');
        if (!currentUserStr) {
            showToast('Please login to book a room.', 'error');
            setTimeout(() => window.location.href = 'login.html', 1500);
            return;
        }

        const user = JSON.parse(currentUserStr);
        document.getElementById('modal-room-id').value = roomId;
        document.getElementById('modal-room-name').textContent = roomName;
        
        // Autofill
        document.getElementById('customer-name').value = user.name;
        document.getElementById('customer-email').value = user.email;

        openModal('booking-modal');
    };

    closeBookingBtn.addEventListener('click', () => closeModal('booking-modal'));

    bookingForm.addEventListener('submit', async (e) => {
        e.preventDefault();
        
        const bookingData = {
            room: { id: document.getElementById('modal-room-id').value },
            customerName: document.getElementById('customer-name').value,
            customerEmail: document.getElementById('customer-email').value,
            customerPhone: document.getElementById('customer-phone').value,
            checkInDate: document.getElementById('modal-check-in').value,
            checkOutDate: document.getElementById('modal-check-out').value,
        };

        try {
            await api.createBooking(bookingData);
            showToast('Booking successful!');
            closeModal('booking-modal');
            bookingForm.reset();
        } catch (error) {
            showToast(error.message, 'error');
        }
    });
});
