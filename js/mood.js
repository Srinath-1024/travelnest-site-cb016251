//Travel Mood Logic (Audio & Tracker)

document.addEventListener('DOMContentLoaded', () => {

    // --- Ambient Sound Buttons ---
    const sounds = ['beach', 'forest', 'city'];

    sounds.forEach(sound => {
        const btn = document.getElementById(`sound-${sound}`);
        const audio = document.getElementById(`audio-${sound}`);

        if (btn && audio) {
            btn.addEventListener('click', () => {
                // Stop all other sounds
                sounds.forEach(s => {
                    if (s !== sound) {
                        document.getElementById(`audio-${s}`).pause();
                        document.getElementById(`sound-${s}`).classList.remove('primary-btn');
                    }
                });

                // Toggle this sound
                if (audio.paused) {
                    audio.play();
                    btn.classList.add('primary-btn');
                } else {
                    audio.pause();
                    btn.classList.remove('primary-btn');
                }
            });
        }
    });

    // Travel Tracker
    const trackerList = document.getElementById('tracker-list');

    if (trackerList) {
        const renderTracker = () => {
            const visited = storageHandler.get('visitedDestinations') || [];
            const planned = storageHandler.get('plannedDestinations') || [];
            trackerList.innerHTML = '';

            destinationsData.forEach(dest => {
                const isVisited = visited.includes(dest.id);
                const isPlanned = planned.includes(dest.id) && !isVisited;

                // Only show badge if planned or visited
                let badgeClass = '';
                let badgeText = '';
                let showBadge = false;

                if (isVisited) {
                    badgeClass = 'text-success';
                    badgeText = 'Visited ✓';
                    showBadge = true;
                } else if (isPlanned) {
                    badgeClass = 'text-warning';
                    badgeText = 'Planned ⏳';
                    showBadge = true;
                }

                const item = document.createElement('div');
                item.className = 'tracker-item';
                item.innerHTML = `
                    <label style="flex: 1;">${dest.name}, ${dest.country}</label>
                    <select class="tracker-select input-field" data-id="${dest.id}">
                        <option value="none" ${(!isVisited && !isPlanned) ? 'selected' : ''}>Unplanned</option>
                        <option value="planned" ${isPlanned ? 'selected' : ''}>Planned</option>
                        <option value="visited" ${isVisited ? 'selected' : ''}>Visited</option>
                    </select>
                    <span class="status-badge ${badgeClass}" style="display: ${showBadge ? 'inline-block' : 'none'}; width: 90px;">
                        ${badgeText}
                    </span>
                `;
                trackerList.appendChild(item);
            });

            // Listen for dropdown changes
            document.querySelectorAll('.tracker-select').forEach(sel => {
                sel.addEventListener('change', (e) => {
                    const id = parseInt(e.target.getAttribute('data-id'));
                    const val = e.target.value;

                    let visited = storageHandler.get('visitedDestinations') || [];
                    let planned = storageHandler.get('plannedDestinations') || [];

                    // Clear this destination from both lists
                    visited = visited.filter(v => v !== id);
                    planned = planned.filter(p => p !== id);

                    if (val === 'visited') visited.push(id);
                    else if (val === 'planned') planned.push(id);

                    storageHandler.save('visitedDestinations', visited);
                    storageHandler.save('plannedDestinations', planned);
                    renderTracker();
                });
            });
        };

        renderTracker();
    }
});
