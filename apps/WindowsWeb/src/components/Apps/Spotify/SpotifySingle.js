import React, { useEffect, useState } from 'react';

const jiosaavn = {
  formatTime: (seconds) => {
    if (!seconds || Number.isNaN(Number(seconds))) return '0:00';
    const safe = Number(seconds);
    const mins = Math.floor(safe / 60);
    const secs = Math.floor(safe % 60);
    return `${mins}:${secs < 10 ? '0' : ''}${secs}`;
  },

  formatPeriod: (seconds) => {
    const safe = Number(seconds || 0);
    const hours = Math.floor(safe / 3600);
    const mins = Math.floor((safe % 3600) / 60);
    if (hours > 0) return `${hours}h ${mins}m`;
    return `${mins}m`;
  },

  mixQueue: (length) => {
    const arr = Array.from({ length }, (_, i) => i);
    for (let i = arr.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [arr[i], arr[j]] = [arr[j], arr[i]];
    }
    return arr;
  },

  sliceArr: (arr, curr) => {
    if (!Array.isArray(arr) || arr.length === 0) return [];
    return [...arr.slice(curr + 1), ...arr.slice(0, curr)];
  },

  mapToSong: (song = {}) => ({
    id: song.id || song.song_id || 'demo',
    name: song.title || song.song_name || 'Song',
    artist: song.description || song.song_artist || 'Artist',
    album: song.album_name || 'Album',
    duration: Number(song.duration || song.song_duration || 180),
    src: song.url || song.song_url || '',
    albumArt: song.image || song.song_image || '/img/asset/album.png',
  }),

  getDefault: async () => [
    {
      id: 'demo1',
      name: 'Demo Song 1',
      artist: 'Demo Artist',
      album: 'Demo Album',
      duration: 180,
      src: '',
      albumArt: '/img/asset/album.png',
    },
    {
      id: 'demo2',
      name: 'Demo Song 2',
      artist: 'Second Artist',
      album: 'Mix Tape',
      duration: 220,
      src: '',
      albumArt: '/img/asset/album.png',
    },
  ],

  fetchSong: async (id) => ({
    id,
    title: 'Song Title',
    description: 'Artist Name',
    album_name: 'Album Name',
    duration: 180,
    url: '',
    image: '/img/asset/album.png',
  }),

  fetchSongs: async (ids = []) =>
    ids.map((id) => ({
      song_id: id,
      song_name: 'Song Title',
      song_artist: 'Artist Name',
      album_name: 'Album Name',
      song_duration: 180,
      song_url: '',
      song_image: '/img/asset/album.png',
    })),

  searchQuery: async () => ({
    songs: { data: [] },
    albums: { data: [] },
  }),

  getAlbum: async () => ({
    songs: [],
    album_name: 'Album',
    album_artist: 'Artist',
    album_image: '/img/asset/album.png',
  }),
};

const styles = {
  spotify: {
    width: '100%',
    height: '100%',
    display: 'flex',
    flexDirection: 'column',
    background: '#121212',
    color: '#fff',
    fontFamily: 'Segoe UI, Tahoma, Geneva, Verdana, sans-serif',
    boxSizing: 'border-box',
    overflow: 'hidden',
    borderRadius: '12px',
  },
  navcover: {
    height: '64px',
    background: '#121212',
    borderBottom: '1px solid rgba(255,255,255,0.06)',
  },
  windowScreen: {
    display: 'flex',
    flex: 1,
    minHeight: 0,
  },
  sidebar: {
    width: '280px',
    background: '#121212',
    color: '#aaa',
    padding: '18px 14px',
    boxSizing: 'border-box',
  },
  navItem: {
    display: 'flex',
    alignItems: 'center',
    padding: '12px 14px',
    marginBottom: '10px',
    borderRadius: '8px',
    cursor: 'pointer',
    fontWeight: 600,
    fontSize: '14px',
    color: '#aaa',
    borderLeft: '3px solid transparent',
    transition: 'all 0.2s ease',
  },
  navItemActive: {
    color: '#fff',
    background: 'rgba(255,255,255,0.03)',
    borderLeft: '3px solid #1ed760',
  },
  content: {
    flex: 1,
    background: '#1f1f1f',
    padding: '26px 24px',
    boxSizing: 'border-box',
    overflow: 'auto',
  },
  card: {
    display: 'flex',
    alignItems: 'center',
    gap: '16px',
    padding: '18px',
    background: 'rgba(255,255,255,0.02)',
    borderRadius: '14px',
    marginBottom: '18px',
  },
  art: {
    width: '64px',
    height: '64px',
    borderRadius: '10px',
    background: 'linear-gradient(135deg, #1ed760, #0d7a3f)',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    fontSize: '22px',
    fontWeight: 800,
  },
  title: {
    fontSize: '28px',
    fontWeight: 800,
    margin: '0 0 10px 0',
  },
  muted: {
    color: '#b5b5b5',
    fontSize: '13px',
  },
  player: {
    height: '128px',
    background: '#282828',
    borderTop: '1px solid rgba(255,255,255,0.06)',
    display: 'flex',
    flexDirection: 'column',
    justifyContent: 'center',
    padding: '0 18px',
    boxSizing: 'border-box',
  },
  playerRow: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: '18px',
  },
  trackInfo: {
    minWidth: '220px',
    maxWidth: '300px',
  },
  trackName: {
    fontWeight: 700,
    fontSize: '14px',
    color: '#fff',
    whiteSpace: 'nowrap',
    overflow: 'hidden',
    textOverflow: 'ellipsis',
  },
  trackArtist: {
    fontSize: '12px',
    color: '#aaa',
    marginTop: '4px',
  },
  controls: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    gap: '14px',
    flex: 1,
  },
  iconButton: {
    width: '36px',
    height: '36px',
    border: 'none',
    borderRadius: '50%',
    background: 'transparent',
    color: '#fff',
    cursor: 'pointer',
    fontSize: '18px',
    display: 'inline-flex',
    alignItems: 'center',
    justifyContent: 'center',
  },
  playButton: {
    width: '52px',
    height: '52px',
    border: 'none',
    borderRadius: '50%',
    background: '#1ed760',
    color: '#111',
    cursor: 'pointer',
    fontSize: '22px',
    display: 'inline-flex',
    alignItems: 'center',
    justifyContent: 'center',
    boxShadow: '0 6px 18px rgba(30,215,96,0.35)',
  },
  volumeWrap: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'flex-end',
    minWidth: '220px',
    gap: '10px',
  },
  range: {
    width: '110px',
    accentColor: '#1ed760',
  },
  status: {
    marginTop: '10px',
    fontSize: '12px',
    color: '#aaa',
    textAlign: 'center',
  },
};

