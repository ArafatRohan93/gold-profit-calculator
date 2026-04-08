document.addEventListener('DOMContentLoaded', () => {
    // Theme toggle logic
    const themeToggle = document.getElementById('themeToggle');
    const moonIcon = document.getElementById('moon-icon');
    const sunIcon = document.getElementById('sun-icon');

    const savedTheme = localStorage.getItem('theme');
    const systemPrefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;

    if (savedTheme === 'dark' || (!savedTheme && systemPrefersDark)) {
        document.documentElement.setAttribute('data-theme', 'dark');
        moonIcon.style.display = 'none';
        sunIcon.style.display = 'block';
    }

    themeToggle.addEventListener('click', () => {
        const currentTheme = document.documentElement.getAttribute('data-theme');
        const newTheme = currentTheme === 'dark' ? 'light' : 'dark';

        document.documentElement.setAttribute('data-theme', newTheme);
        localStorage.setItem('theme', newTheme);

        if (newTheme === 'dark') {
            moonIcon.style.display = 'none';
            sunIcon.style.display = 'block';
        } else {
            moonIcon.style.display = 'block';
            sunIcon.style.display = 'none';
        }
    });

    // Exchange logic
    const weightInput = document.getElementById('oldGoldWeight');
    const weightUnitSelect = document.getElementById('weightUnit');
    const marketPriceInput = document.getElementById('marketPrice');
    const deductionInput = document.getElementById('deductionPercent');
    const resetBtn = document.getElementById('resetExchangeBtn');

    const grossValueEl = document.getElementById('grossValueResult');
    const deductionAmountEl = document.getElementById('deductionAmountResult');
    const netPayableEl = document.getElementById('netPayableResult');

    function formatCurrency(amount) {
        return new Intl.NumberFormat('en-IN', {
            minimumFractionDigits: 2,
            maximumFractionDigits: 2
        }).format(amount);
    }

    function calculateExchange() {
        const weight = parseFloat(weightInput.value);
        const price = parseFloat(marketPriceInput.value);
        let deductionPercent = parseFloat(deductionInput.value);

        if (isNaN(weight) || isNaN(price)) {
            grossValueEl.textContent = '0.00';
            deductionAmountEl.textContent = '0.00';
            netPayableEl.textContent = '0.00';
            return;
        }

        if (isNaN(deductionPercent) || deductionPercent < 0) {
            deductionPercent = 0;
        } else if (deductionPercent > 100) {
            deductionPercent = 100;
        }

        const grossValue = weight * price;
        const deductionAmount = grossValue * (deductionPercent / 100);
        const netValue = grossValue - deductionAmount;

        grossValueEl.textContent = formatCurrency(grossValue);
        deductionAmountEl.textContent = formatCurrency(deductionAmount);
        netPayableEl.textContent = formatCurrency(netValue);
    }

    weightInput.addEventListener('input', calculateExchange);
    marketPriceInput.addEventListener('input', calculateExchange);
    deductionInput.addEventListener('input', calculateExchange);
    weightUnitSelect.addEventListener('change', calculateExchange); // If they want to just keep the value but change the mindset

    resetBtn.addEventListener('click', () => {
        weightInput.value = '';
        marketPriceInput.value = '';
        deductionInput.value = '';
        weightUnitSelect.value = 'gram';
        calculateExchange();
    });
});
