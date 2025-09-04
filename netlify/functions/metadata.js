const fetch = require('node-fetch');

exports.handler = async function(event, context) {
    try {
        // In a real implementation, you would fetch this from your radio server's API
        // For now, we'll return mock data
        const mockData = {
            title: 'Sample Radio Show',
            artist: 'DJ Netlify',
            album: 'Live Sessions',
            artwork: 'https://via.placeholder.com/500',
            listeners: 42,
            bitrate: '128 kbps',
            genre: 'Electronic',
            now_playing: {
                title: 'Sample Track',
                artist: 'Sample Artist',
                album: 'Sample Album',
                duration: 180,
                played_at: Math.floor(Date.now() / 1000) - 60 // 1 minute ago
            }
        };

        // In a real implementation, you would do something like:
        // const response = await fetch('http://your-radio-server:8000/api/nowplaying/1');
        // const data = await response.json();
        
        // For now, we'll use the mock data
        const data = mockData;

        return {
            statusCode: 200,
            headers: {
                'Content-Type': 'application/json',
                'Access-Control-Allow-Origin': '*',
                'Access-Control-Allow-Headers': 'Content-Type',
                'Access-Control-Allow-Methods': 'GET, OPTIONS'
            },
            body: JSON.stringify({
                title: data.now_playing?.title || data.title,
                artist: data.now_playing?.artist || data.artist,
                album: data.album,
                artwork: data.artwork || 'https://via.placeholder.com/500',
                listeners: data.listeners,
                bitrate: data.bitrate,
                genre: data.genre,
                timestamp: new Date().toISOString()
            })
        };
    } catch (error) {
        console.error('Error in metadata function:', error);
        
        return {
            statusCode: 500,
            headers: {
                'Content-Type': 'application/json',
                'Access-Control-Allow-Origin': '*'
            },
            body: JSON.stringify({
                error: 'Failed to fetch metadata',
                details: error.message
            })
        };
    }
};
