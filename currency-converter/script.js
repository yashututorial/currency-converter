// API Configuration - Using exchangerate-api.com (free tier)
const API_BASE = 'https://api.exchangerate-api.com/v4/latest/';

// DOM Elements
const fromAmountInput = document.getElementById('fromAmount');
const toAmountInput = document.getElementById('toAmount');
const fromCurrencySelect = document.getElementById('fromCurrency');
const toCurrencySelect = document.getElementById('toCurrency');
const rateInfoDisplay = document.getElementById('rateInfo');
const lastUpdateDisplay = document.getElementById('lastUpdate');
const swapButton = document.getElementById('swapBtn');

// Cache for exchange rates
let exchangeRates = {};
let lastUpdateTime = null;

/**
 * Fetch exchange rates from the API
 */
async function fetchExchangeRates(baseCurrency) {
    try {
        const response = await fetch(`${API_BASE}${baseCurrency}`);
        
        if (!response.ok) {
            throw new Error(`API error: ${response.status}`);
        }
        
        const data = await response.json();
        exchangeRates = data.rates;
        lastUpdateTime = new Date();
        
        updateRateDisplay();
        convertCurrency();
        
    } catch (error) {
        console.error('Error fetching exchange rates:', error);
        rateInfoDisplay.textContent = 'Error loading exchange rates. Please try again.';
        rateInfoDisplay.style.color = '#e74c3c';
    }
}

/**
 * Update the exchange rate display
 */
function updateRateDisplay() {
    const fromCurrency = fromCurrencySelect.value;
    const toCurrency = toCurrencySelect.value;
    
    if (exchangeRates[toCurrency]) {
        const rate = exchangeRates[toCurrency];
        const rateFixed = rate.toFixed(4);
        rateInfoDisplay.textContent = `1 ${fromCurrency} = ${rateFixed} ${toCurrency}`;
        rateInfoDisplay.style.color = '#667eea';
    }
    
    if (lastUpdateTime) {
        lastUpdateDisplay.textContent = `Last updated: ${lastUpdateTime.toLocaleTimeString()}`;
    }
}

/**
 * Convert currency
 */
function convertCurrency() {
    const fromAmount = parseFloat(fromAmountInput.value) || 0;
    const toCurrency = toCurrencySelect.value;
    
    if (exchangeRates[toCurrency]) {
        const convertedAmount = (fromAmount * exchangeRates[toCurrency]).toFixed(2);
        toAmountInput.value = convertedAmount;
    } else {
        toAmountInput.value = '0.00';
    }
}

/**
 * Swap currencies
 */
function swapCurrencies() {
    // Swap the currency selections
    const temp = fromCurrencySelect.value;
    fromCurrencySelect.value = toCurrencySelect.value;
    toCurrencySelect.value = temp;
    
    // Swap the amounts
    const tempAmount = fromAmountInput.value;
    fromAmountInput.value = toAmountInput.value;
    
    // Fetch new rates and convert
    fetchExchangeRates(fromCurrencySelect.value);
}

/**
 * Event Listeners
 */
fromAmountInput.addEventListener('input', convertCurrency);
fromCurrencySelect.addEventListener('change', () => {
    fetchExchangeRates(fromCurrencySelect.value);
});
toCurrencySelect.addEventListener('change', updateRateDisplay);
swapButton.addEventListener('click', swapCurrencies);

// Initialize with default currencies (USD to EUR)
fetchExchangeRates(fromCurrencySelect.value);
