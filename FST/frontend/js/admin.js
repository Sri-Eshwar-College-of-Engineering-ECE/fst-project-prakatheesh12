document.addEventListener('DOMContentLoaded', () => {
    // Elements
    const totalRoomsEl = document.getElementById('total-rooms');
    const totalBookingsEl = document.getElementById('total-bookings');
    const roomsTbody = document.getElementById('rooms-tbody');
    const addRoomBtn = document.getElementById('add-room-btn');
    const closeRoomModalBtn = document.getElementById('close-room-modal');
    const roomForm = document.getElementById('room-form');

    // Init
    loadData();

    async function loadData() {
        try {
            const stats = await api.getStats();
            totalRoomsEl.textContent = stats.totalRooms;
            totalBookingsEl.textContent = stats.totalBookings;

            const rooms = await api.getRooms();
            renderAdminRooms(rooms);
        } catch (error) {
            showToast('Failed to load admin data', 'error');
        }
    }

    function renderAdminRooms(rooms) {
        roomsTbody.innerHTML = '';
        rooms.forEach(room => {
            const tr = document.createElement('tr');
            tr.innerHTML = `
                <td>#${room.id}</td>
                <td><img src="${room.imageUrl}" class="table-img" onerror="this.src='https://images.unsplash.com/photo-1566073771259-6a8506099945?q=80&w=2070&auto=format&fit=crop'"></td>
                <td>${room.name}</td>
                <td>${room.type}</td>
                <td>$${room.price}</td>
                <td>
                    <button class="btn danger" onclick="deleteRoom(${room.id})"><i class="fa-solid fa-trash"></i></button>
                </td>
            `;
            roomsTbody.appendChild(tr);
        });
    }

    window.deleteRoom = async (id) => {
        if(confirm('Are you sure you want to delete this room?')) {
            try {
                await api.deleteRoom(id);
                showToast('Room deleted successfully');
                loadData();
            } catch (error) {
                showToast('Failed to delete room', 'error');
            }
        }
    };

    addRoomBtn.addEventListener('click', () => openModal('room-modal'));
    closeRoomModalBtn.addEventListener('click', () => closeModal('room-modal'));

    roomForm.addEventListener('submit', async (e) => {
        e.preventDefault();
        
        const roomData = {
            name: document.getElementById('room-name').value,
            type: document.getElementById('room-type-input').value,
            price: document.getElementById('room-price').value,
            description: document.getElementById('room-desc').value,
            imageUrl: document.getElementById('room-img').value
        };

        try {
            await api.addRoom(roomData);
            showToast('Room added successfully!');
            closeModal('room-modal');
            roomForm.reset();
            loadData();
        } catch (error) {
            showToast('Failed to add room', 'error');
        }
    });
});
