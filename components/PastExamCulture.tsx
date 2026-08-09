'use client';

import { useState } from 'react';

type Q = {
  exam: string;
  year?: string;
  status: 'Verified PYQ' | 'Archive-derived practice';
  q: string;
  options: string[];
  answer: string;
  note?: string;
};

const bank: Q[] = [
  {
    exam: 'AISSEE / Sainik School',
    year: '2021',
    status: 'Verified PYQ',
    q: 'In which dance style is the story/theme traditionally taken from the Mahabharata and Ramayana?',
    options: ['Mohiniattam', 'Odissi', 'Bharatanatyam', 'Kuchipudi'],
    answer: 'Kuchipudi',
    note: 'Verified from AISSEE Class VI 2021 paper.'
  },
  {
    exam: 'Sainik School culture drill',
    status: 'Archive-derived practice',
    q: 'Which classical dance form originated in Tamil Nadu?',
    options: ['Kathak', 'Bharatanatyam', 'Kathakali', 'Odissi'],
    answer: 'Bharatanatyam'
  },
  {
    exam: 'Sainik School culture drill',
    status: 'Archive-derived practice',
    q: 'What is the classical music system mainly associated with North India?',
    options: ['Carnatic', 'Hindustani', 'Baul', 'Sufi only'],
    answer: 'Hindustani'
  },
  {
    exam: 'Sainik School culture drill',
    status: 'Archive-derived practice',
    q: 'Kathakali originated in which state?',
    options: ['Kerala', 'Karnataka', 'Odisha', 'Andhra Pradesh'],
    answer: 'Kerala'
  },
  {
    exam: 'RMS / Sainik recurring concept',
    status: 'Archive-derived practice',
    q: 'Madhubani painting is associated with which state?',
    options: ['Bihar', 'Gujarat', 'Maharashtra', 'Kerala'],
    answer: 'Bihar'
  },
  {
    exam: 'RMS / Sainik recurring concept',
    status: 'Archive-derived practice',
    q: 'Warli painting is primarily associated with which state?',
    options: ['Maharashtra', 'Assam', 'Odisha', 'Punjab'],
    answer: 'Maharashtra'
  },
  {
    exam: 'RMS / Sainik recurring concept',
    status: 'Archive-derived practice',
    q: 'Garba is a famous folk dance of which state?',
    options: ['Rajasthan', 'Gujarat', 'Kerala', 'Assam'],
    answer: 'Gujarat'
  },
  {
    exam: 'RMS / Sainik recurring concept',
    status: 'Archive-derived practice',
    q: 'Ghoomar is most strongly associated with which state?',
    options: ['Rajasthan', 'Bihar', 'Tamil Nadu', 'West Bengal'],
    answer: 'Rajasthan'
  },
  {
    exam: 'RMS / Sainik recurring concept',
    status: 'Archive-derived practice',
    q: 'Sattriya is a classical dance tradition of which state?',
    options: ['Assam', 'Gujarat', 'Maharashtra', 'Kerala'],
    answer: 'Assam'
  },
  {
    exam: 'RMS / Sainik recurring concept',
    status: 'Archive-derived practice',
    q: 'Odissi is the classical dance tradition associated with which state?',
    options: ['Odisha', 'Punjab', 'Goa', 'Haryana'],
    answer: 'Odisha'
  },
  {
    exam: 'RMS / Sainik recurring concept',
    status: 'Archive-derived practice',
    q: 'Which instrument is a pair of hand drums commonly used in Hindustani music?',
    options: ['Tabla', 'Ektara', 'Veena', 'Mridangam'],
    answer: 'Tabla'
  },
  {
    exam: 'RMS / Sainik recurring concept',
    status: 'Archive-derived practice',
    q: 'Mridangam is especially important in which classical music tradition?',
    options: ['Carnatic', 'Hindustani', 'Baul', 'Qawwali'],
    answer: 'Carnatic'
  },
  {
    exam: 'RMS / Sainik recurring concept',
    status: 'Archive-derived practice',
    q: 'Baul music is strongly associated with which region?',
    options: ['Bengal', 'Rajasthan', 'Punjab', 'Kashmir'],
    answer: 'Bengal'
  },
  {
    exam: 'RMS / Sainik recurring concept',
    status: 'Archive-derived practice',
    q: 'Which folk painting tradition of Rajasthan uses long painted scrolls to narrate stories?',
    options: ['Phad', 'Warli', 'Madhubani', 'Kalamkari'],
    answer: 'Phad'
  },
  {
    exam: 'RMS / Sainik recurring concept',
    status: 'Archive-derived practice',
    q: 'Pattachitra is a traditional painting form strongly associated with which state?',
    options: ['Odisha', 'Maharashtra', 'Himachal Pradesh', 'Punjab'],
    answer: 'Odisha'
  }
];

