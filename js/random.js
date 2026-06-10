//Trip Generator Logic

document.addEventListener('DOMContentLoaded', () => {
    const generateBtn = document.getElementById('generate-btn');
    const typeSelect = document.getElementById('type-select');
    const budgetSelect = document.getElementById('budget-select');
    const resultCard = document.getElementById('result-card');
    const saveBtn = document.getElementById('save-wishlist-btn');
    const wishlistMsg = document.getElementById('wishlist-msg');
    const wishlistUl = document.getElementById('wishlist-ul');

    if (!generateBtn) return;

    let currentResult = null;

    // Keywords used to match destinations to travel type
    const typeKeywords = {
        'Adventure': ['mountain', 'hike', 'safari', 'adventure', 'rugged'],
        'Relaxation': ['beach', 'resort', 'spa', 'lake'],
        'Cultural': ['temple', 'museum', 'art', 'history', 'ruins', 'palace'],
        'Nature': ['park', 'garden', 'nature', 'botanical', 'forest']
    };

    // Generate a random destination based on filters
    generateBtn.addEventListener('click', () => {
        const typePref = typeSelect.value;
        const budgetPref = budgetSelect.value;

        let candidates = destinationsData.filter(dest => {
            let matchType = true;
            let matchBudget = true;

            if (typePref !== 'any') {
                const keywords = typeKeywords[typePref] || [];
                matchType = keywords.some(kw => dest.description.toLowerCase().includes(kw));
            }

            if (budgetPref !== 'any') {
                if (budgetPref === 'Low' && dest.costs.budget > 80) matchBudget = false;
                if (budgetPref === 'High' && dest.costs.luxury < 400) matchBudget = false;
            }

            return matchType && matchBudget;
        });

        // Fallback: use all destinations if no match
        if (candidates.length === 0) candidates = destinationsData;

        currentResult = candidates[Math.floor(Math.random() * candidates.length)];

        // Show result card 
        resultCard.innerHTML = `
            <img src="${currentResult.image}" alt="${currentResult.name}">
            <div class="card-info">
                <h3>${currentResult.name}, ${currentResult.country}</h3>
                <p>${currentResult.description}</p>
            </div>
        `;
        resultCard.classList.remove('hidden');
        saveBtn.classList.remove('hidden');
        wishlistMsg.textContent = '';
        generateBtn.textContent = 'Generate Again!';
    });

    // Render the saved wishlist from localStorage
    const renderWishlist = () => {
        const list = storageHandler.get('wishlist') || [];
        wishlistUl.innerHTML = '';

        if (list.length === 0) {
            wishlistUl.innerHTML = '<li>No saved trips yet.</li>';
        } else {
            list.forEach((item, index) => {
                const li = document.createElement('li');
                li.className = 'tracker-item';
                li.innerHTML = `
                    <span>${item.name}, ${item.country}</span>
                    <button class="btn outline-btn" onclick="removeWishlistItem(${index})">Remove</button>
                `;
                wishlistUl.appendChild(li);
            });
        }
    };

    // Remove an item from the wishlist
    window.removeWishlistItem = (index) => {
        const list = storageHandler.get('wishlist') || [];
        list.splice(index, 1);
        storageHandler.save('wishlist', list);
        renderWishlist();
    };

    // Save current result to wishlist
    saveBtn.addEventListener('click', () => {
        if (!currentResult) return;

        const list = storageHandler.get('wishlist') || [];
        if (list.find(i => i.id === currentResult.id)) {
            wishlistMsg.textContent = 'Already in wishlist!';
            wishlistMsg.className = 'form-msg text-error';
        } else {
            list.push(currentResult);
            storageHandler.save('wishlist', list);
            wishlistMsg.textContent = 'Added to wishlist!';
            wishlistMsg.className = 'form-msg text-success';
            renderWishlist();
        }
    });

    renderWishlist();
});
