/**
 * Custom Video Player JavaScript
 * Features: URL loading, custom controls, keyboard shortcuts, subtitles, quality selection
 */

class VideoPlayer {
    constructor() {
        // Get DOM elements
        this.video = document.getElementById('videoPlayer');
        this.videoUrl = document.getElementById('videoUrl');
        this.loadVideoBtn = document.getElementById('loadVideo');
        this.playPauseBtn = document.getElementById('playPauseBtn');
        this.stopBtn = document.getElementById('stopBtn');
        this.muteBtn = document.getElementById('muteBtn');
        this.volumeSlider = document.getElementById('volumeSlider');
        this.fullscreenBtn = document.getElementById('fullscreenBtn');
        this.playbackSpeed = document.getElementById('playbackSpeed');
        this.qualitySelect = document.getElementById('qualitySelect');
        this.progressBar = document.getElementById('progressBar');
        this.progressFilled = document.getElementById('progressFilled');
        this.progressHandle = document.getElementById('progressHandle');
        this.currentTimeDisplay = document.getElementById('currentTime');
        this.totalTimeDisplay = document.getElementById('totalTime');
        this.controlsOverlay = document.getElementById('controlsOverlay');
        this.loadingIndicator = document.getElementById('loadingIndicator');
        this.subtitleFile = document.getElementById('subtitleFile');
        this.toggleSubtitlesBtn = document.getElementById('toggleSubtitles');
        this.subtitleTrack = document.getElementById('subtitleTrack');

        // Player state
        this.isDragging = false;
        this.controlsTimeout = null;
        this.isFullscreen = false;
        this.subtitlesEnabled = false;

        // Quality sources (example structure)
        this.qualitySources = {
            '720p': '',
            '480p': '',
            '360p': ''
        };

        // Initialize player
        this.init();
    }

    init() {
        this.setupEventListeners();
        this.setupKeyboardShortcuts();
        this.updateVolumeDisplay();
    }

