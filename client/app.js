// Set default dates (tomorrow and day after)
const today = new Date();
const tomorrow = new Date(today);
tomorrow.setDate(tomorrow.getDate() + 1);
const dayAfter = new Date(today);
dayAfter.setDate(dayAfter.getDate() + 2);

document.getElementById('checkin').value = tomorrow.toISOString().split('T')[0];
document.getElementById('checkout').value = dayAfter.toISOString().split('T')[0];

// Handle form submission
document.getElementById('hotelSearchForm').addEventListener('submit', async (e) => {
    e.preventDefault();
    
    const formData = {
        city: document.getElementById('city').value,
        countryCode: document.getElementById('countryCode').value.toUpperCase(),
        checkin: document.getElementById('checkin').value,
        checkout: document.getElementById('checkout').value,
        adults: document.getElementById('adults').value
    };
    
    await searchHotels(formData);
});

async function searchHotels(data) {
    const loadingEl = document.getElementById('loading');
    const resultsEl = document.getElementById('results');
    
    // Show loading
    loadingEl.style.display = 'block';
    resultsEl.innerHTML = '';
    
    try {
        const params = new URLSearchParams(data);
        const response = await fetch(`/search-hotels?${params}`);
        
        if (!response.ok) {
            throw new Error('Failed to fetch hotels');
        }
        
        const result = await response.json();
        
        // Hide loading
        loadingEl.style.display = 'none';
        
        // Display results
        displayResults(result.hotels);
        
    } catch (error) {
        console.error('Error:', error);
        loadingEl.style.display = 'none';
        resultsEl.innerHTML = `
            <div class="error">
                <strong>Error:</strong> ${error.message}
                <p>Please check your API configuration and try again.</p>
            </div>
        `;
    }
}

function displayResults(hotels) {
    const resultsEl = document.getElementById('results');
    
    if (!hotels || !hotels.data || hotels.data.length === 0) {
        resultsEl.innerHTML = `
            <div class="error">
                <strong>No hotels found</strong>
                <p>Try different search criteria.</p>
            </div>
        `;
        return;
    }
    
    const hotelsHtml = hotels.data.map(hotel => {
        const hotelName = hotel.hotel_name || 'Hotel';
        const roomType = hotel.rooms?.[0]?.room_type || 'Standard Room';
        const price = hotel.rooms?.[0]?.rates?.[0]?.retail_rate?.total?.[0]?.amount || 'N/A';
        const currency = hotel.rooms?.[0]?.rates?.[0]?.retail_rate?.total?.[0]?.currency || 'USD';
        const prebookId = hotel.rooms?.[0]?.rates?.[0]?.prebook_id;
        
        return `
            <div class="hotel-card">
                <h3>${hotelName}</h3>
                <div class="hotel-info">
                    <p><strong>Room Type:</strong> ${roomType}</p>
                    <p><strong>Hotel ID:</strong> ${hotel.hotel_id}</p>
                </div>
                <div class="price">
                    ${price !== 'N/A' ? `${currency} ${price}` : 'Price not available'}
                </div>
                ${prebookId ? `
                    <button class="btn-book" onclick="handleBook('${prebookId}', '${hotelName}')">
                        Book Now
                    </button>
                ` : '<p style="color: #999;">Booking not available</p>'}
            </div>
        `;
    }).join('');
    
    resultsEl.innerHTML = hotelsHtml;
}

function handleBook(prebookId, hotelName) {
    alert(`Booking functionality for "${hotelName}" would be implemented here.\nPrebook ID: ${prebookId}\n\nIn the full version, this would:\n1. Call /prebook endpoint\n2. Show payment form\n3. Complete booking`);
}
