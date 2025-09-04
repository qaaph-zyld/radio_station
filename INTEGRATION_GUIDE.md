# Radio Station Integration Guide

## Overview
This document provides all necessary information for integrating the radio player into the website at https://glas-ulice.netlify.app/. The integration includes a responsive audio player with play/pause controls, volume adjustment, and now playing information.

## Files to Be Integrated

### 1. HTML Structure
Add the following HTML where you want the radio player to appear:

```html
<div class="radio-player-container">
    <div class="radio-player">
        <h3>Glas Ulice Radio</h3>
        <audio id="radio-stream" preload="none">
            <source src="YOUR_STREAM_URL_HERE" type="audio/mpeg">
            Your browser does not support the audio element.
        </audio>
        <div class="now-playing">
            <span class="status">🔴 LIVE</span>
            <span class="track-info">Now Playing: <span id="current-track">Loading...</span></span>
        </div>
        <div class="player-controls">
            <button id="play-btn" class="control-btn" aria-label="Play/Pause">
                <span class="play-icon">▶</span>
                <span class="pause-icon" style="display: none;">❚❚</span>
            </button>
            <div class="volume-control">
                <span class="volume-icon">🔊</span>
                <input type="range" id="volume-slider" min="0" max="1" step="0.1" value="0.8" aria-label="Volume control">
            </div>
        </div>
    </div>
</div>
```

### 2. CSS Styling
Add the following CSS to your stylesheet:

```css
.radio-player-container {
    font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Oxygen, Ubuntu, Cantarell, sans-serif;
    max-width: 100%;
    margin: 20px auto;
    padding: 20px;
}

.radio-player {
    background: #2d2d2d;
    border-radius: 12px;
    padding: 20px;
    color: white;
    box-shadow: 0 4px 12px rgba(0, 0, 0, 0.2);
}

.radio-player h3 {
    margin: 0 0 15px 0;
    color: #fff;
    font-size: 1.4em;
}

.now-playing {
    display: flex;
    align-items: center;
    margin-bottom: 15px;
    font-size: 0.95em;
}

.status {
    background: #ff4d4d;
    color: white;
    padding: 3px 8px;
    border-radius: 4px;
    font-size: 0.8em;
    margin-right: 10px;
    font-weight: bold;
}

.player-controls {
    display: flex;
    align-items: center;
    gap: 15px;
}

.control-btn {
    background: #4CAF50;
    border: none;
    color: white;
    width: 40px;
    height: 40px;
    border-radius: 50%;
    font-size: 16px;
    cursor: pointer;
    display: flex;
    align-items: center;
    justify-content: center;
    transition: background 0.2s;
}

.control-btn:hover {
    background: #45a049;
}

.volume-control {
    display: flex;
    align-items: center;
    gap: 8px;
    flex-grow: 1;
}

.volume-control input[type="range"] {
    -webkit-appearance: none;
    width: 100%;
    height: 4px;
    border-radius: 2px;
    background: #555;
    outline: none;
}

.volume-control input[type="range"]::-webkit-slider-thumb {
    -webkit-appearance: none;
    width: 16px;
    height: 16px;
    border-radius: 50%;
    background: #4CAF50;
    cursor: pointer;
}

/* Responsive Design */
@media (max-width: 480px) {
    .radio-player {
        padding: 15px;
    }
    
    .player-controls {
        flex-direction: column;
        align-items: flex-start;
    }
    
    .volume-control {
        width: 100%;
    }
}
```

### 3. JavaScript Functionality
Add the following JavaScript to handle player functionality:

