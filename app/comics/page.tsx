'use client';

import { useState } from 'react';

const comics = [
  {
    id: 'priya-en',
    title: 'Priya — The Accessibility Warrior',
    language: 'English',
    source: 'NCERT / Ministry of Education',
    description: 'An official NCERT comic about accessibility, inclusion and how accessible spaces help everyone.',
    pdf: 'https://ncert.nic.in/pdf/publication/otherpublications/pawe1.pdf'
  },
  {
    id: 'priya-hi',
    title: 'प्रिया — सुगम्यता योद्धा',
    language: 'Hindi',
    source: 'NCERT / Ministry of Education',
    description: 'सुगम्यता, समावेशन और सभी के लिए सुविधाजनक वातावरण पर आधिकारिक एनसीईआरटी कॉमिक।',
    pdf: 'https://ncert.nic.in/pdf/publication/otherpublications/pawh1.pdf'
  }
];

export default function ComicsReader() {
  const [selectedId, setSelectedId] = useState(comics[0].id);
  const selected = comics.find((comic) => comic.id === selectedId) ?? comics[0];

  return (
    <main style={{ maxWidth: 1180, margin: '0 auto', padding: '32px 20px 70px' }}>
      <a href="../" style={{ color: '#17223b', fontWeight: 800, textDecoration: 'none' }}>← Back to Malay’s Story Trail</a>

      <section style={{ padding: '48px 0 24px' }}>
        <span className="eyebrow">NCERT comic reader</span>
        <h1 style={{ fontSize: 'clamp(2.8rem, 7vw, 5.8rem)', maxWidth: 900, marginBottom: 16 }}>Read official comics inside the app.</h1>
        <p style={{ maxWidth: 760 }}>The comic remains hosted by NCERT. MalayStudyApp provides a reading interface, language choice and follow-up learning prompts without copying or republishing NCERT artwork.</p>
      </section>

      <section style={{ display: 'grid', gridTemplateColumns: 'minmax(240px, 320px) 1fr', gap: 20, alignItems: 'start' }} className="comic-layout">
        <aside style={{ display: 'grid', gap: 12 }}>
          {comics.map((comic) => (
            <button
              key={comic.id}
              onClick={() => setSelectedId(comic.id)}
              style={{
                textAlign: 'left',
                borderRadius: 20,
                padding: 18,
                border: selectedId === comic.id ? '2px solid #e6753f' : '1px solid #d9d2c7',
                background: selectedId === comic.id ? '#fff3e9' : '#fff',
                color: '#17223b'
              }}
            >
              <strong style={{ display: 'block', marginBottom: 6 }}>{comic.title}</strong>
              <span style={{ fontSize: '.86rem' }}>{comic.language} · {comic.source}</span>
            </button>
          ))}

          <div style={{ padding: 18, borderRadius: 20, background: '#eaf5f1' }}>
            <strong>After reading</strong>
            <p style={{ marginBottom: 0 }}>Ask Malay to explain one accessibility problem, one solution and one new English word from the comic.</p>
          </div>
        </aside>

        <section style={{ background: '#fff', border: '1px solid #ded9cf', borderRadius: 24, overflow: 'hidden' }}>
          <div style={{ padding: 20, borderBottom: '1px solid #ded9cf' }}>
            <span className="eyebrow">{selected.language}</span>
            <h2>{selected.title}</h2>
            <p>{selected.description}</p>
            <a href={selected.pdf} target="_blank" rel="noreferrer" style={{ color: '#c6532f', fontWeight: 800 }}>Open full-screen on NCERT ↗</a>
          </div>
          <iframe
            key={selected.pdf}
            src={`${selected.pdf}#toolbar=1&navpanes=0`}
            title={selected.title}
            style={{ width: '100%', height: '75vh', minHeight: 620, border: 0, display: 'block' }}
          />
        </section>
      </section>

      <style jsx>{`
        @media (max-width: 800px) {
          .comic-layout { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </main>
  );
}