    setupEventListeners() {
        // Load video button
        this.loadVideoBtn.addEventListener('click', () => this.loadVideo());
        this.videoUrl.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') this.loadVideo();
        });

        // Play/Pause button
        this.playPauseBtn.addEventListener('click', () => this.togglePlayPause());

        // Stop button
        this.stopBtn.addEventListener('click', () => this.stopVideo());

        // Mute button
        this.muteBtn.addEventListener('click', () => this.toggleMute());

        // Volume slider
        this.volumeSlider.addEventListener('input', () => this.updateVolume());

        // Fullscreen button
        this.fullscreenBtn.addEventListener('click', () => this.toggleFullscreen());

        // Playback speed
        this.playbackSpeed.addEventListener('change', () => this.updatePlaybackSpeed());

        // Quality selection
        this.qualitySelect.addEventListener('change', () => this.changeQuality());

        // Progress bar
        this.progressBar.addEventListener('mousedown', (e) => this.startDragging(e));
        this.progressBar.addEventListener('click', (e) => this.seekToPosition(e));
        document.addEventListener('mousemove', (e) => this.handleDragging(e));
        document.addEventListener('mouseup', () => this.stopDragging());

        // Video events
        this.video.addEventListener('loadstart', () => this.showLoading());
        this.video.addEventListener('loadedmetadata', () => this.onMetadataLoaded());
        this.video.addEventListener('canplay', () => this.hideLoading());
        this.video.addEventListener('timeupdate', () => this.updateProgress());
        this.video.addEventListener('ended', () => this.onVideoEnded());
        this.video.addEventListener('play', () => this.updatePlayPauseButton());
        this.video.addEventListener('pause', () => this.updatePlayPauseButton());
        this.video.addEventListener('volumechange', () => this.updateVolumeDisplay());

        // Controls overlay
        this.video.addEventListener('mousemove', () => this.showControls());
        this.controlsOverlay.addEventListener('mousemove', () => this.showControls());
        this.video.addEventListener('mouseleave', () => this.hideControlsDelayed());

        // Subtitle file upload
        this.subtitleFile.addEventListener('change', () => this.loadSubtitles());
        this.toggleSubtitlesBtn.addEventListener('click', () => this.toggleSubtitles());

        // Fullscreen change events
        document.addEventListener('fullscreenchange', () => this.onFullscreenChange());
        document.addEventListener('webkitfullscreenchange', () => this.onFullscreenChange());
        document.addEventListener('mozfullscreenchange', () => this.onFullscreenChange());
    }

    setupKeyboardShortcuts() {
        document.addEventListener('keydown', (e) => {
            // Only handle shortcuts when video is loaded and not typing in input
            if (!this.video.src || e.target.tagName === 'INPUT' || e.target.tagName === 'SELECT') {
                return;
            }

            switch (e.key.toLowerCase()) {
                case ' ':
                case 'spacebar':
                    e.preventDefault();
                    this.togglePlayPause();
                    break;
                case 'arrowup':
                    e.preventDefault();
                    this.adjustVolume(10);
                    break;
                case 'arrowdown':
                    e.preventDefault();
                    this.adjustVolume(-10);
                    break;
                case 'arrowleft':
                    e.preventDefault();
                    this.seekRelative(-10);
                    break;
                case 'arrowright':
                    e.preventDefault();
                    this.seekRelative(10);
                    break;
                case 'f':
                    e.preventDefault();
                    this.toggleFullscreen();
                    break;
                case 'm':
                    e.preventDefault();
                    this.toggleMute();
                    break;
            }
        });
    }

    loadVideo() {
        const url = this.videoUrl.value.trim();
        if (!url) {
            alert('Please enter a video URL');
            return;
        }

        // Validate URL format
        if (!this.isValidVideoUrl(url)) {
            alert('Please enter a valid video URL (MP4, WebM, or OGG)');
            return;
        }

        this.showLoading();
        
        // Reset video state
        this.video.pause();
        this.video.currentTime = 0;
        
        // Reset quality selector
        this.qualitySelect.disabled = true;
        this.qualitySelect.value = '';
        
        // Set video source
        const source = this.video.querySelector('source');
        source.src = url;
        source.type = this.getVideoType(url);
        
        // Load the video
        this.video.load();
        
        // Update quality sources (in real app, these would come from server)
        this.updateQualitySources(url);
    }

    isValidVideoUrl(url) {
        const videoFormats = /\.(mp4|webm|ogg|mov|avi)(\?.*)?$/i;
        return videoFormats.test(url) || url.includes('blob:') || url.includes('data:');
    }

    getVideoType(url) {
        if (url.includes('.mp4')) return 'video/mp4';
        if (url.includes('.webm')) return 'video/webm';
        if (url.includes('.ogg')) return 'video/ogg';
        return 'video/mp4'; // default
    }

    updateQualitySources(baseUrl) {
        // Store the original URL as the base quality
        this.qualitySources = {
            'original': baseUrl,
            '720p': baseUrl, // In real app, these would be different URLs from server
            '480p': baseUrl, // For demo, all qualities use the same URL
            '360p': baseUrl
        };
        
        // Enable quality selector and set original as selected
        this.qualitySelect.disabled = false;
        this.qualitySelect.value = 'original';
        
        // Add original option to quality select if not exists
        if (!this.qualitySelect.querySelector('option[value="original"]')) {
            const originalOption = document.createElement('option');
            originalOption.value = 'original';
            originalOption.textContent = 'Original';
            this.qualitySelect.insertBefore(originalOption, this.qualitySelect.firstChild);
        }
    }

    togglePlayPause() {
        if (this.video.paused) {
            this.video.play().catch(e => {
                console.error('Error playing video:', e);
                alert('Unable to play video. Please check the URL and format.');
            });
        } else {
            this.video.pause();
        }
    }

    stopVideo() {
        this.video.pause();
        this.video.currentTime = 0;
        this.updateProgress();
    }

    toggleMute() {
        this.video.muted = !this.video.muted;
    }

    updateVolume() {
        this.video.volume = this.volumeSlider.value / 100;
    }

    adjustVolume(delta) {
        const newVolume = Math.max(0, Math.min(100, this.video.volume * 100 + delta));
        this.volumeSlider.value = newVolume;
        this.video.volume = newVolume / 100;
    }

    updateVolumeDisplay() {
        const volumeIcon = this.muteBtn.querySelector('.volume-icon');
        const muteIcon = this.muteBtn.querySelector('.mute-icon');
        
        if (this.video.muted || this.video.volume === 0) {
            volumeIcon.style.display = 'none';
            muteIcon.style.display = 'inline';
        } else {
            volumeIcon.style.display = 'inline';
            muteIcon.style.display = 'none';
        }
        
        this.volumeSlider.value = this.video.volume * 100;
    }

    toggleFullscreen() {
        const container = this.video.closest('.video-container');
        
        if (!this.isFullscreen) {
            if (container.requestFullscreen) {
                container.requestFullscreen();
            } else if (container.webkitRequestFullscreen) {
                container.webkitRequestFullscreen();
            } else if (container.mozRequestFullScreen) {
                container.mozRequestFullScreen();
            }
        } else {
            if (document.exitFullscreen) {
                document.exitFullscreen();
            } else if (document.webkitExitFullscreen) {
                document.webkitExitFullscreen();
            } else if (document.mozCancelFullScreen) {
                document.mozCancelFullScreen();
            }
        }
    }

    onFullscreenChange() {
        this.isFullscreen = !!(document.fullscreenElement || 
                              document.webkitFullscreenElement || 
                              document.mozFullScreenElement);
        
        // Update fullscreen button text
        this.fullscreenBtn.textContent = this.isFullscreen ? '⛶' : '⛶';
    }

    updatePlaybackSpeed() {
        this.video.playbackRate = parseFloat(this.playbackSpeed.value);
    }

    changeQuality() {
        const selectedQuality = this.qualitySelect.value;
        if (!selectedQuality || !this.qualitySources[selectedQuality]) {
            console.log('Quality not available:', selectedQuality);
            return;
        }
        
        // If selecting the same quality that's already loaded, do nothing
        const currentSource = this.video.querySelector('source').src;
        if (currentSource === this.qualitySources[selectedQuality]) {
            return;
        }
        
        const currentTime = this.video.currentTime;
        const isPlaying = !this.video.paused;
        
        // Show loading indicator
        this.showLoading();
        
        // Change video source
        const source = this.video.querySelector('source');
        source.src = this.qualitySources[selectedQuality];
        source.type = this.getVideoType(this.qualitySources[selectedQuality]);
        this.video.load();
        
        // Restore playback state
        const restoreState = () => {
            this.video.currentTime = currentTime;
            if (isPlaying) {
                this.video.play().catch(e => {
                    console.error('Error resuming playback:', e);
                });
            }
            this.hideLoading();
        };
        
        // Use loadeddata event to restore state
        this.video.addEventListener('loadeddata', restoreState, { once: true });
        
        // Fallback in case loadeddata doesn't fire
        setTimeout(() => {
            if (this.video.readyState >= 2) { // HAVE_CURRENT_DATA
                restoreState();
            }
        }, 3000);
    }

    startDragging(e) {
        this.isDragging = true;
        this.seekToPosition(e);
    }

    handleDragging(e) {
        if (!this.isDragging) return;
        this.seekToPosition(e);
    }

    stopDragging() {
        this.isDragging = false;
    }

    seekToPosition(e) {
        const rect = this.progressBar.getBoundingClientRect();
        const percent = Math.max(0, Math.min(1, (e.clientX - rect.left) / rect.width));
        const newTime = percent * this.video.duration;
        
        if (isFinite(newTime)) {
            this.video.currentTime = newTime;
        }
    }

    seekRelative(seconds) {
        const newTime = this.video.currentTime + seconds;
        this.video.currentTime = Math.max(0, Math.min(this.video.duration, newTime));
    }

    updateProgress() {
        if (this.isDragging) return;
        
        const percent = (this.video.currentTime / this.video.duration) * 100;
        this.progressFilled.style.width = `${percent}%`;
        this.progressHandle.style.left = `${percent}%`;
        
        this.currentTimeDisplay.textContent = this.formatTime(this.video.currentTime);
        this.totalTimeDisplay.textContent = this.formatTime(this.video.duration);
    }

    formatTime(seconds) {
        if (!isFinite(seconds)) return '00:00';
        
        const hours = Math.floor(seconds / 3600);
        const minutes = Math.floor((seconds % 3600) / 60);
        const secs = Math.floor(seconds % 60);
        
        if (hours > 0) {
            return `${hours}:${minutes.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
        }
        return `${minutes}:${secs.toString().padStart(2, '0')}`;
    }

    updatePlayPauseButton() {
        const playIcon = this.playPauseBtn.querySelector('.play-icon');
        const pauseIcon = this.playPauseBtn.querySelector('.pause-icon');
        
        if (this.video.paused) {
            playIcon.style.display = 'inline';
            pauseIcon.style.display = 'none';
        } else {
            playIcon.style.display = 'none';
            pauseIcon.style.display = 'inline';
        }
    }

    onMetadataLoaded() {
        this.updateProgress();
        this.hideLoading();
    }

    onVideoEnded() {
        this.updatePlayPauseButton();
        // Optionally reset to beginning
        // this.video.currentTime = 0;
    }

    showLoading() {
        this.loadingIndicator.style.display = 'flex';
    }

    hideLoading() {
        this.loadingIndicator.style.display = 'none';
    }

    showControls() {
        this.controlsOverlay.classList.add('visible');
        clearTimeout(this.controlsTimeout);
        
        // Hide controls after 3 seconds of no activity
        this.controlsTimeout = setTimeout(() => {
            if (!this.video.paused) {
                this.controlsOverlay.classList.remove('visible');
            }
        }, 3000);
    }

    hideControlsDelayed() {
        this.controlsTimeout = setTimeout(() => {
            if (!this.video.paused) {
                this.controlsOverlay.classList.remove('visible');
            }
        }, 1000);
    }

    loadSubtitles() {
        const file = this.subtitleFile.files[0];
        if (!file) return;
        
        if (!file.name.endsWith('.vtt')) {
            alert('Please select a .vtt subtitle file');
            return;
        }
        
        const url = URL.createObjectURL(file);
        this.subtitleTrack.src = url;
        this.subtitleTrack.mode = 'showing';
        this.subtitlesEnabled = true;
        this.toggleSubtitlesBtn.classList.add('active');
        
        // Clean up previous URL
        setTimeout(() => URL.revokeObjectURL(url), 1000);
    }

    toggleSubtitles() {
        if (this.subtitleTrack.src) {
            this.subtitlesEnabled = !this.subtitlesEnabled;
            this.subtitleTrack.mode = this.subtitlesEnabled ? 'showing' : 'hidden';
            this.toggleSubtitlesBtn.classList.toggle('active', this.subtitlesEnabled);
        } else {
            // Trigger file input
            this.subtitleFile.click();
        }
    }
}

// Initialize the video player when the page loads
document.addEventListener('DOMContentLoaded', () => {
    const player = new VideoPlayer();
    
    // Add some sample video URLs for testing (optional)
    const sampleUrls = [
        'https://www.w3schools.com/html/mov_bbb.mp4',
        'https://sample-videos.com/zip/10/mp4/SampleVideo_1280x720_1mb.mp4'
    ];
    
    // You can uncomment this to add a dropdown for sample videos
    /*
    const urlInput = document.getElementById('videoUrl');
    urlInput.placeholder += ' (or try sample videos)';
    */
});

// Export for potential module use
if (typeof module !== 'undefined' && module.exports) {
    module.exports = VideoPlayer;
}
