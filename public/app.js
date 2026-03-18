document.getElementById('search-btn').addEventListener('click', async () => {
  const source = document.getElementById('search-source').value;
  const dest = document.getElementById('search-dest').value;

  const res = await fetch(`/api/bus/search?source=${source}&destination=${dest}`);
  const buses = await res.json();

  const resultsSection = document.getElementById('results-section');
  const busList = document.getElementById('bus-list');

  busList.innerHTML = '';
  resultsSection.classList.remove('hidden');

  if (buses.length === 0) {
    busList.innerHTML = '<p>No buses found for this route.</p>';
    return;
  }

  buses.forEach(bus => {
    const card = document.createElement('div');
    card.className = 'bus-card';
    card.innerHTML = `
      <div>
        <h3>${bus.operatorName} - ${bus.busNumber}</h3>
        <p><strong>Route:</strong> ${bus.source} to ${bus.destination}</p>
        <p><strong>Departure:</strong> ${new Date(bus.departureTime).toLocaleString()}</p>
        <p><strong>Price:</strong> $${bus.price}</p>
      </div>
      <div>
        <button class="book-btn" onclick="alert('Booking functionality requires login!')">Book Seat</button>
      </div>
    `;
    busList.appendChild(card);
  });
});
