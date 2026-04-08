document.addEventListener('DOMContentLoaded', () => {
    // DOM Elements
    const costPriceInput = document.getElementById('costPrice');
    const desiredProfitInput = document.getElementById('desiredProfit');
    const platformFeeInput = document.getElementById('platformFee');
    const resetBtn = document.getElementById('resetBtn');
    const copyBtn = document.getElementById('copyBtn');
    const sellingPriceResult = document.getElementById('sellingPriceResult');
    const netProfitResult = document.getElementById('netProfitResult');
    const feeError = document.getElementById('feeError');
    const toast = document.getElementById('toast');
    
    // Theme toggle elements
    const themeToggle = document.getElementById('themeToggle');
    const moonIcon = document.getElementById('moon-icon');
    const sunIcon = document.getElementById('sun-icon');

    // Initialize application
    initTheme();
    loadFromLocalStorage();
    calculateResults(); // Calculate initial state if data exists

    // Event Listeners
    [costPriceInput, desiredProfitInput, platformFeeInput].forEach(input => {
        input.addEventListener('input', () => {
            validateInput(input);
            calculateResults();
        });
    });

    resetBtn.addEventListener('click', () => {
        costPriceInput.value = '';
        desiredProfitInput.value = '';
        platformFeeInput.value = '';
        
        [costPriceInput, desiredProfitInput, platformFeeInput].forEach(input => {
            input.classList.remove('invalid');
        });
        feeError.style.display = 'none';
        
        calculateResults();
        localStorage.removeItem('calculatorState');
    });

    copyBtn.addEventListener('click', copyToClipboard);

    themeToggle.addEventListener('click', toggleTheme);
    themeToggle.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            toggleTheme();
        }
    });

    // Validations
    function validateInput(input) {
        let value = parseFloat(input.value);
        
        // Remove invalid class initially
        input.classList.remove('invalid');
        
        if (input.id === 'platformFee') {
            feeError.style.display = 'none';
            if (value >= 100) {
                input.classList.add('invalid');
                feeError.style.display = 'block';
            } else if (value < 0) {
                input.classList.add('invalid');
            }
        } else {
            if (value < 0) {
                input.classList.add('invalid');
            }
        }
    }

    // Core Calculation Logic
    function calculateResults() {
        const costStr = costPriceInput.value;
        const profitStr = desiredProfitInput.value;
        const feeStr = platformFeeInput.value;
        
        // Parse floats, default to 0 if NaN
        const cost = costStr === '' ? 0 : parseFloat(costStr);
        const profitPct = profitStr === '' ? 0 : parseFloat(profitStr);
        const feePct = feeStr === '' ? 0 : parseFloat(feeStr);

        // Check for invalid inputs that would break calculation
        if (cost < 0 || profitPct < 0 || feePct < 0 || feePct >= 100 || isNaN(cost) || isNaN(profitPct) || isNaN(feePct)) {
            sellingPriceResult.textContent = '0.00';
            netProfitResult.textContent = '0.00';
            copyBtn.disabled = true;
            return;
        }

        // Only calculate if Cost is > 0
        if (cost > 0) {
            // Formula provided: Required Price = Cost × (1 + Profit%) ÷ (1 − Fee%)
            // Since inputs are in percentage (e.g. 10 for 10%), divide by 100
            const profitDec = profitPct / 100;
            const feeDec = feePct / 100;

            const requiredPrice = (cost * (1 + profitDec)) / (1 - feeDec);
            
            // Net Profit in BDT = Required Price - Cost - (Fee * Required Price)
            const netProfit = requiredPrice - cost - (feeDec * requiredPrice);

            // Update UI
            sellingPriceResult.textContent = formatCurrency(requiredPrice);
            netProfitResult.textContent = formatCurrency(netProfit);
            
            // Enable Copy Button
            copyBtn.disabled = false;
            
            // Save state
            saveToLocalStorage();
        } else {
            sellingPriceResult.textContent = '0.00';
            netProfitResult.textContent = '0.00';
            copyBtn.disabled = true;
            
            // Still save state even if they cleared inputs
            saveToLocalStorage();
        }
    }

    // Formatting utilities
    function formatCurrency(value) {
        return value.toFixed(2).replace(/\B(?=(\d{3})+(?!\d))/g, ",");
    }

    // Storage logic
    function saveToLocalStorage() {
        const state = {
            cost: costPriceInput.value,
            profit: desiredProfitInput.value,
            fee: platformFeeInput.value
        };
        localStorage.setItem('calculatorState', JSON.stringify(state));
    }

    function loadFromLocalStorage() {
        const savedState = localStorage.getItem('calculatorState');
        if (savedState) {
            try {
                const state = JSON.parse(savedState);
                if (state.cost) costPriceInput.value = state.cost;
                if (state.profit) desiredProfitInput.value = state.profit;
                if (state.fee) platformFeeInput.value = state.fee;
            } catch (e) {
                console.error("Could not parse local storage data", e);
            }
        }
    }

    // Clipboard feature
    function copyToClipboard() {
        if (copyBtn.disabled) return;
        
        const price = sellingPriceResult.textContent;
        // Strip commas for raw copy if preferred, or keep as formatted
        const textToCopy = `Required Selling Price: ৳${price}`;
        
        navigator.clipboard.writeText(textToCopy).then(() => {
            showToast();
        }).catch(err => {
            console.error('Failed to copy text: ', err);
        });
    }

    function showToast() {
        toast.classList.add('show');
        setTimeout(() => {
            toast.classList.remove('show');
        }, 3000);
    }

    // Theme logic
    function initTheme() {
        const savedTheme = localStorage.getItem('theme');
        // Check system preference if no saved theme
        const prefersDark = window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;
        
        if (savedTheme === 'dark' || (!savedTheme && prefersDark)) {
            document.documentElement.setAttribute('data-theme', 'dark');
            moonIcon.style.display = 'none';
            sunIcon.style.display = 'block';
        } else {
            document.documentElement.setAttribute('data-theme', 'light');
            moonIcon.style.display = 'block';
            sunIcon.style.display = 'none';
        }
    }

    function toggleTheme() {
        const isDark = document.documentElement.getAttribute('data-theme') === 'dark';
        
        if (isDark) {
            document.documentElement.setAttribute('data-theme', 'light');
            localStorage.setItem('theme', 'light');
            moonIcon.style.display = 'block';
            sunIcon.style.display = 'none';
        } else {
            document.documentElement.setAttribute('data-theme', 'dark');
            localStorage.setItem('theme', 'dark');
            moonIcon.style.display = 'none';
            sunIcon.style.display = 'block';
        }
    }
});
