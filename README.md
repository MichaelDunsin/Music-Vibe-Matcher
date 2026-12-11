# 🎵 Music Vibe Matcher

Music Vibe Matcher is a web app that connects your mood to the perfect playlist. Just type how you feel, and the app detects your mood and curates up to 12 tracks using the Spotify API — complete with track info, and links to Spotify and Youtube.

## 🌐 Live Demo

[🔗 Try it here](https://music-vibe-matcher.vercel.app/)

![Screenshot](/public/big-image.png)
## 🌟 Features

- 🎧 **Mood Detection**: Describe how you feel in a short English phrase. The app matches common mood words and phrases.
- 🔍 **Smart Song Selection**: Finds mood-themed Spotify playlists and returns tracks from them.
- 🎨 **Clean UI**: Built with React, Tailwind CSS, Framer Motion for a smooth and modern user experience.
- 🔊 **Track Info**: See information about each track and links to access them on Spotify and Youtube.
- 📱 **Responsive Design**: Works beautifully across mobile and desktop.

## 🛠️ Built With

- **React**
- **Tailwind CSS**
- **Framer Motion**
- **Zustand** for state management
- **Spotify Web API**
- **Built-in mood matching** (no external inference API)



## 🎮 Usage
```md
## 🕹️ How It Works

1. Type in how you feel (e.g. "I'm feeling calm but a little sad").
2. The app maps recognized phrases to mood labels and defaults to calm if it finds no match.
3. The app searches Spotify for playlists matching those moods and picks tracks.
4. Scroll through and see track recommendations directly from the UI.
```

## Checks

Run `node --test tests/mood.test.js` to check mood matching without Spotify credentials, and `npm run build` to check the front-end build. The deployed Spotify route still needs its existing server-side Spotify credentials.

## 📸 Screenshots

### 1. Input mood and click enter
![Mood Input](/public/big-image.png)

### 2. The backend matches your mood and selects tracks
![Song Cards](/public/loading.png)

### 3. The selected tracks are displayed for you to explore
![Mood Input](/public/songs.png)

### 4. Select the track you want and explore on Spotify or Youtube
![Song Cards](/public/preview.png)

## 🙏 Acknowledgements

- [Spotify for Developers](https://developer.spotify.com/)

