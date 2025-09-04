document.addEventListener('DOMContentLoaded', () => {
    // DOM Elements
    const audioPlayer = document.getElementById('radioPlayer');
    const playPauseBtn = document.getElementById('playPauseBtn');
    const volumeSlider = document.getElementById('volumeSlider');
    const songTitle = document.getElementById('songTitle');
    const artistName = document.getElementById('artistName');
    const albumArt = document.getElementById('albumArt');
    
    // Set initial volume
    audioPlayer.volume = volumeSlider.value;
    
    // Play/Pause functionality
    playPauseBtn.addEventListener('click', togglePlayPause);
    
    // Volume control
    volumeSlider.addEventListener('input', (e) => {
        audioPlayer.volume = e.target.value;
    });
    
    // Toggle play/pause
    function togglePlayPause() {
        if (audioPlayer.paused) {
            audioPlayer.play()
                .then(() => {
                    updatePlayButton(true);
                    startMetadataPolling();
                })
                .catch(error => {
                    console.error('Error playing audio:', error);
                    alert('Error playing audio. Please check the stream URL and try again.');
                });
        } else {
            audioPlayer.pause();
            updatePlayButton(false);
            stopMetadataPolling();
        }
    }
    
    // Update play/pause button state
    function updatePlayButton(isPlaying) {
        const playIcon = playPauseBtn.querySelector('.play-icon');
        const pauseIcon = playPauseBtn.querySelector('.pause-icon');
        
        if (isPlaying) {
            playIcon.style.display = 'none';
            pauseIcon.style.display = 'inline';
            songTitle.classList.add('playing');
        } else {
            playIcon.style.display = 'inline';
            pauseIcon.style.display = 'none';
            songTitle.classList.remove('playing');
        }
    }
    
    // Metadata polling
    let metadataInterval;
    
    function startMetadataPolling() {
        // Initial fetch
        fetchMetadata();
        // Then poll every 30 seconds
        metadataInterval = setInterval(fetchMetadata, 30000);
    }
    
    function stopMetadataPolling() {
        if (metadataInterval) {
            clearInterval(metadataInterval);
        }
    }
    
    async function fetchMetadata() {
        try {
            const response = await fetch('/.netlify/functions/metadata');
            const data = await response.json();
            
            if (data && data.title) {
                updateNowPlaying(data);
            }
        } catch (error) {
            console.error('Error fetching metadata:', error);
        }
    }
    
    function updateNowPlaying(data) {
        // Update song title and artist
        songTitle.textContent = data.title || 'Unknown Track';
        artistName.textContent = data.artist || 'Netlify Radio';
        
        // Update album art if available
        if (data.artwork) {
            albumArt.src = data.artwork;
            albumArt.alt = `Album art for ${data.title || 'current track'}`;
        }
    }
    
    // Handle audio events
    audioPlayer.addEventListener('play', () => updatePlayButton(true));
    audioPlayer.addEventListener('pause', () => updatePlayButton(false));
    
    // Initial state
    updatePlayButton(false);
    
    // Try to play automatically (may be blocked by browser autoplay policies)
    const playPromise = audioPlayer.play();
    if (playPromise !== undefined) {
        playPromise.catch(() => {
            // Auto-play was prevented, show play button
            updatePlayButton(false);
        });
    }
});
