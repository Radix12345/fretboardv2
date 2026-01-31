import React, { useState, useEffect } from 'react';
import { 
  Music, 
  Plus, 
  Play, 
  Shuffle, 
  Trophy, 
  Trash2, 
  Clock, 
  CheckCircle2,
  Guitar,
  FileText,
  ArrowLeft
} from 'lucide-react';

const App = () => {
  // State for songs
  const [songs, setSongs] = useState([
    { 
      id: 1, 
      title: "Neon", 
      artist: "John Mayer", 
      status: "learning", 
      difficulty: "Hard", 
      notes: "Work on that thumb slap technique.",
      chords: "Cdim   x3424x\nEbmaj7 x6878x",
      image: ""
    },
    { 
      id: 2, 
      title: "Blackbird", 
      artist: "The Beatles", 
      status: "mastered", 
      difficulty: "Medium", 
      notes: "Keep the tempo steady.",
      chords: "G      320003\nAm7    x02010\nG/B    x20030",
      image: ""
    },
    { 
      id: 3, 
      title: "Wonderful Tonight", 
      artist: "Eric Clapton", 
      status: "learning", 
      difficulty: "Easy", 
      notes: "Focus on the bends.",
      chords: "G      320003\nD/F#   2x0232\nC      x32010\nD      xx0232",
      image: ""
    },
  ]);

  const [view, setView] = useState('dashboard'); // dashboard, practice
  const [currentSong, setCurrentSong] = useState(null);
  const [isAdding, setIsAdding] = useState(false);
  const [newSong, setNewSong] = useState({ title: '', artist: '', difficulty: 'Medium', chords: '', image: '', notes: '' });
  
  // Practice Mode State
  const [practiceTimer, setPracticeTimer] = useState(0);
  const [isTimerRunning, setIsTimerRunning] = useState(false);
  const [practiceTab, setPracticeTab] = useState('timer'); // 'timer', 'chords'

  // Timer logic
  useEffect(() => {
    let interval;
    if (isTimerRunning) {
      interval = setInterval(() => {
        setPracticeTimer((prev) => prev + 1);
      }, 1000);
    } else if (!isTimerRunning && practiceTimer !== 0) {
      clearInterval(interval);
    }
    return () => clearInterval(interval);
  }, [isTimerRunning, practiceTimer]);

  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs < 10 ? '0' : ''}${secs}`;
  };

  const handleAddSong = (e) => {
    e.preventDefault();
    if (!newSong.title || !newSong.artist) return;
    
    setSongs([...songs, { 
      id: Date.now(), 
      ...newSong, 
      status: 'learning'
    }]);
    setNewSong({ title: '', artist: '', difficulty: 'Medium', chords: '', image: '', notes: '' });
    setIsAdding(false);
  };

  const deleteSong = (id) => {
    setSongs(songs.filter(s => s.id !== id));
  };

  const toggleStatus = (id) => {
    setSongs(songs.map(s => 
      s.id === id 
        ? { ...s, status: s.status === 'learning' ? 'mastered' : 'learning' }
        : s
    ));
  };

  const startRandomPractice = () => {
    const learningSongs = songs.filter(s => s.status === 'learning');
    const pool = learningSongs.length > 0 ? learningSongs : songs;
    
    if (pool.length === 0) return;
    
    const random = pool[Math.floor(Math.random() * pool.length)];
    startPracticeSession(random);
  };

  const startPracticeSession = (song) => {
    setCurrentSong(song);
    setView('practice');
    setPracticeTab('timer'); // Reset to timer view
    setPracticeTimer(0);
    setIsTimerRunning(true);
  };

  const endPractice = () => {
    setIsTimerRunning(false);
    setView('dashboard');
    setCurrentSong(null);
  };

  // Sub-components
  const DifficultyBadge = ({ level }) => {
    const colors = {
      Easy: "bg-green-500/20 text-green-400 border-green-500/30",
      Medium: "bg-yellow-500/20 text-yellow-400 border-yellow-500/30",
      Hard: "bg-red-500/20 text-red-400 border-red-500/30",
    };
    return (
      <span className={`px-2 py-1 rounded-full text-xs border ${colors[level] || colors.Medium}`}>
        {level}
      </span>
    );
  };

  return (
    <div className="min-h-screen bg-slate-900 text-slate-100 font-sans selection:bg-indigo-500/30">
      
      {/* Header */}
      <div className="max-w-md mx-auto p-6 pb-24">
        <header className="flex justify-between items-center mb-8">
          <div className="flex items-center gap-3">
             {view === 'practice' && (
                <button onClick={endPractice} className="p-2 -ml-2 hover:bg-slate-800 rounded-full transition-colors">
                  <ArrowLeft size={20} className="text-slate-400" />
                </button>
             )}
            <div>
              <h1 className="text-2xl font-bold flex items-center gap-2">
                <Guitar className="text-indigo-400" />
                <span className="bg-gradient-to-r from-indigo-400 to-purple-400 bg-clip-text text-transparent">
                  FretBoard
                </span>
              </h1>
              {view === 'dashboard' && <p className="text-slate-400 text-sm">Let's shred, John Mark.</p>}
            </div>
          </div>
          <div className="bg-slate-800 p-2 rounded-full border border-slate-700">
            <Music className="w-5 h-5 text-indigo-400" />
          </div>
        </header>

        {view === 'dashboard' ? (
          <div className="space-y-6">
            
            {/* Quick Actions */}
            <div className="grid grid-cols-2 gap-4">
              <button 
                onClick={startRandomPractice}
                className="bg-gradient-to-br from-indigo-600 to-purple-600 p-4 rounded-xl shadow-lg shadow-indigo-900/20 active:scale-95 transition-all flex flex-col items-center justify-center gap-2 border border-indigo-500/30 group"
              >
                <Shuffle className="w-8 h-8 text-white group-hover:rotate-180 transition-transform duration-500" />
                <span className="font-semibold">Random Pick</span>
              </button>
              
              <div className="bg-slate-800 p-4 rounded-xl border border-slate-700 flex flex-col items-center justify-center gap-2">
                <div className="text-3xl font-bold text-emerald-400">
                  {songs.filter(s => s.status === 'mastered').length}
                </div>
                <span className="text-slate-400 text-xs uppercase tracking-wider">Mastered</span>
              </div>
            </div>

            {/* Song List Header */}
            <div className="flex justify-between items-end">
              <h2 className="text-lg font-semibold text-slate-200">Song Library</h2>
              <button 
                onClick={() => setIsAdding(!isAdding)}
                className="text-indigo-400 text-sm font-medium hover:text-indigo-300 flex items-center gap-1"
              >
                {isAdding ? 'Cancel' : <><Plus size={16} /> Add Song</>}
              </button>
            </div>

            {/* Add Song Form */}
            {isAdding && (
              <form onSubmit={handleAddSong} className="bg-slate-800/50 p-4 rounded-xl border border-slate-700 space-y-3 animate-in fade-in slide-in-from-top-4">
                <input 
                  type="text" 
                  placeholder="Song Title" 
                  className="w-full bg-slate-900 border border-slate-700 rounded-lg px-4 py-2 focus:outline-none focus:border-indigo-500 transition-colors"
                  value={newSong.title}
                  onChange={e => setNewSong({...newSong, title: e.target.value})}
                />
                <div className="flex gap-2">
                  <input 
                    type="text" 
                    placeholder="Artist" 
                    className="flex-1 bg-slate-900 border border-slate-700 rounded-lg px-4 py-2 focus:outline-none focus:border-indigo-500"
                    value={newSong.artist}
                    onChange={e => setNewSong({...newSong, artist: e.target.value})}
                  />
                  <select 
                    className="bg-slate-900 border border-slate-700 rounded-lg px-2 text-sm focus:outline-none focus:border-indigo-500"
                    value={newSong.difficulty}
                    onChange={e => setNewSong({...newSong, difficulty: e.target.value})}
                  >
                    <option>Easy</option>
                    <option>Medium</option>
                    <option>Hard</option>
                  </select>
                </div>

                <div className="space-y-2 pt-2 border-t border-slate-700/50">
                   <label className="text-xs text-slate-400 font-medium ml-1">Practice Details</label>
                   <textarea
                    placeholder="Paste chords or tabs here..."
                    className="w-full bg-slate-900 border border-slate-700 rounded-lg px-4 py-2 text-sm font-mono h-24 focus:outline-none focus:border-indigo-500"
                    value={newSong.chords}
                    onChange={e => setNewSong({...newSong, chords: e.target.value})}
                   />
                   <input 
                    type="text" 
                    placeholder="Image URL (optional)" 
                    className="w-full bg-slate-900 border border-slate-700 rounded-lg px-4 py-2 text-sm focus:outline-none focus:border-indigo-500"
                    value={newSong.image}
                    onChange={e => setNewSong({...newSong, image: e.target.value})}
                  />
                  <input 
                    type="text" 
                    placeholder="Quick Notes (e.g. 'Watch the bridge')" 
                    className="w-full bg-slate-900 border border-slate-700 rounded-lg px-4 py-2 text-sm focus:outline-none focus:border-indigo-500"
                    value={newSong.notes}
                    onChange={e => setNewSong({...newSong, notes: e.target.value})}
                  />
                </div>

                <button type="submit" className="w-full bg-indigo-600 hover:bg-indigo-500 py-2 rounded-lg font-medium transition-colors mt-2">
                  Add to Library
                </button>
              </form>
            )}

            {/* Songs List */}
            <div className="space-y-3">
              {songs.length === 0 ? (
                <div className="text-center py-10 text-slate-500">
                  No songs yet. Add one to start jammin'.
                </div>
              ) : (
                songs.map(song => (
                  <div key={song.id} className="bg-slate-800 rounded-xl p-4 border border-slate-700 flex justify-between items-center group">
                    <div className="flex-1 min-w-0 pr-4">
                      <div className="flex items-center gap-2 mb-1">
                        <h3 className={`font-semibold truncate ${song.status === 'mastered' ? 'text-emerald-400 line-through decoration-emerald-500/50' : 'text-white'}`}>
                          {song.title}
                        </h3>
                        {song.status === 'mastered' && <CheckCircle2 size={14} className="text-emerald-500 shrink-0" />}
                      </div>
                      <div className="flex items-center gap-2 text-sm text-slate-400">
                        <span className="truncate">{song.artist}</span>
                        <span className="text-slate-600">•</span>
                        <DifficultyBadge level={song.difficulty} />
                        {(song.chords || song.image) && <FileText size={12} className="text-indigo-400 ml-1" />}
                      </div>
                    </div>
                    
                    <div className="flex items-center gap-2 shrink-0">
                      <button 
                        onClick={() => startPracticeSession(song)}
                        className="p-2 bg-indigo-500/10 text-indigo-400 rounded-lg hover:bg-indigo-500 hover:text-white transition-colors"
                        title="Practice"
                      >
                        <Play size={18} />
                      </button>
                      <button 
                        onClick={() => toggleStatus(song.id)}
                        className={`p-2 rounded-lg transition-colors ${song.status === 'mastered' ? 'bg-emerald-500/10 text-emerald-400 hover:bg-emerald-500 hover:text-white' : 'bg-slate-700 text-slate-400 hover:bg-slate-600'}`}
                        title="Toggle Status"
                      >
                        <Trophy size={18} />
                      </button>
                      <button 
                        onClick={() => deleteSong(song.id)}
                        className="p-2 text-slate-600 hover:text-red-400 transition-colors"
                      >
                        <Trash2 size={18} />
                      </button>
                    </div>
                  </div>
                ))
              )}
            </div>

          </div>
        ) : (
          /* Practice Mode View */
          <div className="h-[80vh] flex flex-col">
            
            {/* Practice Header Info */}
            <div className="text-center mb-6">
                <span className="text-indigo-400 font-medium tracking-wide uppercase text-xs">Now Playing</span>
                <h2 className="text-2xl font-bold text-white mt-1">{currentSong.title}</h2>
                <p className="text-slate-400 text-sm">{currentSong.artist}</p>
            </div>

            {/* View Toggles */}
            <div className="bg-slate-800 p-1 rounded-xl flex mb-6 border border-slate-700">
                <button 
                    onClick={() => setPracticeTab('timer')}
                    className={`flex-1 flex items-center justify-center gap-2 py-2 rounded-lg text-sm font-medium transition-all ${
                        practiceTab === 'timer' ? 'bg-slate-700 text-white shadow-sm' : 'text-slate-400 hover:text-slate-200'
                    }`}
                >
                    <Clock size={16} /> Timer
                </button>
                <button 
                    onClick={() => setPracticeTab('chords')}
                    className={`flex-1 flex items-center justify-center gap-2 py-2 rounded-lg text-sm font-medium transition-all ${
                        practiceTab === 'chords' ? 'bg-slate-700 text-white shadow-sm' : 'text-slate-400 hover:text-slate-200'
                    }`}
                >
                    <FileText size={16} /> Chords
                </button>
            </div>

            {/* Tab Content */}
            <div className="flex-1 overflow-hidden flex flex-col">
                {practiceTab === 'timer' ? (
                    <div className="flex flex-col items-center justify-center h-full space-y-8 animate-in zoom-in-95 duration-300">
                         <div className="w-40 h-40 bg-indigo-500/10 rounded-full flex items-center justify-center border-4 border-indigo-500/30 shadow-[0_0_40px_rgba(99,102,241,0.2)]">
                            <div className="text-4xl font-mono font-bold text-slate-200 tabular-nums">
                                {formatTime(practiceTimer)}
                            </div>
                         </div>

                        <div className="flex justify-center gap-4 w-full px-8">
                            <button 
                                onClick={() => setIsTimerRunning(!isTimerRunning)}
                                className={`flex-1 py-4 rounded-xl font-semibold transition-all active:scale-95 ${
                                isTimerRunning 
                                ? 'bg-amber-500/10 text-amber-500 hover:bg-amber-500 hover:text-white border border-amber-500/30' 
                                : 'bg-emerald-500/10 text-emerald-500 hover:bg-emerald-500 hover:text-white border border-emerald-500/30'
                                }`}
                            >
                                {isTimerRunning ? 'Pause' : 'Start Timer'}
                            </button>
                        </div>
                        
                        <div className="w-full bg-slate-800/30 p-4 rounded-xl border border-slate-700/50 text-left mt-auto">
                            <h4 className="text-slate-400 text-xs font-medium mb-2 uppercase">Practice Notes</h4>
                            <p className="text-slate-300 italic text-sm">"{currentSong.notes || 'No notes. Just vibe.'}"</p>
                        </div>
                    </div>
                ) : (
                    <div className="bg-slate-800/50 rounded-xl border border-slate-700 flex-1 overflow-y-auto p-4 animate-in slide-in-from-right-4">
                        {(currentSong.chords || currentSong.image) ? (
                            <div className="space-y-4">
                                {currentSong.image && (
                                    <div className="rounded-lg overflow-hidden border border-slate-600">
                                        <img src={currentSong.image} alt="Chords" className="w-full object-cover" />
                                    </div>
                                )}
                                {currentSong.chords && (
                                    <pre className="font-mono text-sm whitespace-pre-wrap text-slate-300 leading-relaxed">
                                        {currentSong.chords}
                                    </pre>
                                )}
                            </div>
                        ) : (
                            <div className="h-full flex flex-col items-center justify-center text-slate-500 gap-2">
                                <FileText size={32} className="text-slate-600" />
                                <p>No chords attached.</p>
                                <button onClick={() => setView('dashboard')} className="text-indigo-400 text-sm hover:underline">
                                    Edit song to add them
                                </button>
                            </div>
                        )}
                    </div>
                )}
            </div>

            <button 
              onClick={endPractice}
              className="mt-4 w-full bg-slate-800 hover:bg-slate-700 text-slate-300 py-3 rounded-xl font-medium transition-colors border border-slate-700 text-sm"
            >
              End Session
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default App;