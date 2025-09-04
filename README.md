# Backlink Generator Frontend

A modern React-based frontend application for generating backlinks using multiple backlink services. Users can input URLs and keywords, and the application will generate backlinks from 35 different backlink services.

## Features

- ✅ **Multiple URL/Keyword Pairs**: Add multiple URLs with their respective keywords
- ✅ **Dynamic Form**: Add or remove URL/keyword pairs with a simple + button
- ✅ **35 Backlink Services**: Integration with 35 different backlink generation services
- ✅ **Real-time Results**: Live display of generated backlinks with counts
- ✅ **Copy to Clipboard**: Easy copying of generated backlink URLs
- ✅ **Responsive Design**: Works on desktop and mobile devices
- ✅ **Modern UI**: Clean, professional interface with smooth animations

## Backlink Services Included

The application integrates with 35 backlink services including:
- SearchEngineReports.net
- IndexKings.com
- Backlinkr.net
- SmallSEOTools.com
- SiteChecker.pro
- And 30 more services...

## Installation & Setup

### Quick Start (Windows)
1. Double-click `start.bat` to install dependencies and start both frontend and backend

### Quick Start (Mac/Linux)
1. Run `chmod +x start.sh && ./start.sh` to install dependencies and start both frontend and backend

### Manual Setup

1. **Install Dependencies**
   ```bash
   npm install
   ```

2. **Start Both Frontend and Backend**
   ```bash
   npm run dev
   ```
   This will start:
   - Backend API server on `http://localhost:5000`
   - Frontend React app on `http://localhost:3000`

3. **Alternative: Start Services Separately**
   ```bash
   # Terminal 1 - Start Backend
   npm run server
   
   # Terminal 2 - Start Frontend
   npm start
   ```

4. **Open in Browser**
   Navigate to `http://localhost:3000`

## Usage

1. **Add URLs and Keywords**
   - Enter your website URL in the first field
   - Add comma-separated keywords in the second field
   - Click the "+" button to add more URL/keyword pairs

2. **Generate Backlinks**
   - Click "Generate Backlinks" to start the process
   - The application will process each URL with all 35 backlink services
   - Results will appear in real-time

3. **View and Copy Results**
   - View all generated backlinks in the results list
   - Click "Copy" to copy individual backlink URLs
   - See total count of generated backlinks

## Project Structure

```
backlink_project/
├── public/
│   └── index.html
├── src/
│   ├── App.js          # Main application component
│   ├── App.css         # Component-specific styles
│   ├── index.js        # React entry point
│   └── index.css       # Global styles
├── package.json        # Dependencies and scripts
└── README.md          # This file
```

## Technologies Used

### Frontend
- **React 18** - Frontend framework
- **Lucide React** - Modern icon library
- **CSS3** - Styling with modern features
- **JavaScript ES6+** - Modern JavaScript features

### Backend
- **Node.js** - Runtime environment
- **Express.js** - Web framework
- **CORS** - Cross-origin resource sharing
- **Axios** - HTTP client for API calls

## Customization

### Adding New Backlink Services

To add new backlink services, update the `BACKLINK_SERVICES` array in `src/App.js`:

```javascript
const BACKLINK_SERVICES = [
  'https://your-new-service.com/backlink-maker',
  // ... existing services
];
```

### Styling

The application uses CSS modules and custom properties. Main styles are in:
- `src/index.css` - Global styles
- `src/App.css` - Component-specific styles

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## Development

### Available Scripts

- `npm start` - Runs the app in development mode
- `npm build` - Builds the app for production
- `npm test` - Launches the test runner
- `npm eject` - Ejects from Create React App (one-way operation)

## Production Build

To create a production build:

```bash
npm run build
```

This builds the app for production to the `build` folder.

## License

This project is created for backlink generation purposes. Please ensure you comply with the terms of service of all backlink services used.
