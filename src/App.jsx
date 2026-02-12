import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import './App.css';

function App() {
  const [artist, setArtist] = useState('');
  const [song, setSong] = useState('');
  const [lyrics, setLyrics] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const fetchLyrics = async (e) => {
    e.preventDefault();
    
    if (!artist.trim() || !song.trim()) {
      setError('Please enter both artist and song name');
      return;
    }

    setLoading(true);
    setError('');
    setLyrics('');

    try {
      const response = await fetch(`https://api.lyrics.ovh/v1/${artist}/${song}`);
      const data = await response.json();
      
      if (data.lyrics) {
        setLyrics(data.lyrics);
      } else {
        setError('Lyrics not found. Please check the song name and artist.');
      }
    } catch (err) {
      setError('Failed to fetch lyrics. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleReset = () => {
    setArtist('');
    setSong('');
    setLyrics('');
    setError('');
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-900 via-blue-900 to-indigo-900 py-8 px-4">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-8"
        >
          <h1 className="text-5xl font-bold text-white mb-2">
            🎵 Lyrics Finder
          </h1>
          <p className="text-blue-200 text-lg">
            Find lyrics for your favorite songs
          </p>
        </motion.div>

        {/* Search Form */}
        <motion.form
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          onSubmit={fetchLyrics}
          className="bg-white/10 backdrop-blur-lg rounded-2xl p-8 mb-8 shadow-2xl"
        >
          <div className="grid md:grid-cols-2 gap-4 mb-6">
            <div>
              <label className="block text-white font-medium mb-2">
                Artist Name
              </label>
              <input
                type="text"
                value={artist}
                onChange={(e) => setArtist(e.target.value)}
                placeholder="e.g., Coldplay"
                className="w-full px-4 py-3 bg-white/20 border border-white/30 rounded-lg text-white placeholder-blue-200 focus:outline-none focus:ring-2 focus:ring-blue-400 transition"
              />
            </div>
            <div>
              <label className="block text-white font-medium mb-2">
                Song Name
              </label>
              <input
                type="text"
                value={song}
                onChange={(e) => setSong(e.target.value)}
                placeholder="e.g., Yellow"
                className="w-full px-4 py-3 bg-white/20 border border-white/30 rounded-lg text-white placeholder-blue-200 focus:outline-none focus:ring-2 focus:ring-blue-400 transition"
              />
            </div>
          </div>

          <div className="flex gap-4">
            <button
              type="submit"
              disabled={loading}
              className="flex-1 bg-gradient-to-r from-blue-500 to-purple-600 text-white font-semibold py-3 px-6 rounded-lg hover:from-blue-600 hover:to-purple-700 disabled:opacity-50 disabled:cursor-not-allowed transition transform hover:scale-105 active:scale-95"
            >
              {loading ? 'Searching...' : 'Search Lyrics'}
            </button>
            <button
              type="button"
              onClick={handleReset}
              className="bg-white/20 text-white font-semibold py-3 px-6 rounded-lg hover:bg-white/30 transition transform hover:scale-105 active:scale-95"
            >
              Reset
            </button>
          </div>
        </motion.form>

        {/* Loading State */}
        <AnimatePresence>
          {loading && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="flex justify-center items-center py-12"
            >
              <div className="relative">
                <div className="w-16 h-16 border-4 border-blue-400 border-t-transparent rounded-full animate-spin"></div>
                <div className="absolute inset-0 flex items-center justify-center">
                  <span className="text-3xl">🎵</span>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Error Message */}
        <AnimatePresence>
          {error && (
            <motion.div
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="bg-red-500/20 border border-red-500 text-white px-6 py-4 rounded-lg mb-6"
            >
              <p className="font-medium">❌ {error}</p>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Lyrics Display */}
        <AnimatePresence>
          {lyrics && (
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 30 }}
              transition={{ duration: 0.5 }}
              className="bg-white/10 backdrop-blur-lg rounded-2xl p-8 shadow-2xl"
            >
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-2xl font-bold text-white">
                  📝 Lyrics
                </h2>
                <span className="text-blue-200 text-sm">
                  {artist} - {song}
                </span>
              </div>
              <div className="bg-black/20 rounded-lg p-6 max-h-96 overflow-y-auto">
                <pre className="text-white whitespace-pre-wrap font-sans leading-relaxed">
                  {lyrics}
                </pre>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Footer */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8 }}
          className="text-center mt-8 text-blue-200"
        >
          <p>Powered by lyrics.ovh API</p>
        </motion.div>
      </div>
    </div>
  );
}

export default App;
