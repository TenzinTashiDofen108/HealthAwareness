import React, { useState } from 'react';
import { Search, Stethoscope, Activity, Shield, TestTube, AlertCircle, Loader2, Info, Languages } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { getDiseaseInfo, analyzeSymptoms, getPreventionGuide, DiseaseInfo, SymptomAnalysis, PreventionGuide } from '../services/geminiService';

type SearchMode = 'disease' | 'symptoms' | 'prevention';
type Language = 'English' | 'Tibetan';

export default function MedicalSearch() {
  const [mode, setMode] = useState<SearchMode>('disease');
  const [language, setLanguage] = useState<Language>('English');
  const [query, setQuery] = useState('');
  const [loading, setLoading] = useState(false);
  const [diseaseResult, setDiseaseResult] = useState<DiseaseInfo | null>(null);
  const [symptomResult, setSymptomResult] = useState<SymptomAnalysis | null>(null);
  const [preventionResult, setPreventionResult] = useState<PreventionGuide | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleSearch = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!query.trim()) return;

    setLoading(true);
    setError(null);
    setDiseaseResult(null);
    setSymptomResult(null);
    setPreventionResult(null);

    try {
      if (mode === 'disease') {
        const result = await getDiseaseInfo(query, language);
        setDiseaseResult(result);
      } else if (mode === 'symptoms') {
        const result = await analyzeSymptoms(query, language);
        setSymptomResult(result);
      } else {
        const result = await getPreventionGuide(query, language);
        setPreventionResult(result);
      }
    } catch (err) {
      console.error(err);
      setError(language === 'English' ? 'Failed to fetch medical information. Please try again.' : 'སྨན་བཅོས་གནས་ཚུལ་ལེན་མ་ཐུབ། བསྐྱར་དུ་མངགས་རོགས།');
    } finally {
      setLoading(false);
    }
  };

  const exportJSON = (data: any, name: string) => {
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `${name.replace(/\s+/g, '_').toLowerCase()}_report.json`;
    link.click();
    URL.revokeObjectURL(url);
  };

  const handlePrint = () => {
    window.print();
  };

  const t = {
    diseaseLookup: language === 'English' ? 'Disease' : 'ནད་གཞི།',
    symptomChecker: language === 'English' ? 'Symptoms' : 'ནད་རྟགས།',
    preventionLabels: language === 'English' ? 'Prevention' : 'སྔོན་འགོག',
    searchPlaceholder: mode === 'disease' 
      ? (language === 'English' ? 'e.g. Hypertension' : 'དཔེར་ན། ཁྲག་ཤེད་མཐོ་པོ།') 
      : mode === 'symptoms' 
      ? (language === 'English' ? 'e.g. Headache, Fever' : 'དཔེར་ན། མགོ་ན་བ། ཚ་བ་རྒྱག་པ།')
      : (language === 'English' ? 'e.g. Type 2 Diabetes' : 'དཔེར་ན། གཅིན་སྙི་ཟ་ཁུ།'),
    disclaimer: language === 'English' 
      ? 'Educational purpose only. Not a medical substitute.' 
      : 'སློབ་སྦྱོང་གི་ཆེད་དུ་ཁོ་ན་ཡིན། སྨན་པའི་ལམ་སྟོན་གྱི་ཚབ་བྱེད་མི་ཐུབ།',
    tipsHeader: language === 'English' ? 'Quick Reference Tips' : 'མྱུར་བའི་ལམ་སྟོན།',
    consulting: language === 'English' ? 'Consulting medical records...' : 'སྨན་བཅོས་ཡིག་ཆ་བལྟ་བཞིན་པ།...',
  };

  return (
    <div className="max-w-7xl mx-auto px-4 py-8 md:py-12">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* Left Column: Search Controls */}
        <aside className="lg:col-span-4 space-y-6 no-print">
          <div className="bg-white rounded-3xl p-6 shadow-sm border border-natural-border">
            <div className="flex justify-between items-center mb-4">
              <h2 className="font-serif text-xl text-natural-dark">{language === 'English' ? 'Search Directory' : 'འཚོལ་བཤེར།'}</h2>
              <button 
                onClick={() => setLanguage(l => l === 'English' ? 'Tibetan' : 'English')}
                className="flex items-center gap-2 px-3 py-1.5 rounded-xl bg-natural-bg text-natural-accent hover:bg-natural-accent hover:text-white transition-all text-[10px] font-bold uppercase tracking-wider shadow-sm"
              >
                <Languages size={14} />
                {language === 'English' ? 'Tibetan' : 'English'}
              </button>
            </div>
            
            <div className="space-y-6">
              <div>
                <label className="text-[10px] uppercase font-bold text-[#A59F94] tracking-widest block mb-2">{language === 'English' ? 'Lookup Mode' : 'འཚོལ་བཤེར་བྱེད་སྟངས།'}</label>
                <div className="flex bg-natural-bg rounded-xl p-1">
                  <button
                    onClick={() => setMode('disease')}
                    className={`flex-1 py-2 text-[10px] font-bold rounded-lg transition-all ${
                      mode === 'disease' ? 'bg-white shadow-sm text-natural-dark' : 'text-natural-muted hover:text-natural-accent'
                    }`}
                  >
                    {t.diseaseLookup}
                  </button>
                  <button
                    onClick={() => setMode('symptoms')}
                    className={`flex-1 py-2 text-[10px] font-bold rounded-lg transition-all ${
                      mode === 'symptoms' ? 'bg-white shadow-sm text-natural-dark' : 'text-natural-muted hover:text-natural-accent'
                    }`}
                  >
                    {t.symptomChecker}
                  </button>
                  <button
                    onClick={() => setMode('prevention')}
                    className={`flex-1 py-2 text-[10px] font-bold rounded-lg transition-all ${
                      mode === 'prevention' ? 'bg-white shadow-sm text-natural-dark' : 'text-natural-muted hover:text-natural-accent'
                    }`}
                  >
                    {t.preventionLabels}
                  </button>
                </div>
              </div>

              <form onSubmit={handleSearch} className="space-y-4">
                <div>
                  <label className="text-[10px] uppercase font-bold text-[#A59F94] tracking-widest block mb-1">{language === 'English' ? 'Query' : 'འཚོལ་བྱ།'}</label>
                  <div className="relative">
                    <input
                      type="text"
                      value={query}
                      onChange={(e) => setQuery(e.target.value)}
                      placeholder={t.searchPlaceholder}
                      className="w-full bg-natural-bg border-none rounded-xl py-3 px-4 pr-12 text-sm focus:ring-2 focus:ring-natural-accent transition-all text-natural-text placeholder:text-[#A59F94]"
                    />
                    <button 
                      type="submit"
                      disabled={loading || !query.trim()}
                      className="absolute right-2 top-1/2 -translate-y-1/2 text-natural-accent hover:text-natural-dark transition-colors disabled:opacity-30"
                    >
                      {loading ? <Loader2 size={20} className="animate-spin" /> : <Search size={20} />}
                    </button>
                  </div>
                </div>
              </form>
            </div>

            <div className="mt-6 flex items-start gap-2 text-xs text-[#A59F94] bg-natural-bg p-3 rounded-xl">
              <AlertCircle size={14} className="shrink-0 mt-0.5" />
              <span>{t.disclaimer}</span>
            </div>
          </div>

          <div className="bg-[#FBF9F6] border-2 border-dashed border-natural-border rounded-3xl p-6 hidden lg:block">
            <h3 className="text-[11px] uppercase font-black text-[#A59F94] tracking-tighter mb-4">{t.tipsHeader}</h3>
            <ul className="space-y-4">
              <li className="flex items-center gap-3 text-sm text-natural-accent font-medium p-2 bg-white rounded-xl border border-natural-border">
                <div className="w-2 h-2 rounded-full bg-natural-secondary"></div> {language === 'English' ? 'Hydration is key' : 'ཆུ་འཐུང་རྒྱུ་གལ་ཆེ་།'}
              </li>
              <li className="flex items-center gap-3 text-sm text-natural-muted font-medium p-2 hover:bg-white rounded-xl transition-all cursor-pointer">
                <div className="w-2 h-2 rounded-full bg-natural-border"></div> {language === 'English' ? 'Rest and recovery' : 'ངལ་གསོ་རྒྱག་རྒྱུ།'}
              </li>
              <li className="flex items-center gap-3 text-sm text-natural-muted font-medium p-2 hover:bg-white rounded-xl transition-all cursor-pointer">
                <div className="w-2 h-2 rounded-full bg-natural-border"></div> {language === 'English' ? 'Warning signs' : 'སེམས་ཟོན་བྱེད་དགོས།'}
              </li>
            </ul>
          </div>
        </aside>

        {/* Right Column: Result Display */}
        <div className="lg:col-span-8 min-h-[500px] flex flex-col">
          <AnimatePresence mode="wait">
            {loading && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="flex-1 flex flex-col items-center justify-center bg-white rounded-[32px] border border-natural-border shadow-sm p-12"
              >
                <div className="w-12 h-12 border-4 border-natural-accent/20 border-t-natural-accent rounded-full animate-spin mb-4" />
                <p className="text-natural-muted font-medium italic">{t.consulting}</p>
              </motion.div>
            )}

            {!loading && !diseaseResult && !symptomResult && !preventionResult && !error && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="flex-1 flex flex-col items-center justify-center text-center p-12 bg-white rounded-[32px] border border-natural-border shadow-sm"
              >
                <div className="text-natural-border mb-6">
                  <Stethoscope size={64} strokeWidth={1} />
                </div>
                <h3 className="text-2xl font-serif text-natural-dark mb-2">{language === 'English' ? 'Medical Reference Portal' : 'སྨན་བཅོས་དཔྱད་གཞི་ལྟེ་གནས།'}</h3>
                <p className="text-natural-muted max-w-sm mx-auto">
                  {language === 'English' ? 'Type a disease or symptoms to begin exploring the healthcare education database.' : 'ནད་གཞིའམ་ནད་རྟགས་བྲིས་ནས་སྨན་བཅོས་སློབ་སྦྱོང་གི་གཞི་གྲངས་མཛོད་འཚོལ་བཤེར་གནང་རོགས།'}
                </p>
              </motion.div>
            )}

            {error && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="flex-1 p-12 bg-white rounded-[32px] border border-natural-border shadow-sm flex flex-col items-center justify-center text-center"
              >
                <AlertCircle className="text-natural-secondary mb-4" size={48} />
                <h3 className="text-xl font-serif text-natural-dark mb-2">{language === 'English' ? 'Information Unavailable' : 'གནས་ཚུལ་ཐོབ་མ་ཐུབ།'}</h3>
                <p className="text-natural-muted">{error}</p>
              </motion.div>
            )}

            {diseaseResult && mode === 'disease' && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="flex-1 bg-white rounded-[32px] p-8 md:p-12 shadow-lg border-l-8 border-l-natural-accent border border-natural-border flex flex-col relative overflow-hidden"
              >
                <div className="absolute top-0 right-0 p-8 opacity-[0.03] pointer-events-none">
                  <Stethoscope size={160} />
                </div>

                <div className="flex flex-col md:flex-row justify-between items-start mb-8 gap-4 relative z-10">
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-3">
                      <span className="text-[10px] uppercase font-black bg-natural-accent/10 text-natural-accent px-3 py-1 rounded-full flex items-center gap-1.5">
                        <Activity size={12} /> {language === 'English' ? 'Clinical Profile' : 'ནད་གཞིའི་གནས་ཚུལ།'}
                      </span>
                    </div>
                    <h1 className="text-4xl md:text-5xl font-serif mb-4 tracking-tighter text-natural-dark leading-tight">{diseaseResult.diseaseName}</h1>
                    <p className="text-natural-muted max-w-xl italic leading-relaxed">
                      {diseaseResult.description}
                    </p>
                  </div>
                  <div className="text-right">
                    <div className="text-xs text-[#A59F94] uppercase tracking-widest mb-1 italic">Knowledge Tier</div>
                    <div className="flex gap-1 justify-end">
                      <div className="w-3 h-3 rounded-full bg-natural-accent"></div>
                      <div className="w-3 h-3 rounded-full bg-natural-accent"></div>
                      <div className="w-3 h-3 rounded-full bg-natural-accent"></div>
                      <div className="w-3 h-3 rounded-full bg-natural-border"></div>
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 relative z-10">
                  <section className="space-y-6">
                    <div className="bg-[#FBF9F6] p-6 rounded-2xl border border-[#F2EDE7] shadow-sm">
                      <h4 className="text-natural-secondary font-bold text-xs uppercase tracking-widest mb-4 flex items-center gap-2">
                        <Activity size={14} /> {language === 'English' ? 'Symptoms' : 'ནད་རྟགས།'}
                      </h4>
                      <ul className="text-sm space-y-3 text-[#4A4742]">
                        {diseaseResult.symptoms.map((s, i) => (
                          <li key={i} className="flex gap-2">
                            <span className="text-natural-secondary">•</span>
                            {s}
                          </li>
                        ))}
                      </ul>
                    </div>
                    <div className="px-2">
                      <h4 className="text-natural-accent font-bold text-xs uppercase tracking-widest mb-3">{language === 'English' ? 'Causes & Origins' : 'ནད་རྐྱེན་དང་འབྱུང་ཁུངས།'}</h4>
                      <p className="text-sm text-natural-muted leading-relaxed italic">
                        {diseaseResult.causes}
                      </p>
                    </div>
                  </section>

                  <section className="space-y-6">
                    <div className="bg-natural-bg p-6 rounded-2xl border border-natural-border shadow-sm">
                      <h4 className="text-natural-accent font-bold text-xs uppercase tracking-widest mb-4 flex items-center gap-2">
                        <Shield size={14} /> {language === 'English' ? 'Prevention' : 'སྔོན་འགོག'}
                      </h4>
                      <ul className="text-xs space-y-3 text-natural-muted">
                        {diseaseResult.prevention.map((p, i) => (
                          <li key={i} className="flex gap-2">
                            <span className="text-natural-accent">→</span>
                            {p}
                          </li>
                        ))}
                      </ul>
                    </div>
                    <div className="px-2">
                      <h4 className="text-natural-accent font-bold text-xs uppercase tracking-widest mb-3">{language === 'English' ? 'Treatment Protocol' : 'བཅོས་ཐབས།'}</h4>
                      <ul className="text-sm space-y-2 text-natural-muted">
                        {diseaseResult.treatmentOptions.map((t, i) => (
                          <li key={i} className="flex gap-2 text-xs">
                            <span className="text-natural-accent">✓</span>
                            {t}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </section>
                </div>

                <div className="mt-8 pt-8 border-t border-[#F2EDE7] flex flex-wrap items-center justify-between gap-4 text-[11px] text-[#A59F94] uppercase tracking-widest relative z-10 no-print">
                  <span className="flex items-center gap-2 italic"><Info size={14} /> {language === 'English' ? 'Source: Educational Database' : 'འབྱུང་ཁུངས། ཤེས་ཡོན་གཞི་གྲངས་མཛོད།'}</span>
                  <div className="flex gap-4">
                    <button 
                      onClick={() => exportJSON(diseaseResult, diseaseResult.diseaseName)}
                      className="underline hover:text-natural-dark transition-colors"
                    >
                      {language === 'English' ? 'Export JSON' : 'JSON ཕྱིར་འདྲེན།'}
                    </button>
                    <button 
                      onClick={handlePrint}
                      className="underline hover:text-natural-dark transition-colors"
                    >
                      {language === 'English' ? 'Print PDF' : 'PDF པར་འདེབས།'}
                    </button>
                  </div>
                </div>
              </motion.div>
            )}

            {preventionResult && mode === 'prevention' && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="flex-1 bg-white rounded-[32px] p-8 md:p-12 shadow-lg border-l-8 border-l-emerald-600/50 border border-natural-border flex flex-col relative overflow-hidden"
              >
                <div className="absolute top-0 right-0 p-8 opacity-[0.03] pointer-events-none text-emerald-800">
                  <Shield size={160} />
                </div>

                <div className="mb-10 relative z-10">
                  <span className="text-[10px] uppercase font-black bg-emerald-50 text-emerald-700 px-3 py-1 rounded-full flex items-center w-fit gap-2 border border-emerald-100/50">
                    <Shield size={12} /> {language === 'English' ? 'Prevention Guide' : 'སྔོན་འགོག་ལམ་སྟོན།'}
                  </span>
                  <h1 className="text-4xl md:text-5xl font-serif mt-3 mb-2 tracking-tighter text-natural-dark leading-tight">{preventionResult.diseaseName}</h1>
                  <p className="text-natural-muted text-sm italic">{language === 'English' ? 'Wellness and risk reduction strategies' : 'འཕྲོད་བསྟེན་དང་ཉེན་ཁ་གཅོག་ཐབས།'}</p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 relative z-10">
                  <section className="space-y-8">
                    <div className="bg-emerald-50/30 p-6 rounded-2xl border border-emerald-100/50 shadow-sm">
                      <h4 className="text-emerald-800 font-bold text-xs uppercase tracking-widest mb-4 flex items-center gap-2">
                        {language === 'English' ? 'Lifestyle Enhancements' : 'འཚོ་བའི་གོམས་གཤིས་ལེགས་བཅོས།'}
                      </h4>
                      <ul className="text-sm space-y-3 text-emerald-900/80">
                        {preventionResult.lifestyleChanges.map((l, i) => (
                          <li key={i} className="flex gap-2">
                            <span className="text-emerald-600 font-bold">•</span>
                            {l}
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="px-2">
                      <h4 className="text-natural-accent font-bold text-xs uppercase tracking-widest mb-3">{language === 'English' ? 'Screening & Monitoring' : 'བརྟག་བཤེར་དང་ལྟ་ཞིབ།'}</h4>
                      <div className="flex flex-wrap gap-2">
                        {preventionResult.screeningRecommendations.map((s, i) => (
                          <div key={i} className="text-xs bg-white text-natural-muted px-3 py-2 rounded-xl flex items-center gap-2 border border-natural-border shadow-sm">
                            <TestTube size={12} className="text-natural-accent" />
                            {s}
                          </div>
                        ))}
                      </div>
                    </div>
                  </section>

                  <section className="space-y-8">
                    <div className="bg-natural-bg p-6 rounded-2xl border border-natural-border shadow-sm">
                      <h4 className="text-natural-accent font-bold text-xs uppercase tracking-widest mb-4 flex items-center gap-2">
                        {language === 'English' ? 'Immunotherapy & Shields' : 'སྨན་ཁབ་སྔོན་འགོག'}
                      </h4>
                      <div className="space-y-2">
                        {preventionResult.vaccinations.length > 0 ? (
                          preventionResult.vaccinations.map((v, i) => (
                            <div key={i} className="text-xs text-natural-muted bg-white p-3 rounded-xl border border-natural-border flex items-center gap-2">
                              <Shield size={12} className="text-natural-accent" />
                              {v}
                            </div>
                          ))
                        ) : (
                          <p className="text-xs text-natural-muted italic">{language === 'English' ? 'No specific vaccinations routinely indicated.' : 'དམིགས་བསལ་གྱི་སྨན་ཁབ་མེད།'}</p>
                        )}
                      </div>
                    </div>

                    <div className="bg-[#FBF9F6] p-6 rounded-2xl border border-[#F2EDE7] shadow-sm">
                      <h4 className="text-natural-secondary font-bold text-xs uppercase tracking-widest mb-4 flex items-center gap-2">
                        {language === 'English' ? 'Early Warning Signs' : 'སྔོན་བརྡའི་རྟགས་མཚན།'}
                      </h4>
                      <ul className="text-xs space-y-2 text-[#7A746B]">
                        {preventionResult.earlyWarningSigns.map((w, i) => (
                          <li key={i} className="flex gap-2 items-start">
                            <AlertCircle size={12} className="text-natural-secondary mt-0.5 shrink-0" />
                            {w}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </section>
                </div>

                <div className="mt-8 pt-8 border-t border-natural-border flex flex-wrap items-center justify-between gap-4 text-[11px] text-[#A59F94] uppercase tracking-widest relative z-10 no-print">
                  <span className="flex items-center gap-2 italic"><Info size={14} /> {language === 'English' ? 'Source: Educational Database' : 'འབྱུང་ཁུངས། ཤེས་ཡོན་གཞི་གྲངས་མཛོད།'}</span>
                  <div className="flex gap-4">
                    <button 
                      onClick={() => exportJSON(preventionResult, preventionResult.diseaseName)}
                      className="underline hover:text-natural-dark transition-colors"
                    >
                      {language === 'English' ? 'Export JSON' : 'JSON ཕྱིར་འདྲེན།'}
                    </button>
                    <button 
                      onClick={handlePrint}
                      className="underline hover:text-natural-dark transition-colors"
                    >
                      {language === 'English' ? 'Print PDF' : 'PDF པར་འདེབས།'}
                    </button>
                  </div>
                </div>
              </motion.div>
            )}

            {symptomResult && mode === 'symptoms' && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="flex-1 bg-white rounded-[32px] p-8 md:p-12 shadow-lg border-l-8 border-l-natural-secondary border border-natural-border relative overflow-hidden"
              >
                <div className="absolute top-0 right-0 p-8 opacity-[0.03] pointer-events-none text-natural-secondary">
                  <Activity size={160} />
                </div>

                <div className="mb-10 relative z-10">
                  <span className="text-[10px] uppercase font-black bg-natural-secondary/10 text-natural-secondary px-3 py-1 rounded-full border border-natural-secondary/20">
                    {language === 'English' ? 'Diagnostic Insight' : 'ནད་གཞིའི་དོགས་དཔྱོད།'}
                  </span>
                  <h2 className="text-3xl font-serif mt-3 text-natural-dark leading-tight">{language === 'English' ? 'Potential Correlations' : 'ནད་གཞི་ཡིན་སྲིད་པའི་རིགས།'}</h2>
                  <p className="text-natural-muted text-sm italic mt-2">{language === 'English' ? 'Based on your clinical descriptions' : 'ཁྱེད་ཀྱིས་བཤད་པའི་ནད་རྟགས་ལ་གཞིགས་ན།'}</p>
                </div>

                <div className="space-y-8 relative z-10">
                  {symptomResult.potentialDiseases.map((d, i) => (
                    <div key={i} className="group border-b border-natural-border pb-8 last:border-0 last:pb-0">
                      <div className="flex flex-wrap items-center justify-between gap-4 mb-4">
                        <h3 className="text-2xl font-serif text-natural-dark group-hover:text-natural-secondary transition-colors leading-tight">{d.name}</h3>
                        <span className={`px-4 py-1 rounded-full text-[10px] font-bold uppercase tracking-widest ${
                          d.likelihood === 'High' ? 'bg-natural-secondary text-white shadow-sm' :
                          d.likelihood === 'Medium' ? 'bg-[#F2EDE7] text-natural-secondary border border-natural-secondary/20' :
                          'bg-gray-50 text-gray-400'
                        }`}>
                          {d.likelihood} {language === 'English' ? 'Confidence' : 'ཡིན་སྲིད་པ།'}
                        </span>
                      </div>
                      
                      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                        <div className="md:col-span-2">
                          <h4 className="text-[10px] uppercase font-bold tracking-widest text-[#A59F94] mb-2">{language === 'English' ? 'Rationale' : 'རྒྱུ་མཚན།'}</h4>
                          <p className="text-sm text-natural-muted leading-relaxed">{d.explanation}</p>
                        </div>
                        <div>
                          <h4 className="text-[10px] uppercase font-bold tracking-widest text-[#A59F94] mb-2">{language === 'English' ? 'Diagnostics' : 'བརྟག་བཤེར།'}</h4>
                          <div className="space-y-1">
                            {d.recommendedTests.map((t, ti) => (
                              <div key={ti} className="text-xs text-natural-muted flex items-center gap-2">
                                <TestTube size={12} className="text-natural-accent" />
                                {t}
                              </div>
                            ))}
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
                
                <div className="mt-12 p-6 bg-natural-bg rounded-2xl border border-natural-border flex items-start gap-4 relative z-10">
                  <Info className="shrink-0 text-natural-accent" size={20} />
                  <p className="text-xs text-natural-muted leading-relaxed italic">
                    {language === 'English' 
                      ? 'Multiple conditions share symptoms. Professional clinical evaluation is required for definitive diagnosis.' 
                      : 'ནད་རྟགས་འདྲ་བའི་ནད་གཞི་མང་པོ་ཡོད་པས། ངེས་པར་དུ་སྨན་པར་བསྟེན་ནས་བརྟག་བཤེར་བྱེད་དགོས།'}
                  </p>
                </div>

                <div className="mt-8 pt-8 border-t border-natural-border flex flex-wrap items-center justify-between gap-4 text-[11px] text-[#A59F94] uppercase tracking-widest relative z-10 no-print">
                  <span className="flex items-center gap-2 italic"><Info size={14} /> {language === 'English' ? 'Source: Educational Database' : 'འབྱུང་ཁུངས། ཤེས་ཡོན་གཞི་གྲངས་མཛོད།'}</span>
                  <div className="flex gap-4">
                    <button 
                      onClick={() => exportJSON(symptomResult, 'symptom_analysis')}
                      className="underline hover:text-natural-dark transition-colors"
                    >
                      {language === 'English' ? 'Export JSON' : 'JSON ཕྱིར་འདྲེན།'}
                    </button>
                    <button 
                      onClick={handlePrint}
                      className="underline hover:text-natural-dark transition-colors"
                    >
                      {language === 'English' ? 'Print PDF' : 'PDF པར་འདེབས།'}
                    </button>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
