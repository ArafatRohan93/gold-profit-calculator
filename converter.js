document.addEventListener('DOMContentLoaded', () => {
    // Theme toggle logic
    const themeToggle = document.getElementById('themeToggle');
    const moonIcon = document.getElementById('moon-icon');
    const sunIcon = document.getElementById('sun-icon');
    
    // Check saved theme or system preference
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

    // Converter logic
    const gramInput = document.getElementById('gramInput');
    const voriInput = document.getElementById('voriInput');
    const anaInput = document.getElementById('anaInput');
    const rotiInput = document.getElementById('rotiInput');
    const resetBtn = document.getElementById('resetConverterBtn');

    const GRAMS_PER_VORI = 11.6638;
    const ANA_PER_VORI = 16;
    const ROTI_PER_ANA = 6;
    const ROTI_PER_VORI = 96;

    let isUpdating = false;

    function formatNumber(num) {
        return Number.isInteger(num) ? num.toString() : num.toFixed(4).replace(/\.?0+$/, '');
    }

    function updateFromGrams(gramsStr) {
        if (isUpdating) return;
        const grams = parseFloat(gramsStr);
        if (isNaN(grams)) {
            clearInputs();
            return;
        }

        isUpdating = true;
        const vori = grams / GRAMS_PER_VORI;
        const ana = vori * ANA_PER_VORI;
        const roti = vori * ROTI_PER_VORI;

        voriInput.value = formatNumber(vori);
        anaInput.value = formatNumber(ana);
        rotiInput.value = formatNumber(roti);
        isUpdating = false;
    }

    function updateFromVori(voriStr) {
        if (isUpdating) return;
        const vori = parseFloat(voriStr);
        if (isNaN(vori)) {
            clearInputs();
            return;
        }

        isUpdating = true;
        const grams = vori * GRAMS_PER_VORI;
        const ana = vori * ANA_PER_VORI;
        const roti = vori * ROTI_PER_VORI;

        gramInput.value = formatNumber(grams);
        anaInput.value = formatNumber(ana);
        rotiInput.value = formatNumber(roti);
        isUpdating = false;
    }

    function updateFromAna(anaStr) {
        if (isUpdating) return;
        const ana = parseFloat(anaStr);
        if (isNaN(ana)) {
            clearInputs();
            return;
        }

        isUpdating = true;
        const vori = ana / ANA_PER_VORI;
        const grams = vori * GRAMS_PER_VORI;
        const roti = ana * ROTI_PER_ANA;

        gramInput.value = formatNumber(grams);
        voriInput.value = formatNumber(vori);
        rotiInput.value = formatNumber(roti);
        isUpdating = false;
    }

    function updateFromRoti(rotiStr) {
        if (isUpdating) return;
        const roti = parseFloat(rotiStr);
        if (isNaN(roti)) {
            clearInputs();
            return;
        }

        isUpdating = true;
        const vori = roti / ROTI_PER_VORI;
        const grams = vori * GRAMS_PER_VORI;
        const ana = roti / ROTI_PER_ANA;

        gramInput.value = formatNumber(grams);
        voriInput.value = formatNumber(vori);
        anaInput.value = formatNumber(ana);
        isUpdating = false;
    }

    function clearInputs() {
        if (isUpdating) return;
        isUpdating = true;
        gramInput.value = '';
        voriInput.value = '';
        anaInput.value = '';
        rotiInput.value = '';
        isUpdating = false;
    }

    gramInput.addEventListener('input', (e) => updateFromGrams(e.target.value));
    voriInput.addEventListener('input', (e) => updateFromVori(e.target.value));
    anaInput.addEventListener('input', (e) => updateFromAna(e.target.value));
    rotiInput.addEventListener('input', (e) => updateFromRoti(e.target.value));

    resetBtn.addEventListener('click', () => {
        isUpdating = false;
        clearInputs();
    });
});
