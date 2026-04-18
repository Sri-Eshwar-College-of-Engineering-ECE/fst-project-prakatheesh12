document.addEventListener('DOMContentLoaded', async () => {
    const bookingsList = document.getElementById('bookings-list');

    const currentUserStr = localStorage.getItem('currentUser');
    if (!currentUserStr) {
        bookingsList.innerHTML = '<p>Please <a href="login.html" style="color:var(--primary-color)">login</a> to view your bookings.</p>';
        return;
    }

    const user = JSON.parse(currentUserStr);

    try {
        const allBookings = await api.getBookings();
        const userBookings = allBookings.filter(b => b.customerEmail === user.email);
        renderBookings(userBookings);
    } catch (error) {
        showToast('Failed to load bookings', 'error');
    }

    function renderBookings(bookings) {
        bookingsList.innerHTML = '';
        
        if (bookings.length === 0) {
            bookingsList.innerHTML = '<p>No bookings found for this email.</p>';
            return;
        }

        bookings.forEach(b => {
            const card = document.createElement('div');
            card.className = 'card';
            card.style.display = 'flex';
            card.style.flexDirection = 'row';
            card.style.gap = '1.5rem';
            card.style.padding = '1.5rem';
            card.style.alignItems = 'center';
            
            card.innerHTML = `
                <div style="flex: 1; min-width: 150px;">
                    <img src="${b.room.imageUrl}" class="card-img" style="height: 150px; border-radius: 8px; margin:0;" onerror="this.src='https://images.unsplash.com/photo-1566073771259-6a8506099945?q=80&w=2070&auto=format&fit=crop'">
                </div>
                <div style="flex: 3;">
                    <h3>${b.room.name}</h3>
                    <p style="margin-bottom: 0.5rem; color: var(--text-muted)"><strong>Booking ID:</strong> #${b.id}</p>
                    <p style="margin-bottom: 0.5rem; color: var(--text-muted)"><strong>Check In:</strong> ${b.checkInDate}</p>
                    <p style="margin-bottom: 0.5rem; color: var(--text-muted)"><strong>Check Out:</strong> ${b.checkOutDate}</p>
                    <p><strong>Status:</strong> <span style="font-weight: 600; color: ${b.status === 'CONFIRMED' ? 'var(--success)' : 'var(--danger)'}">${b.status}</span></p>
                </div>
            `;
            bookingsList.appendChild(card);
        });
    }
});
