/*
ClarityCompass.jsx (React + Tailwind)

What this file contains:
1) Step-by-step setup instructions (below) — exactly what files to create and where.
2) A single React component (default export) that renders the full page using Tailwind classes.
3) An embedded "data file" export (clarityData) at the bottom — you can move this to src/data/clarityData.js if you prefer.

How to use:
- Make sure your project has Tailwind configured. (Create React App + Tailwind or Vite + Tailwind)
- Create a file: src/components/ClarityCompass.jsx and paste the code below.
- (Optional) Move the `clarityData` export into src/data/clarityData.js and import it.
- Import the component in App.jsx: `import ClarityCompass from './components/ClarityCompass'` and render <ClarityCompass />.

Step-by-step file split suggestion (already included inline):
- src/components/ClarityCompass.jsx  <-- this file (component)
- src/data/clarityData.js            <-- move the `clarityData` export here (optional)


-------------------- START OF CODE --------------------
*/
import React, { useState } from 'react';

// Small utility: safe string -> default
const or = (v, d = '') => (v === undefined || v === null || v === '' ? d : v);

export default function ClarityCompass() {
  // load initial data from embedded data file (you can move this to a separate file later)
  const [data, setData] = useState(clarityData);
  const [progress, setProgress] = useState(0);

  // controlled form handlers for an example section
  const handleChange = (sectionKey, fieldKey, value, index = null) => {
    setData(prev => {
      const copy = JSON.parse(JSON.stringify(prev));
      if (index === null) {
        copy[sectionKey][fieldKey] = value;
      } else {
        copy[sectionKey][fieldKey][index] = value;
      }
      return copy;
    });
    // simple progress calc (percentage of non-empty fields across main sections)
    setTimeout(() => computeProgress(), 200);
  };

  const computeProgress = () => {
    const fields = [
      ['wins', 'achievements'],
      ['profile', 'hardSkills'],
      ['superpower', 'who'],
      ['smartGoal', 'specific'],
      ['vision', 'threeYears'],
      ['commit', 'fullName'],
    ];
    let total = 0,
      filled = 0;
    fields.forEach(([s, f]) => {
      total++;
      const val = getValueByPath(data, s, f);
      if (Array.isArray(val)) {
        if (val.some(v => v && v.toString().trim().length > 0)) filled++;
      } else if (val && val.toString().trim().length > 0) filled++;
    });
    setProgress(Math.round((filled / total) * 100));
  };

  const getValueByPath = (obj, a, b) => (obj && obj[a] ? obj[a][b] : '');

  const addMoreWin = () => {
    setData(prev => {
      const copy = { ...prev };
      copy.wins.achievements.push({ achievement: '', reason: '', strength: '' });
      return copy;
    });
  };

  const clearAll = () => {
    setData(clarityData);
    setProgress(0);
  };

  const downloadPDF = () => {
    // placeholder: in real app use html2canvas + jsPDF (user can ask me to add)
    alert('Download PDF flow not implemented in this snippet. I can add html2canvas + jsPDF on request.');
  };

  return (
    <div className="min-h-screen bg-slate-50 p-6 md:p-12">
      <div className="relative rounded-2xl p-8 md:p-12 shadow-2xl border-8 border-white overflow-hidden" style={{ background: 'linear-gradient(135deg,#667eea 0%,#764ba2 100%)' }}>
        <div className="absolute top-5 left-5 w-20 h-20 border-t-4 border-l-4 border-white/30 rounded-tr-md"></div>
        <div className="absolute top-5 right-5 w-20 h-20 border-t-4 border-r-4 border-white/30 rounded-tl-md"></div>
        <div className="text-center relative z-10 text-white">
          <div className="inline-block bg-white/10 p-2 rounded-full mb-4 shadow-sm">
            <h1 className="text-3xl md:text-4xl font-extrabold tracking-wide bg-clip-text text-transparent" style={{ background: 'linear-gradient(135deg,#667eea 0%,#764ba2 100%)' }}>
              Certificate of Clarity & Action
            </h1>
          </div>

          <p className="mt-4 text-lg font-medium">This certificate is proudly awarded to</p>
          <div className="mt-6 inline-block bg-white/90 p-6 rounded-xl shadow-md border-2 border-yellow-300/30">
            <span className="text-5xl md:text-6xl font-extrabold" style={{ fontFamily: 'Georgia, serif' }}>{or(data.certificate.name, 'Your Name')}</span>
          </div>

          <p className="mt-6 text-white/90 text-lg font-medium">for successfully completing the Clarity Journey and defining their unique</p>
          <div className="mt-2 text-2xl font-bold">Superpower Statement</div>

          <div className="mt-6 mx-auto max-w-3xl p-6 rounded-xl bg-white text-slate-900 italic border-2 border-yellow-300/40 shadow-lg">
            "As ___, I use my talent for ___, fueled by my passion for ___, to help ___ ___."
          </div>

          <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-6 items-end">
            <div>
              <div className="h-12 border-b-4 border-white/80 w-56 mb-2 shadow-sm"></div>
              <div className="font-serif font-bold text-white text-lg">Rozgar Sarathi</div>
              <div className="text-white/90 text-sm font-medium">Guidance Partner</div>
            </div>
            <div className="text-center bg-white/95 p-4 rounded-lg shadow">
              <div className="text-xs text-slate-500 font-semibold">Awarded on:</div>
              <div className="font-bold text-sky-600">{data.certificate.awardedOn}</div>
              <div className="mt-2 text-xs text-slate-500 font-semibold">Certificate ID</div>
              <div className="font-mono font-bold text-blue-700">{data.certificate.id}</div>
            </div>
            <div className="text-right">
              <div className="h-12 border-b-4 border-white/80 w-56 ml-auto mb-2 shadow-sm"></div>
              <div className="font-serif font-bold text-white text-lg">Safaltha Sarthi</div>
              <div className="text-white/90 text-sm font-medium">Success Partner</div>
            </div>
          </div>
        </div>
      </div>

      {/* MAIN CONTENT */}
      <div className="max-w-6xl mx-auto mt-8">
        <header className="text-center mb-8">
          <h1 className="text-3xl md:text-4xl font-extrabold text-sky-600">Clarity Compass</h1>
          <h2 className="text-xl md:text-2xl font-bold text-slate-800">From Stuck to Unstoppable</h2>

          <div className="mt-4 text-slate-700 max-w-3xl mx-auto">
            <p className="font-semibold">This Clarity Compass is worth <strong>₹1,999</strong> — and you're getting it for <strong>FREE</strong>.</p>
            <p className="mt-2 text-slate-700">Thanks to <strong>Safalta Sarathi</strong>, you now have access to a premium career clarity system designed to take you:</p>
            <p className="mt-2 font-semibold text-sky-600">From Confusion → to Clarity → to Confidence → to Getting Hired → to Becoming Unstoppable.</p>
          </div>

          <div className="mt-6 mx-auto bg-sky-100 p-4 rounded-lg max-w-xl">
            <p className="font-semibold">A message from Safalta Sarathi</p>
            <p className="text-sm text-slate-600">This isn't just a form — it's your turning point. Every answer you write is a step out of confusion and into clarity.</p>
          </div>
        </header>

        {/* NAV */}
        <nav className="flex flex-wrap justify-center gap-3 mb-6">
          {['Wins', 'Profile', 'Superpower', 'Smart Goal', 'Vision', 'Commit'].map(k => (
            <a key={k} href={`#${k.replace(/\s+/g, '')}`} className="px-4 py-2 rounded-full bg-white shadow text-sm font-medium text-slate-800">{k}</a>
          ))}
        </nav>

        {/* Progress */}
        <div className="mb-6 bg-white p-4 rounded-lg shadow">
          <div className="flex justify-between items-center mb-2">
            <span className="font-semibold">Progress: {progress}%</span>
            <div>
              <button onClick={() => {
                // simulate save
                alert('Saved (demo)');
              }} className="px-3 py-1 rounded-md bg-white border">Save</button>
            </div>
          </div>
          <div className="w-full h-2 bg-white rounded-full overflow-hidden">
            <div className="h-full bg-sky-600" style={{ width: `${progress}%`, transition: 'width .3s' }} />
          </div>
        </div>

        {/* Sections */}
        <Section id="wins" title="1) Celebrate Your Wins" subtitleShort="Proof You're Closer Than You Think">
          <p className="text-slate-600">You're already better than you think. Write down 1-3 real wins.</p>
          <div className="mt-4 space-y-4">
            {data.wins.achievements.map((a, idx) => (
              <div key={idx} className="grid md:grid-cols-3 gap-4">
                <div>
                  <label className="font-semibold block mb-1">Achievement</label>
                  <input value={a.achievement} onChange={e => handleChange('wins', 'achievements', e.target.value, idx)} placeholder="e.g., Organized college fest" className="w-full border-b p-1 bg-transparent" />
                </div>
                <div>
                  <label className="font-semibold block mb-1">Why it felt good</label>
                  <input value={a.reason} onChange={e => handleChange('wins', 'achievements', e.target.value, idx)} placeholder="e.g., Everyone enjoyed it" className="w-full border-b p-1 bg-transparent" />
                </div>
                <div>
                  <label className="font-semibold block mb-1">Strength used</label>
                  <input value={a.strength} onChange={e => handleChange('wins', 'achievements', e.target.value, idx)} placeholder="e.g., Leadership" className="w-full border-b p-1 bg-transparent" />
                </div>
              </div>
            ))}
          </div>
          <div className="text-center mt-4">
            <button onClick={addMoreWin} className="px-4 py-2 bg-sky-600 text-white rounded-md font-semibold">Add More</button>
          </div>
        </Section>

        <Section id="profile" title="2) Your Profile" subtitleShort="Your Success Toolkit">
          <p className="text-slate-600">These aren't just skills — they're your strongest assets.</p>
          <div className="mt-4 grid md:grid-cols-3 gap-4">
            <div>
              <label className="font-semibold block mb-1">Hard skills</label>
              {data.profile.hardSkills.map((s, i) => (
                <input key={i} value={s} onChange={e => handleChange('profile', 'hardSkills', e.target.value, i)} className="w-full border-b p-1 bg-transparent mb-2" placeholder={`e.g., Excel, Python`} />
              ))}
            </div>
            <div>
              <label className="font-semibold block mb-1">Soft skills</label>
              {data.profile.softSkills.map((s, i) => (
                <input key={i} value={s} onChange={e => handleChange('profile', 'softSkills', e.target.value, i)} className="w-full border-b p-1 bg-transparent mb-2" placeholder={`e.g., Communication`} />
              ))}
            </div>
            <div>
              <label className="font-semibold block mb-1">Passions</label>
              {data.profile.passions.map((s, i) => (
                <input key={i} value={s} onChange={e => handleChange('profile', 'passions', e.target.value, i)} className="w-full border-b p-1 bg-transparent mb-2" placeholder={`e.g., Teaching`} />
              ))}
            </div>
          </div>
        </Section>

        <Section id="superpower" title="3) Superpower (One-liner)" subtitleShort="Your Story in a Single Line">
          <p className="text-slate-600">This one sentence captures who you really are.</p>
          <div className="mt-4 grid md:grid-cols-5 gap-4">
            {['who', 'best', 'love', 'help', 'impact'].map((k, i) => (
              <div key={k}>
                <label className="font-semibold block mb-1">{['Who I am', 'What I do best', 'What I love', 'Who I help', 'Impact'][i]}</label>
                <input value={data.superpower[k]} onChange={e => handleChange('superpower', k, e.target.value)} className="w-full border-b p-1 bg-transparent" />
              </div>
            ))}
          </div>
        </Section>

        <Section id="smart" title="4) Your SMART Goal" subtitleShort="Turn Your Dream into a Done Deal">
          <div className="mt-4 grid md:grid-cols-5 gap-4">
            {['specific', 'measurable', 'achievable', 'relevant', 'timebound'].map((k, i) => (
              <div key={k}>
                <label className="font-semibold block mb-1">{['Specific','Measurable','Achievable','Relevant','Time-bound'][i]}</label>
                <input value={data.smartGoal[k]} onChange={e => handleChange('smartGoal', k, e.target.value)} className="w-full border p-2 rounded bg-transparent" />
              </div>
            ))}
          </div>
        </Section>

        <Section id="vision" title="5) Vision" subtitleShort="See It. Feel It. Build It.">
          <div className="mt-4 grid md:grid-cols-2 gap-4">
            <div>
              <label className="font-semibold block mb-1">3 Years From Now — Career</label>
              <textarea value={data.vision.threeYears} onChange={e => handleChange('vision', 'threeYears', e.target.value)} rows={3} className="w-full border p-2 rounded" />
            </div>
            <div>
              <label className="font-semibold block mb-1">Skills & Knowledge</label>
              <textarea value={data.vision.skills} onChange={e => handleChange('vision', 'skills', e.target.value)} rows={3} className="w-full border p-2 rounded" />
            </div>
            <div>
              <label className="font-semibold block mb-1">A Day in Your Ideal Life</label>
              <textarea value={data.vision.day} onChange={e => handleChange('vision', 'day', e.target.value)} rows={3} className="w-full border p-2 rounded" />
            </div>
            <div>
              <label className="font-semibold block mb-1">The Difference You Make</label>
              <textarea value={data.vision.difference} onChange={e => handleChange('vision', 'difference', e.target.value)} rows={3} className="w-full border p-2 rounded" />
            </div>
          </div>
        </Section>

        <Section id="commit" title="6) Commitment" subtitleShort="This Is Your Promise to Yourself">
          <div className="mt-4 grid md:grid-cols-4 gap-4">
            <div>
              <label className="font-semibold block mb-1">Full name</label>
              <input value={data.commit.fullName} onChange={e => handleChange('commit', 'fullName', e.target.value)} className="w-full border-b p-1 bg-transparent" />
            </div>
            <div>
              <label className="font-semibold block mb-1">Phone</label>
              <input value={data.commit.phone} onChange={e => handleChange('commit', 'phone', e.target.value)} maxLength={10} className="w-full border-b p-1 bg-transparent" />
            </div>
            <div>
              <label className="font-semibold block mb-1">Email</label>
              <input value={data.commit.email} onChange={e => handleChange('commit', 'email', e.target.value)} className="w-full border-b p-1 bg-transparent" />
            </div>
            <div>
              <label className="font-semibold block mb-1">Date</label>
              <input value={data.commit.date} onChange={e => handleChange('commit', 'date', e.target.value)} type="date" className="w-full border-b p-1 bg-transparent" />
            </div>
          </div>
        </Section>

        <footer className="flex flex-wrap gap-3 justify-center mt-8">
          <button onClick={clearAll} className="px-4 py-2 bg-white border rounded">Clear All</button>
          <button onClick={downloadPDF} disabled={progress < 80} className={`px-4 py-2 rounded ${progress >= 80 ? 'bg-sky-600 text-white' : 'bg-gray-400 text-white cursor-not-allowed'}`}>Download PDF</button>
          <button disabled className="px-4 py-2 rounded bg-gray-400 text-white">Download Certificate</button>
        </footer>

      </div>
    </div>
  );
}


