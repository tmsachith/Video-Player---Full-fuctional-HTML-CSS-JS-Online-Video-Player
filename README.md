# Custom Video Player

A full-featured, responsive video player built with HTML5, CSS3, and vanilla JavaScript. No external frameworks required!

## Features

### ✨ Core Functionality
- **Dynamic Video Loading**: Enter any video URL and load it instantly
- **Multiple Format Support**: MP4, WebM, OGG, and more
- **Custom Controls**: Play, pause, stop, volume, mute, and fullscreen
- **Playback Speed Control**: 0.5x, 1x, 1.5x, 2x speed options
- **Progress Bar**: Click to seek, drag to scrub through video
- **Time Display**: Current time and total duration

### 🎬 Advanced Features
- **Subtitle Support**: Upload .vtt files and toggle captions on/off
- **Quality Selection**: Switch between different video qualities (720p, 480p, 360p)
- **Responsive Design**: Works on desktop, tablet, and mobile devices
- **Auto-hiding Controls**: Controls fade out during playback for immersive viewing
- **Loading Indicators**: Visual feedback during video loading

### ⌨️ Keyboard Shortcuts
- **Space**: Play/Pause
- **↑/↓**: Volume Up/Down
- **←/→**: Seek Backward/Forward (10 seconds)
- **F**: Toggle Fullscreen
- **M**: Mute/Unmute

## Files Structure

```
Video Player/
├── index.html          # Main HTML structure
├── style.css           # Complete styling and responsive design
├── script.js           # Full JavaScript functionality
├── sample-subtitles.vtt # Sample subtitle file for testing
└── README.md           # This documentation
```

## How to Use

### 1. Basic Setup
1. Open `index.html` in any modern web browser
2. The player will load with an empty video element

### 2. Loading a Video
1. Enter a video URL in the input field at the top
2. Click "Load Video" or press Enter
3. The video will load and be ready to play

### 3. Subtitle Support
1. Click the "CC" button in the top-right of the player
2. Select a .vtt subtitle file from your computer
3. Click "CC" again to toggle subtitles on/off
4. Use the included `sample-subtitles.vtt` for testing

### 4. Quality Selection
1. Use the quality dropdown in the top-left of the player
2. Select from available quality options
3. The video will switch quality while maintaining current playback position

## Supported Video URLs

### Direct Video Files
- `https://example.com/video.mp4`
- `https://example.com/video.webm`
- `https://example.com/video.ogg`

### Sample Test URLs
You can test with these free sample videos:
- `https://www.w3schools.com/html/mov_bbb.mp4`
- `https://sample-videos.com/zip/10/mp4/SampleVideo_1280x720_1mb.mp4`

## Browser Compatibility

- ✅ Chrome (recommended)
- ✅ Firefox
- ✅ Safari
- ✅ Edge
- ✅ Opera

## Technical Details

### HTML5 Video Element
- Uses native `<video>` element for optimal performance
- Custom controls overlay for enhanced user experience
- Supports all standard video formats

### CSS Features
- CSS Grid and Flexbox for responsive layout
- CSS animations and transitions
- Custom range sliders for volume and progress
- Fullscreen API support

### JavaScript Features
- ES6+ class-based architecture
- Event-driven design
- Drag and drop functionality for progress bar
- Keyboard event handling
- File API for subtitle uploads

## Customization

### Changing Colors
Edit the CSS custom properties in `style.css`:
```css
:root {
    --primary-color: #667eea;
    --secondary-color: #764ba2;
    --text-color: #333;
}
```

### Adding New Features
The `VideoPlayer` class in `script.js` is modular and easy to extend:
- Add new control buttons
- Implement playlist functionality
- Add video filters or effects
- Integrate with streaming APIs

### Responsive Breakpoints
Modify breakpoints in `style.css`:
```css
@media (max-width: 768px) { /* Tablet */ }
@media (max-width: 480px) { /* Mobile */ }
```

## Troubleshooting

### Video Won't Load
- Check that the URL is accessible and not blocked by CORS
- Ensure the video format is supported by your browser
- Try a different video URL

### Subtitles Not Working
- Ensure subtitle file is in .vtt format
- Check that the subtitle timing matches your video
- Try the included `sample-subtitles.vtt` file

### Controls Not Responding
- Check browser console for JavaScript errors
- Ensure all files are in the same directory
- Try refreshing the page

## Performance Tips

- Use compressed video formats (MP4 with H.264)
- Provide multiple quality options for different devices
- Keep subtitle files small and properly formatted
- Test on different devices and connection speeds

## Future Enhancements

- Playlist support
- Video thumbnails/preview
- Chapter markers
- Audio track selection
- Picture-in-picture mode
- Video filters and effects
- Social sharing features
- Analytics integration

## License

This project is open source and available under the MIT License.