export default function PastExamCulture() {
  const [index, setIndex] = useState(0);
  const [selected, setSelected] = useState<string | null>(null);
  const [score, setScore] = useState(0);
  const [done, setDone] = useState(false);
  const q = bank[index];

  function choose(option: string) {
    if (selected) return;
    setSelected(option);
    if (option === q.answer) setScore(s => s + 1);
  }

  function next() {
    if (index === bank.length - 1) {
      setDone(true);
      return;
    }
    setIndex(i => i + 1);
    setSelected(null);
  }

  function restart() {
    setIndex(0);
    setSelected(null);
    setScore(0);
    setDone(false);
  }

  return (
    <section style={{marginTop:54,padding:'clamp(24px,5vw,46px)',borderRadius:30,background:'#17223b',color:'#fff'}}>
      <span style={{fontSize:'.78rem',fontWeight:850,letterSpacing:'.13em',textTransform:'uppercase',color:'#f4c67c'}}>RMS + Sainik School · Past Exam Focus</span>
      <h2 style={{fontSize:'clamp(2rem,5vw,3.5rem)',margin:'10px 0 12px'}}>15-year culture question drill</h2>
      <p style={{color:'#d9dfeb',maxWidth:850}}>Questions explicitly tied to a past paper are marked <b>Verified PYQ</b>. Other questions are labelled <b>Archive-derived practice</b>: they cover the same culture knowledge tested across the available RMS/AISSEE archives, but are not falsely assigned to a specific year.</p>

      {!done ? <>
        <div style={{display:'flex',gap:8,flexWrap:'wrap',margin:'22px 0 10px'}}>
          <span style={{padding:'7px 10px',borderRadius:999,background:q.status === 'Verified PYQ' ? '#1d6b5b' : '#34415c',fontSize:'.78rem',fontWeight:850}}>{q.status}</span>
          <span style={{padding:'7px 10px',borderRadius:999,background:'#34415c',fontSize:'.78rem',fontWeight:850}}>{q.exam}{q.year ? ` · ${q.year}` : ''}</span>
          <span style={{padding:'7px 10px',borderRadius:999,background:'#34415c',fontSize:'.78rem',fontWeight:850}}>Q {index + 1}/{bank.length}</span>
        </div>
        <h3 style={{fontSize:'clamp(1.5rem,4vw,2.3rem)',marginTop:18}}>{q.q}</h3>
        <div style={{display:'grid',gap:10,margin:'20px 0'}}>
          {q.options.map(option => {
            const correct = selected && option === q.answer;
            const wrong = selected === option && option !== q.answer;
            return <button key={option} onClick={()=>choose(option)} style={{textAlign:'left',background:correct?'#dff4e8':wrong?'#fde5e0':'#fff',color:'#17223b',border:correct?'2px solid #1d6b5b':wrong?'2px solid #c6532f':'1px solid #d5dbe6'}}>{option}</button>;
          })}
        </div>
        {selected && <div>
          <p style={{color:'#fff'}}><b>{selected === q.answer ? 'Correct.' : `Correct answer: ${q.answer}`}</b> {q.note ?? ''}</p>
          <button onClick={next} style={{background:'#e6753f'}}>{index === bank.length - 1 ? 'See result' : 'Next PYQ drill'}</button>
        </div>}
      </> : <div style={{padding:'24px 0'}}>
        <h3 style={{fontSize:'2rem'}}>Score: {score}/{bank.length}</h3>
        <p style={{color:'#d9dfeb'}}>For today, revise every form-state pair you missed. A score below 12/15 means repeat the cultural map once before another attempt.</p>
        <button onClick={restart} style={{background:'#e6753f'}}>Try again</button>
      </div>}

      <div style={{marginTop:34,paddingTop:24,borderTop:'1px solid #44516b'}}>
        <strong>Paper archive coverage used for validation</strong>
        <p style={{color:'#d9dfeb'}}>AISSEE/Sainik School: archive material is available from 2014 onward, including 2015, 2016, 2018, 2020, 2021 and subsequent years. RMS: recent Class VI papers are available for 2022, 2023 and 2024. We keep year labels only where the individual culture question has been checked against a source paper.</p>
        <div style={{display:'flex',gap:10,flexWrap:'wrap'}}>
          <a href="https://docs.aglasem.com/org/sainik-school/aissee/question-paper" target="_blank" rel="noreferrer" style={{color:'#f4c67c',fontWeight:850}}>AISSEE paper archive ↗</a>
          <a href="https://schools.aglasem.com/rms-cet-2024-question-paper/" target="_blank" rel="noreferrer" style={{color:'#f4c67c',fontWeight:850}}>RMS 2024 paper ↗</a>
          <a href="https://schools.aglasem.com/rms-cet-2023-question-paper/" target="_blank" rel="noreferrer" style={{color:'#f4c67c',fontWeight:850}}>RMS 2023 paper ↗</a>
        </div>
      </div>
    </section>
  );
}