```javascript
document.addEventListener('DOMContentLoaded', function() {
    const audio = document.getElementById('radio-stream');
    const playBtn = document.getElementById('play-btn');
    const volumeSlider = document.getElementById('volume-slider');
    const currentTrack = document.getElementById('current-track');
    const playIcon = playBtn.querySelector('.play-icon');
    const pauseIcon = playBtn.querySelector('.pause-icon');

    // Set initial volume
    audio.volume = volumeSlider.value;

    // Play/Pause functionality
    playBtn.addEventListener('click', function() {
        if (audio.paused) {
            audio.play()
                .then(() => {
                    playIcon.style.display = 'none';
                    pauseIcon.style.display = 'inline';
                })
                .catch(error => {
                    console.error('Error playing audio:', error);
                    alert('Error: Could not play the stream. Please check your connection.');
                });
        } else {
            audio.pause();
            playIcon.style.display = 'inline';
            pauseIcon.style.display = 'none';
        }
    });

    // Volume control
    volumeSlider.addEventListener('input', function() {
        audio.volume = this.value;
        // Save volume preference
        localStorage.setItem('radioVolume', this.value);
    });

    // Load saved volume preference
    const savedVolume = localStorage.getItem('radioVolume');
    if (savedVolume !== null) {
        audio.volume = savedVolume;
        volumeSlider.value = savedVolume;
    }

    // Handle audio errors
    audio.addEventListener('error', function() {
        console.error('Audio error:', audio.error);
        currentTrack.textContent = 'Error: Could not load stream';
    });

    // Update now playing information (if API is available)
    function updateNowPlaying() {
        // Replace this with actual API call to get current track
        // Example:
        // fetch('YOUR_API_ENDPOINT/nowplaying')
        //     .then(response => response.json())
        //     .then(data => {
        //         currentTrack.textContent = data.title || 'Live Stream';
        //     })
        //     .catch(error => {
        //         console.error('Error fetching now playing:', error);
        //         currentTrack.textContent = 'Live Stream';
        //     });
        
        // For now, just show "Live Stream"
        currentTrack.textContent = 'Live Stream';
    }

    // Update now playing info every 30 seconds
    updateNowPlaying();
    setInterval(updateNowPlaying, 30000);
});
```

## Implementation Notes

1. **Stream URL**:
   - Replace `YOUR_STREAM_URL_HERE` in the HTML with your actual radio stream URL.
   - Common stream formats: `.mp3`, `.aac`, `.ogg`, `.m3u8`

2. **Now Playing Information**:
   - The code includes a placeholder for now playing information.
   - To implement this, you'll need to:
     1. Set up an API endpoint that returns the current track information
     2. Uncomment and update the `updateNowPlaying()` function with your API endpoint

3. **Browser Support**:
   - The player works in all modern browsers
   - For iOS devices, ensure the stream is served over HTTPS
   - Consider adding a fallback message for unsupported browsers

4. **Performance**:
   - The player is lightweight and shouldn't impact page load times
   - Audio is loaded only when the user clicks play (preload="none")

5. **Accessibility**:
   - Includes ARIA labels for better screen reader support
   - Keyboard navigable controls
   - High contrast design

## Testing
Before deploying, test the following:
- [ ] Play/Pause functionality
- [ ] Volume control
- [ ] Mobile responsiveness
- [ ] Different browsers (Chrome, Firefox, Safari, Edge)
- [ ] Different devices (desktop, tablet, mobile)
- [ ] Offline behavior
- [ ] Stream recovery after connection loss

## Troubleshooting

1. **No Sound**
   - Check if the stream URL is correct and accessible
   - Verify the stream is not muted in the browser
   - Check browser console for any errors

2. **Playback Issues on iOS**
   - iOS requires user interaction before playing audio
   - Make sure the play button is clearly visible and tappable

3. **CORS Issues**
   - If you encounter CORS errors, you may need to:
     - Configure CORS headers on your streaming server
     - Or set up a proxy server

## Future Enhancements

1. **Visualizer**: Add a waveform or equalizer visualization
2. **Playback Speed**: Add controls for playback speed
3. **Sleep Timer**: Add a sleep timer function
4. **Favorites**: Allow users to save favorite stations
5. **Themes**: Add light/dark theme support
6. **Offline Mode**: Cache recently played segments for offline listening

## Contact
For any issues or questions, please contact the development team.

---
*Last Updated: September 4, 2025*
