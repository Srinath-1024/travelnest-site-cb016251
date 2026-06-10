//Destinations Explorer Logic

document.addEventListener('DOMContentLoaded', () => {
    const grid = document.getElementById('destinations-grid');
    const searchInput = document.getElementById('search-input');
    const continentFilter = document.getElementById('continent-filter');
    const modal = document.getElementById('destination-modal');
    const closeModalBtn = document.getElementById('close-modal');

    if (!grid) return;

    // Draw destination cards from an array of destinations
    const renderCards = (data) => {
        grid.innerHTML = '';
        if (data.length === 0) {
            grid.innerHTML = '<p>No destinations found.</p>';
            return;
        }
        data.forEach(dest => {
            const card = document.createElement('div');
            card.className = 'destination-card fade-in-up';
            card.innerHTML = `
                <img src="${dest.image}" alt="${dest.name}" loading="lazy">
                <div class="card-info">
                    <h3>${dest.name}</h3>
                    <p class="small-text">${dest.country} | ${dest.continent}</p>
                </div>
            `;
            card.addEventListener('click', () => openModal(dest));
            grid.appendChild(card);
        });
    };

    // Filter destinations by search text and continent
    const filterData = () => {
        const term = searchInput.value.toLowerCase();
        const continent = continentFilter.value;
        const filtered = destinationsData.filter(dest => {
            const matchName = dest.name.toLowerCase().includes(term) || dest.country.toLowerCase().includes(term);
            const matchContinent = continent === 'All' || dest.continent === continent;
            return matchName && matchContinent;
        });
        renderCards(filtered);
    };

    searchInput.addEventListener('input', filterData);
    continentFilter.addEventListener('change', filterData);
    renderCards(destinationsData);

    // Open modal with destination details
    const openModal = (dest) => {
        document.getElementById('modal-img').src = dest.image;
        document.getElementById('modal-title').textContent = `${dest.name}, ${dest.country}`;
        document.getElementById('modal-desc').textContent = dest.description;
        document.getElementById('modal-attractions').innerHTML = dest.attractions.map(a => `<li>${a}</li>`).join('');
        document.getElementById('modal-table-body').innerHTML = `
            <tr><td>Budget / Backpacker</td><td>$${dest.costs.budget}/day</td></tr>
            <tr><td>Moderate / Standard</td><td>$${dest.costs.moderate}/day</td></tr>
            <tr><td>Luxury / Premium</td><td>$${dest.costs.luxury}/day</td></tr>
        `;
        modal.style.display = 'block';
    };

    // Close modal on button click or clicking outside it
    closeModalBtn.addEventListener('click', () => modal.style.display = 'none');
    window.addEventListener('click', (e) => { if (e.target === modal) modal.style.display = 'none'; });
});
