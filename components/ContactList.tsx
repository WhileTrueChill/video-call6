
import React from 'react';
import { PERSONAS } from '../constants';
import { Persona } from '../types';

interface ContactListProps {
  onCall: (persona: Persona) => void;
}

const ContactList: React.FC<ContactListProps> = ({ onCall }) => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 p-4">
      {PERSONAS.map((p) => (
        <div 
          key={p.id} 
          className="bg-slate-800 rounded-2xl overflow-hidden shadow-xl hover:shadow-cyan-500/20 transition-all duration-300 border border-slate-700 hover:border-cyan-500/50 group"
        >
          <div className="relative h-48">
            <img src={p.avatar} alt={p.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
            <div className="absolute inset-0 bg-gradient-to-t from-slate-900 to-transparent"></div>
            <div className="absolute bottom-4 left-4">
              <h3 className="text-xl font-bold">{p.name}</h3>
              <p className="text-cyan-400 text-sm">{p.role}</p>
            </div>
          </div>
          <div className="p-4 space-y-4">
            <p className="text-slate-400 text-sm line-clamp-2">{p.description}</p>
            <div className="flex items-center justify-between text-xs text-slate-500">
              <span>{p.phoneNumber}</span>
              <span className="flex items-center gap-1">
                <span className="w-2 h-2 rounded-full bg-green-500"></span>
                Online
              </span>
            </div>
            <button 
              onClick={() => onCall(p)}
              className="w-full py-3 bg-cyan-600 hover:bg-cyan-500 text-white rounded-xl font-semibold flex items-center justify-center gap-2 transition-colors"
            >
              <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/></svg>
              Video Call
            </button>
          </div>
        </div>
      ))}
    </div>
  );
};

export default ContactList;
