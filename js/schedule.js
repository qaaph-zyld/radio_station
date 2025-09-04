document.addEventListener('DOMContentLoaded', () => {
    const scheduleList = document.getElementById('scheduleList');
    
    // Fetch and display the schedule
    async function loadSchedule() {
        try {
            const response = await fetch('/schedule.json');
            const schedule = await response.json();
            
            if (Array.isArray(schedule) && schedule.length > 0) {
                renderSchedule(schedule);
            } else {
                scheduleList.innerHTML = '<div class="no-shows">No scheduled shows for today.</div>';
            }
        } catch (error) {
            console.error('Error loading schedule:', error);
            scheduleList.innerHTML = '<div class="error">Failed to load schedule. Please try again later.</div>';
        }
    }
    
    // Render the schedule
    function renderSchedule(schedule) {
        // Clear loading state
        scheduleList.innerHTML = '';
        
        // Get current time
        const now = new Date();
        const currentTime = now.getHours() * 60 + now.getMinutes();
        let currentShow = null;
        
        // Create schedule items
        schedule.forEach(show => {
            const [startHour, startMinute] = show.startTime.split(':').map(Number);
            const [endHour, endMinute] = show.endTime.split(':').map(Number);
            
            const startTimeInMinutes = startHour * 60 + startMinute;
            const endTimeInMinutes = endHour * 60 + endMinute;
            
            // Check if this show is currently playing
            const isCurrentShow = currentTime >= startTimeInMinutes && currentTime < endTimeInMinutes;
            
            const scheduleItem = document.createElement('div');
            scheduleItem.className = `schedule-item ${isCurrentShow ? 'current-show' : ''}`;
            
            // Format time display
            const startTimeFormatted = formatTime(startHour, startMinute);
            const endTimeFormatted = formatTime(endHour, endMinute);
            
            scheduleItem.innerHTML = `
                <div class="schedule-time">${startTimeFormatted} - ${endTimeFormatted}</div>
                <div class="schedule-show">
                    <h3>${show.title}</h3>
                    ${show.host ? `<p class="host">Hosted by ${show.host}</p>` : ''}
                    ${show.description ? `<p class="description">${show.description}</p>` : ''}
                </div>
                ${isCurrentShow ? '<div class="now-playing-badge">🔴 LIVE</div>' : ''}
            `;
            
            if (isCurrentShow) {
                currentShow = show;
                scheduleItem.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
            }
            
            scheduleList.appendChild(scheduleItem);
        });
        
        // Update now playing section if there's a current show
        if (currentShow) {
            updateNowPlayingFromSchedule(currentShow);
        }
    }
    
    // Helper function to format time (e.g., 14:30 → 2:30 PM)
    function formatTime(hours, minutes) {
        const period = hours >= 12 ? 'PM' : 'AM';
        const displayHours = hours % 12 || 12;
        return `${displayHours}:${minutes.toString().padStart(2, '0')} ${period}`;
    }
    
    // Update the now playing section with show info
    function updateNowPlayingFromSchedule(show) {
        const songTitle = document.getElementById('songTitle');
        const artistName = document.getElementById('artistName');
        
        if (show.title) songTitle.textContent = show.title;
        if (show.host) artistName.textContent = `Hosted by ${show.host}`;
    }
    
    // Load the schedule when the page loads
    loadSchedule();
    
    // Refresh the schedule every 5 minutes
    setInterval(loadSchedule, 5 * 60 * 1000);
});
