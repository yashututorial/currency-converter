# Currency Converter

A modern, real-time currency converter web application that fetches live exchange rates from an API.

## Features

- 🌍 Support for 12+ major currencies
- 💱 Real-time exchange rate updates
- 🔄 Quick currency swap functionality
- 📱 Responsive design for mobile and desktop
- 🎨 Beautiful gradient UI with smooth animations
- ⚡ Fast and lightweight

## Supported Currencies

- USD (US Dollar)
- EUR (Euro)
- GBP (British Pound)
- JPY (Japanese Yen)
- AUD (Australian Dollar)
- CAD (Canadian Dollar)
- CHF (Swiss Franc)
- CNY (Chinese Yuan)
- INR (Indian Rupee)
- MXN (Mexican Peso)
- SGD (Singapore Dollar)
- HKD (Hong Kong Dollar)

## How to Use

1. **Open the Application**
   - Simply open `index.html` in any modern web browser
   - No installation or setup required

2. **Convert Currency**
   - Enter the amount in the "Amount" field
   - Select the "From" currency
   - Select the "To" currency
   - The converted amount will appear automatically

3. **Swap Currencies**
   - Click the swap button (circular button between the currency selectors) to quickly reverse the conversion

## Technical Details

- **Frontend**: HTML5, CSS3, JavaScript (ES6+)
- **API**: ExchangeRate-API (Free tier)
- **No Dependencies**: Pure vanilla JavaScript, no frameworks required

## File Structure

```
currency-converter/
├── index.html      # Main HTML file with structure and form
├── style.css       # Styling with gradient background and animations
├── script.js       # JavaScript logic for currency conversion
└── README.md       # This file
```

## How It Works

1. The application fetches real-time exchange rates from `exchangerate-api.com`
2. When you change the base currency or enter an amount, it calculates the conversion
3. The current exchange rate is displayed below the input fields
4. Last update timestamp is shown at the bottom

## Browser Compatibility

Works on all modern browsers:
- Chrome/Edge (latest)
- Firefox (latest)
- Safari (latest)
- Mobile browsers (iOS Safari, Chrome)

## Free API Limitations

The ExchangeRate-API free tier allows:
- 1,500 requests per month
- Updated rates automatically

## Tips

- The exchange rates update whenever you change the base currency
- Rates are cached during the session for faster conversions of the same pair
- Use the swap button for quick bidirectional conversions

## Future Enhancements

Possible improvements:
- Add more currencies
- Implement rate history charts
- Add currency symbols and flags
- Offline support with stored rates
- Dark mode theme
- Currency amount presets

---

**Created**: April 2026
**License**: Open Source
