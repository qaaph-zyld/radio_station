# Netlify Radio

An open-source, self-hosted radio station platform that combines the power of Netlify's free hosting with a lightweight streaming server.

## Features

- 🎵 Modern, responsive web player with Now Playing information
- 📻 Schedule display with current show highlighting
- 🌐 Serverless functions for metadata fetching
- 🚀 Deploy with one click to Netlify
- 📱 PWA support for mobile devices
- 💡 Easy to customize and extend

## Quick Start

### 1. Set up the streaming server

On your VPS or Raspberry Pi:

```bash
git clone https://github.com/cheatsnake/airstation
cd airstation
cp .env.example .env
# Edit .env with your settings
docker compose up -d
```

### 2. Deploy to Netlify

[![Deploy to Netlify](https://www.netlify.com/img/deploy/button.svg)](https://app.netlify.com/start/deploy?repository=YOUR_REPO_URL)

### 3. Configure Environment Variables

In your Netlify site settings, set these environment variables:

```
STREAM_URL=https://your-stream-server.com/radio.mp3
API_KEY=your-secret-api-key
```

## Project Structure

```
.
├── netlify/
│   └── functions/         # Serverless functions
│       └── metadata.js    # Fetches now playing info
├── public/                # Static assets
│   ├── css/
│   │   └── style.css      # Main styles
│   ├── js/
│   │   ├── player.js      # Audio player logic
│   │   └── schedule.js    # Schedule display logic
│   └── images/            # Album art and logos
├── index.html             # Main HTML file
├── schedule.json          # Daily show schedule
├── netlify.toml           # Netlify configuration
└── package.json           # Dependencies and scripts
```

## Customization

### Update the Schedule

Edit the `schedule.json` file with your show times and details.

### Change the Theme

Modify the CSS variables in `public/css/style.css`:

```css
:root {
  --primary-color: #4a6fa5;
  --secondary-color: #2c3e50;
  --text-color: #333;
  --light-bg: #f5f7fa;
  --white: #ffffff;
}
```

### Update Metadata Source

Edit `netlify/functions/metadata.js` to connect to your streaming server's API.

## Development

1. Clone the repository
2. Install dependencies:
   ```bash
   npm install
   ```
3. Start the development server:
   ```bash
   netlify dev
   ```
4. Open http://localhost:8888 in your browser

## License

MIT

## Credits

- [AirStation](https://github.com/cheatsnake/airstation) - Lightweight radio server
- [Netlify](https://www.netlify.com/) - Hosting and serverless functions
