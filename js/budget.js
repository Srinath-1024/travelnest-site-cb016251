//Trip Budget Planner Logic

document.addEventListener('DOMContentLoaded', () => {
    const budgetForm = document.getElementById('budget-form');
    const totalDisplay = document.getElementById('total-cost-display');
    const statusLabel = document.getElementById('budget-status');
    const progressBar = document.getElementById('progress-bar');
    const saveBtn = document.getElementById('save-budget-btn');
    const saveMsg = document.getElementById('save-msg');

    if (!budgetForm) return;

    let currentBudgetObj = null;

    // Populate the destination dropdown from data.js
    const destSelect = document.getElementById('budget-dest');
    destinationsData.forEach(dest => {
        const option = document.createElement('option');
        option.value = dest.id;
        option.textContent = `${dest.name}, ${dest.country}`;
        destSelect.appendChild(option);
    });

    // Restore last saved budget from localStorage
    const savedBudget = storageHandler.get('tripBudget');
    if (savedBudget) {
        setTimeout(() => {
            document.getElementById('budget-dest').value = savedBudget.dest || '';
            document.getElementById('budget-days').value = savedBudget.days || '';
            document.getElementById('daily-budget').value = savedBudget.daily || '';
            budgetForm.dispatchEvent(new Event('submit'));
        }, 0);
    }

    // Handle form submission
    budgetForm.addEventListener('submit', (e) => {
        e.preventDefault();

        const destValue = document.getElementById('budget-dest').value;
        const days = parseInt(document.getElementById('budget-days').value);
        const daily = parseInt(document.getElementById('daily-budget').value);

        if (!destValue) {
            alert('Please select a destination.');
            return;
        }
        if (isNaN(days) || days <= 0) {
            alert('Please enter a valid number of days (minimum 1).');
            return;
        }
        if (isNaN(daily)) {
            alert('Please select a daily budget range.');
            return;
        }

        const totalCost = days * daily;
        currentBudgetObj = { dest: destValue, days, daily, totalCost };

        animateCounter(totalDisplay, 0, totalCost, 1000);

        // Determine status based on daily $ range
        let statusText, statusColor, progressWidth;

        if (daily <= 100) {
            statusText = 'Status: Budget / Backpacker';
            statusColor = '#28a745';
            progressWidth = 20;
        } else if (daily <= 500) {
            statusText = 'Status: Budget / Standard';
            statusColor = '#8bc34a';
            progressWidth = 40;
        } else if (daily <= 1000) {
            statusText = 'Status: Moderate';
            statusColor = '#ffc107';
            progressWidth = 60;
        } else if (daily <= 5000) {
            statusText = 'Status: Premium';
            statusColor = '#ff9800';
            progressWidth = 80;
        } else {
            statusText = 'Status: Luxury';
            statusColor = '#dc3545';
            progressWidth = 100;
        }

        statusLabel.textContent = statusText;
        statusLabel.style.color = statusColor;
        progressBar.style.width = `${progressWidth}%`;
        progressBar.style.backgroundColor = statusColor;

        saveBtn.classList.remove('hidden');
        saveMsg.textContent = '';
    });

    // Save budget to localStorage
    saveBtn.addEventListener('click', () => {
        if (currentBudgetObj) {
            storageHandler.save('tripBudget', currentBudgetObj);
            saveMsg.textContent = 'Budget saved!';
            saveMsg.className = 'form-msg text-success';
        }
    });

    // Counts up from 0 to a number over a given duration
    function animateCounter(element, start, end, duration) {
        let startTimestamp = null;
        const step = (timestamp) => {
            if (!startTimestamp) startTimestamp = timestamp;
            const progress = Math.min((timestamp - startTimestamp) / duration, 1);
            element.innerText = Math.floor(progress * (end - start) + start).toLocaleString();
            if (progress < 1) window.requestAnimationFrame(step);
        };
        window.requestAnimationFrame(step);
    }
});
