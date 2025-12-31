
import React, { useState } from 'react';
import { Persona } from './types';
import ContactList from './components/ContactList';
import VideoCall from './components/VideoCall';

const App: React.FC = () => {
  const [activeCall, setActiveCall] = useState<Persona | null>(null);
  const [dialing, setDialing] = useState('');

  const handleManualCall = () => {
    // Basic logic to handle "dialing any number"
    if (dialing.length >= 4) {
      // Pick a random persona or create a generic one for "any number"
      const genericPersona: Persona = {
        id: 'generic',
        name: `User ${dialing.slice(-4)}`,
        role: 'Global User',
        avatar: `https://picsum.photos/seed/${dialing}/400/400`,
        description: 'Random user from the global network.',
        instruction: 'You are a friendly random person responding to a call. Act naturally, curious about who is calling.',
        phoneNumber: dialing
      };
      setActiveCall(genericPersona);
    }
  };

  return (
    <div className="min-h-screen pb-20">
      {/* Header */}
      <header className="sticky top-0 z-40 bg-slate-900/80 backdrop-blur-md border-b border-slate-800 px-6 py-4 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="w-10 h-10 bg-cyan-600 rounded-xl flex items-center justify-center shadow-lg shadow-cyan-500/20">
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/></svg>
          </div>
          <h1 className="text-xl font-bold tracking-tight">Gemini<span className="text-cyan-500">Call</span></h1>
        </div>
        
        <div className="hidden md:flex items-center gap-4">
          <span className="text-xs text-slate-500 font-medium px-3 py-1 bg-slate-800 rounded-full">Gemini 2.5 Live Enabled</span>
        </div>
      </header>

      <main className="max-w-7xl mx-auto mt-8 px-4">
        {/* Dial Section */}
        <section className="mb-12">
          <div className="bg-gradient-to-r from-slate-800 to-slate-900 rounded-3xl p-8 border border-slate-700 shadow-2xl">
            <h2 className="text-2xl font-bold mb-6 text-center">Dial Any Number</h2>
            <div className="flex flex-col md:flex-row items-center gap-4 max-w-2xl mx-auto">
              <div className="relative flex-1 w-full">
                <input 
                  type="tel" 
                  value={dialing}
                  onChange={(e) => setDialing(e.target.value)}
                  placeholder="Enter phone number..."
                  className="w-full bg-slate-950 border border-slate-700 rounded-2xl py-4 px-6 text-xl focus:outline-none focus:ring-2 focus:ring-cyan-500/50 transition-all placeholder:text-slate-600"
                />
                <div className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-500 text-sm">
                  Global Network
                </div>
              </div>
              <button 
                onClick={handleManualCall}
                disabled={dialing.length < 4}
                className="w-full md:w-auto px-10 py-4 bg-cyan-600 hover:bg-cyan-500 disabled:bg-slate-700 disabled:cursor-not-allowed text-white rounded-2xl font-bold text-lg shadow-xl shadow-cyan-500/20 transition-all active:scale-95"
              >
                Call
              </button>
            </div>
            <p className="text-center mt-4 text-slate-500 text-sm">
              Connect with AI personas across the network via high-speed video link.
            </p>
          </div>
        </section>

        {/* Directory Section */}
        <section>
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-2xl font-bold">Recommended Contacts</h2>
            <button className="text-cyan-500 text-sm font-medium hover:underline">View All</button>
          </div>
          <ContactList onCall={(p) => setActiveCall(p)} />
        </section>
      </main>

      {/* Footer / Mobile Nav */}
      <footer className="fixed bottom-0 left-0 right-0 h-16 bg-slate-900 border-t border-slate-800 px-8 flex items-center justify-around z-30">
        <button className="text-cyan-500 flex flex-col items-center gap-1">
          <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m3 9 9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/></svg>
          <span className="text-[10px] font-bold uppercase tracking-widest">Home</span>
        </button>
        <button className="text-slate-500 flex flex-col items-center gap-1">
          <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>
          <span className="text-[10px] font-bold uppercase tracking-widest">Directory</span>
        </button>
        <button className="text-slate-500 flex flex-col items-center gap-1">
          <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1 0 2.83 2 2 0 0 1-2.83 0l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-2 2 2 2 0 0 1-2-2v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83 0 2 2 0 0 1 0-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1-2-2 2 2 0 0 1 2-2h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 0-2.83 2 2 0 0 1 2.83 0l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 2-2 2 2 0 0 1 2 2v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 0 2 2 0 0 1 0 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 2 2 2 2 0 0 1-2 2h-.09a1.65 1.65 0 0 0-1.51 1Z"/></svg>
          <span className="text-[10px] font-bold uppercase tracking-widest">Settings</span>
        </button>
      </footer>

      {/* Call UI Modal */}
      {activeCall && (
        <VideoCall 
          persona={activeCall} 
          onEnd={() => setActiveCall(null)} 
        />
      )}
    </div>
  );
};

export default App;