/* Small presentational Section component used above */
function Section({ id, title, subtitleShort, children }) {
  return (
    <section id={id} className="bg-white rounded-lg p-6 mb-6 shadow">
      <h2 className="text-xl font-bold mb-1">{title}</h2>
      <p className="text-sky-600 font-semibold mb-2">{subtitleShort}</p>
      <div className="text-slate-600 mb-4">{children}</div>
    </section>
  );
}


/* Utility data file (you can move this export to src/data/clarityData.js) */
export const clarityData = {
  certificate: {
    name: 'Your Name',
    awardedOn: '2025-12-05',
    id: 'S14-18479415',
  },
  wins: {
    achievements: [
      { achievement: '', reason: '', strength: '' },
    ],
  },
  profile: {
    hardSkills: ['', ''],
    softSkills: ['', ''],
    passions: ['', ''],
  },
  superpower: {
    who: '',
    best: '',
    love: '',
    help: '',
    impact: '',
  },
  smartGoal: {
    specific: '',
    measurable: '',
    achievable: '',
    relevant: '',
    timebound: '',
  },
  vision: {
    threeYears: '',
    skills: '',
    day: '',
    difference: '',
  },
  commit: {
    fullName: '',
    phone: '',
    email: '',
    date: '',
  },
};

/*
-------------------- END OF CODE --------------------

Notes & next steps I can do for you (pick any):
- Split this into separate files and produce a downloadable zip.
- Add html2canvas + jsPDF code to enable "Download PDF" for certificate + compact layout.
- Convert to plain CSS instead of Tailwind if you prefer the original inline-styles.
- Add form validation and localStorage auto-save.

*/
