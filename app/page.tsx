'use client';

import { useState } from 'react';

const FIELDS = [
  { name: 'skillLevel', label: 'Your Skill Level', placeholder: 'Select your soldering experience', type: 'select', options: ['Complete Beginner', 'Beginner (< 1 year)', 'Intermediate (1-3 years)', 'Advanced (3+ years)', 'Professional'] },
  { name: 'projectType', label: 'Project Type', placeholder: 'What will you be soldering?', type: 'select', options: ['Through-hole electronics', 'SMD/Surface mount', 'Mixed through-hole + SMD', 'Cable/wire splicing', 'Header pins/connectors', 'Pin header replacement', 'BGA/Chip rework'] },
  { name: 'hasSolderingIron', label: 'Soldering Equipment', placeholder: 'What equipment do you have?', type: 'select', options: ['Temperature-adjustable station (recommended)', 'Fixed-temperature iron', 'Soldering station with unknown specs', 'No iron yet — need recommendations', 'Hot air rework station available'] },
  { name: 'ironTemp', label: 'Current Iron Temperature', placeholder: 'Typical working temperature', type: 'select', options: ['Not yet set', '250°C (low temp)', '300°C', '350°C (standard)', '380°C', '400°C (high temp)', '450°C (for heavy components)'] },
  { name: 'componentTypes', label: 'Component Types to Solder', placeholder: 'Types of components', type: 'select', options: ['Resistors & capacitors only', 'Resistors, capacitors, diodes', 'ICs and chips (DIP packages)', 'Header pins and connectors', 'SMD 0805/0603 components', 'QFP/TQFP IC packages', 'Mixed — variety of components'] },
  { name: 'workspaceVentilation', label: 'Workspace Ventilation', placeholder: 'How well ventilated is your workspace?', type: 'select', options: ['Basic (open window)', 'Good (cross-ventilation)', 'Excellent ( fume extractor)', 'Enclosed space — concern', 'Not sure — need advice'] },
];

export default function Home() {
  const [values, setValues] = useState<Record<string, string>>({});
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState('');

  const handleChange = (name: string, value: string) => setValues(prev => ({ ...prev, [name]: value }));

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setResult('');
    try {
      const res = await fetch('/api/generate', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(values) });
      const data = await res.json();
      setResult(data.result || data.error || 'No response.');
    } catch (err: any) { setResult('Error: ' + err.message); }
    setLoading(false);
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-900 via-gray-950 to-gray-900 text-gray-100 flex flex-col">
      <header className="border-b border-gray-800 px-6 py-5">
        <div className="max-w-3xl mx-auto flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-orange-600 flex items-center justify-center text-lg font-bold">🔥</div>
          <div>
            <h1 className="text-xl font-semibold">Soldering Tutorial & Safety Guide</h1>
            <p className="text-sm text-gray-400">Maker safety protocols & step-by-step tutorials via AI</p>
          </div>
        </div>
      </header>
      <main className="flex-1 max-w-3xl mx-auto w-full px-6 py-8 flex flex-col gap-8">
        <form onSubmit={handleSubmit} className="flex flex-col gap-5">
          <div className="bg-gray-800/50 border border-gray-700 rounded-2xl p-6 flex flex-col gap-5">
            <h2 className="text-sm font-semibold text-orange-400 uppercase tracking-wider">Your Setup</h2>
            {FIELDS.map(field => (
              <div key={field.name} className="flex flex-col gap-2">
                <label className="text-sm font-medium text-gray-300">{field.label}</label>
                {field.type === 'select' ? (
                  <select value={values[field.name] || ''} onChange={e => handleChange(field.name, e.target.value)} className="bg-gray-900 border border-gray-700 rounded-lg px-4 py-3 text-gray-100 focus:outline-none focus:border-orange-500 transition-colors">
                    <option value="">Select...</option>
                    {field.options?.map(opt => <option key={opt} value={opt}>{opt}</option>)}
                  </select>
                ) : (
                  <input type="text" value={values[field.name] || ''} onChange={e => handleChange(field.name, e.target.value)} placeholder={field.placeholder} className="bg-gray-900 border border-gray-700 rounded-lg px-4 py-3 text-gray-100 placeholder-gray-500 focus:outline-none focus:border-orange-500 transition-colors" />
                )}
              </div>
            ))}
          </div>
          <button type="submit" disabled={loading} className="w-full py-4 rounded-xl bg-orange-600 hover:bg-orange-500 disabled:opacity-50 disabled:cursor-not-allowed text-white font-semibold text-lg transition-all">
            {loading ? <span className="flex items-center justify-center gap-2"><svg className="animate-spin h-5 w-5" viewBox="0 0 24 24" fill="none"><circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"/><path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"/></svg>Generating...</span> : 'Generate Tutorial & Safety Guide'}
          </button>
        </form>
        {result && (
          <div className="bg-gray-800/50 border border-gray-700 rounded-2xl p-6">
            <h3 className="font-semibold text-orange-400 mb-4">Generated Tutorial</h3>
            <pre className="whitespace-pre-wrap text-sm text-gray-300 leading-relaxed font-mono">{result}</pre>
          </div>
        )}
      </main>
    </div>
  );
}