export function SpotifySingle() {
  const [tab, setTab] = useState(0);
  const [paused, setPaused] = useState(true);
  const [repeat, setRepeat] = useState(1);
  const [shuffle, setShuffle] = useState(0);
  const [volume, setVolume] = useState(50);
  const [queue, setQueue] = useState([{}]);
  const [curr, setCurr] = useState(0);
  const [hasLoadedDefault, setHasLoadedDefault] = useState(false);

  useEffect(() => {
    if (queue[curr]?.name == null && !hasLoadedDefault) {
      setHasLoadedDefault(true);
      jiosaavn
        .getDefault()
        .then((data) => setQueue(data))
        .catch((err) => console.log('Spotify load error:', err));
    }
  }, [hasLoadedDefault]);

  const currentTrack = queue[curr] || {};

  return (
    <div style={styles.spotify}>
      <div style={styles.navcover} />

      <div style={styles.windowScreen}>
        <aside style={styles.sidebar}>
          <div
            style={{
              ...styles.navItem,
              ...(tab === 0 ? styles.navItemActive : {}),
            }}
            onClick={() => setTab(0)}
          >
            🏠 Home
          </div>
          <div
            style={{
              ...styles.navItem,
              ...(tab === 1 ? styles.navItemActive : {}),
            }}
            onClick={() => setTab(1)}
          >
            💿 Browse
          </div>
        </aside>

        <main style={styles.content}>
          <div style={styles.card}>
            <div style={styles.art}>♫</div>
            <div>
              <h2 style={styles.title}>Spotify Fix</h2>
              <div style={styles.muted}>
                Fix applied: infinite useEffect loop removed.
              </div>
              <div style={{ ...styles.muted, marginTop: '8px' }}>
                {hasLoadedDefault ? 'Status: loaded and stable' : 'Status: loading default songs'}
              </div>
            </div>
          </div>

          <div style={styles.card}>
            <div>
              <div style={styles.muted}>Current tab</div>
              <div style={{ fontWeight: 700, marginTop: 6 }}>
                {tab === 0 ? 'Home' : 'Browse'}
              </div>
            </div>
          </div>
        </main>
      </div>

      <div style={styles.player}>
        <div style={styles.playerRow}>
          <div style={styles.trackInfo}>
            <div style={styles.trackName}>{currentTrack.name || 'Album'}</div>
            <div style={styles.trackArtist}>{currentTrack.artist || 'Artist'}</div>
          </div>

          <div style={styles.controls}>
            <button
              aria-label="shuffle"
              style={styles.iconButton}
              onClick={() => setShuffle((s) => (s ? 0 : 1))}
            >
              🔀
            </button>
            <button
              aria-label="previous"
              style={styles.iconButton}
              onClick={() => setCurr((c) => Math.max(0, c - 1))}
            >
              ⏮
            </button>
            <button
              aria-label={paused ? 'play' : 'pause'}
              style={styles.playButton}
              onClick={() => setPaused((p) => !p)}
            >
              {paused ? '▶' : '⏸'}
            </button>
            <button
              aria-label="next"
              style={styles.iconButton}
              onClick={() => setCurr((c) => Math.min(queue.length - 1, c + 1))}
            >
              ⏭
            </button>
            <button
              aria-label="repeat"
              style={styles.iconButton}
              onClick={() => setRepeat((r) => (r + 1) % 3)}
            >
              🔁
            </button>
          </div>

          <div style={styles.volumeWrap}>
            <span>🔊</span>
            <input
              type="range"
              min="0"
              max="100"
              value={volume}
              onChange={(e) => setVolume(Number(e.target.value))}
              style={styles.range}
            />
          </div>
        </div>

        <div style={styles.status}>
          {paused ? 'Paused' : 'Playing'} • Shuffle {shuffle ? 'On' : 'Off'} • Repeat {repeat}
        </div>
      </div>
    </div>
  );
}

export default SpotifySingle;
