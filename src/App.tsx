/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import MedicalSearch from './components/MedicalSearch';

export default function App() {
  return (
    <div className="min-h-screen bg-natural-bg text-natural-text font-sans flex flex-col">
      {/* Header Navigation */}
      <nav className="bg-white border-b border-natural-border px-8 py-4 flex justify-between items-center sticky top-0 z-50">
        <div className="flex items-center gap-3">
          <div className="bg-natural-accent w-8 h-8 rounded-lg flex items-center justify-center text-white font-serif italic text-xl">M</div>
          <span className="font-serif text-2xl tracking-tight text-natural-dark">MedLearn <span className="font-normal opacity-60 text-lg italic uppercase tracking-widest ml-1">AI</span></span>
        </div>
        <div className="hidden md:flex gap-6 text-sm font-medium uppercase tracking-wider text-natural-muted">
          <span className="text-natural-accent border-b-2 border-natural-accent cursor-pointer pb-1">Education</span>
          <span className="hover:text-natural-accent cursor-pointer pb-1 transition-colors">Symptoms</span>
          <span className="hover:text-natural-accent cursor-pointer pb-1 transition-colors">Treatments</span>
        </div>
        <button className="bg-natural-accent text-white px-5 py-2 rounded-full text-xs font-bold uppercase tracking-widest hover:bg-[#4a5a4a] transition-colors">Emergency Guide</button>
      </nav>
      
      <main className="flex-1">
        <MedicalSearch />
      </main>

      <footer className="bg-natural-dark text-[#A59F94] px-8 py-3 text-[10px] flex flex-col md:flex-row justify-between uppercase tracking-[0.2em] gap-2">
        <span>Education Platform v1.0.0</span>
        <span>Not a substitute for professional medical advice</span>
        <span>© 2026 Natural Healthcare Systems</span>
      </footer>
    </div>
  );
}
