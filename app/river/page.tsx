'use client';

import Link from 'next/link';
import { useMemo, useState } from 'react';

type Confidence = 'knew' | 'worked' | 'guessed';

type RiverCard = {
  name: string;
  source: string;
  mouth: string;
  direction: string;
  states: string;
  memory: string;
  tributaries: string;
};

const rivers: RiverCard[] = [
  { name: 'Ganga', source: 'Gangotri Glacier system; Bhagirathi meets Alaknanda at Devprayag', mouth: 'Bay of Bengal through the Ganga–Brahmaputra delta', direction: 'Mainly east-flowing', states: 'Uttarakhand, Uttar Pradesh, Bihar, Jharkhand, West Bengal', memory: 'India’s best-known river system; Yamuna is its major tributary.', tributaries: 'Yamuna, Ghaghara, Gandak, Kosi, Son' },
  { name: 'Yamuna', source: 'Yamunotri Glacier, Uttarakhand', mouth: 'Joins Ganga at Prayagraj', direction: 'South-east/east', states: 'Uttarakhand, Haryana, Delhi, Uttar Pradesh', memory: 'Delhi and Agra lie on/near the Yamuna.', tributaries: 'Chambal, Betwa, Ken, Sind' },
  { name: 'Brahmaputra', source: 'Tibetan Plateau; known as Yarlung Tsangpo in Tibet', mouth: 'Bay of Bengal after joining the Ganga system in Bangladesh', direction: 'East in Tibet, then west/south-west across Assam', states: 'Arunachal Pradesh, Assam', memory: 'Called Siang/Dihang on entering India; famous for a very wide braided channel in Assam.', tributaries: 'Dibang, Lohit, Subansiri, Manas' },
  { name: 'Godavari', source: 'Trimbakeshwar near Nashik, Maharashtra', mouth: 'Bay of Bengal', direction: 'East-flowing', states: 'Maharashtra, Telangana, Andhra Pradesh; basin extends into nearby states', memory: 'Often called Dakshin Ganga; longest river flowing entirely within India.', tributaries: 'Pranhita, Indravati, Manjira, Sabari' },
  { name: 'Krishna', source: 'Near Mahabaleshwar, Maharashtra', mouth: 'Bay of Bengal', direction: 'East-flowing', states: 'Maharashtra, Karnataka, Telangana, Andhra Pradesh', memory: 'A major Peninsular river south of the Godavari.', tributaries: 'Bhima, Tungabhadra, Koyna, Ghataprabha' },
  { name: 'Kaveri (Cauvery)', source: 'Talakaveri, Brahmagiri Hills, Karnataka', mouth: 'Bay of Bengal', direction: 'East-flowing', states: 'Karnataka, Tamil Nadu; basin also touches Kerala and Puducherry', memory: 'Forms the Shivanasamudra Falls and a fertile delta in Tamil Nadu.', tributaries: 'Kabini, Hemavati, Bhavani, Amaravati' },
  { name: 'Narmada', source: 'Amarkantak Plateau, Madhya Pradesh', mouth: 'Arabian Sea near the Gulf of Khambhat', direction: 'West-flowing', states: 'Madhya Pradesh, Maharashtra, Gujarat', memory: 'Flows through a rift valley between the Vindhya and Satpura ranges.', tributaries: 'Tawa, Hiran, Orsang' },
  { name: 'Tapi (Tapti)', source: 'Satpura Hills near Multai, Madhya Pradesh', mouth: 'Arabian Sea near Surat', direction: 'West-flowing', states: 'Madhya Pradesh, Maharashtra, Gujarat', memory: 'One of the major west-flowing Peninsular rivers.', tributaries: 'Purna, Girna, Panjhra' },
  { name: 'Mahanadi', source: 'Sihawa Hills, Chhattisgarh', mouth: 'Bay of Bengal', direction: 'East-flowing', states: 'Chhattisgarh, Odisha', memory: 'Hirakud Dam is built across the Mahanadi.', tributaries: 'Seonath, Hasdeo, Mand, Ib, Ong, Tel' },
  { name: 'Sabarmati', source: 'Aravalli Hills, Rajasthan', mouth: 'Gulf of Khambhat, Arabian Sea', direction: 'South-west', states: 'Rajasthan, Gujarat', memory: 'Ahmedabad lies on the Sabarmati.', tributaries: 'Wakal, Harnav, Hathmati' }
];

const comparison = [
  ['Himalayan rivers', 'Mostly perennial; fed by snow/glaciers and rain', 'Ganga, Yamuna, Brahmaputra'],
  ['Peninsular rivers', 'Older valleys; flow depends strongly on monsoon rainfall', 'Godavari, Krishna, Kaveri, Narmada'],
  ['East-flowing', 'Usually form deltas before entering the Bay of Bengal', 'Mahanadi, Godavari, Krishna, Kaveri'],
  ['West-flowing', 'Often form estuaries and enter the Arabian Sea', 'Narmada, Tapi']
];

const quickQuestions = [
  { q: 'Which river is known as Dakshin Ganga?', options: ['Krishna', 'Godavari', 'Kaveri', 'Narmada'], a: 'Godavari' },
  { q: 'Which pair flows west into the Arabian Sea?', options: ['Ganga and Yamuna', 'Godavari and Krishna', 'Narmada and Tapi', 'Mahanadi and Kaveri'], a: 'Narmada and Tapi' },
  { q: 'The Yamuna meets the Ganga at which city?', options: ['Varanasi', 'Haridwar', 'Prayagraj', 'Patna'], a: 'Prayagraj' },
  { q: 'Hirakud Dam is built on which river?', options: ['Mahanadi', 'Krishna', 'Narmada', 'Godavari'], a: 'Mahanadi' },
  { q: 'Which river rises near Mahabaleshwar?', options: ['Krishna', 'Godavari', 'Tapi', 'Kaveri'], a: 'Krishna' },
  { q: 'Which river flows through a rift valley between the Vindhya and Satpura ranges?', options: ['Narmada', 'Yamuna', 'Kosi', 'Sabarmati'], a: 'Narmada' },
  { q: 'Talakaveri is the source of which river?', options: ['Kaveri', 'Mahanadi', 'Tapi', 'Brahmaputra'], a: 'Kaveri' },
  { q: 'Which river is called Yarlung Tsangpo in Tibet?', options: ['Ganga', 'Brahmaputra', 'Indus', 'Godavari'], a: 'Brahmaputra' }
];

const examFocus = [
  ['Which river is called the Sorrow of Bihar?', 'Kosi'],
  ['On which river is the Bhakra-Nangal project built?', 'Sutlej'],
  ['Which river flows through Delhi?', 'Yamuna'],
  ['Which is the longest river flowing entirely within India?', 'Godavari'],
  ['Which river is associated with the Hirakud Dam?', 'Mahanadi'],
  ['Which two major Peninsular rivers flow westward?', 'Narmada and Tapi'],
  ['At Devprayag, which two rivers combine to form the Ganga?', 'Bhagirathi and Alaknanda'],
  ['Which river is known as the Dakshin Ganga?', 'Godavari'],
  ['Which river originates at Talakaveri?', 'Kaveri'],
  ['Which river rises near Amarkantak and flows west?', 'Narmada'],
  ['Which river is known as Tsangpo in Tibet?', 'Brahmaputra'],
  ['Which river meets the Ganga at Prayagraj?', 'Yamuna'],
  ['Which river flows past Ahmedabad?', 'Sabarmati'],
  ['Which tributary of the Yamuna is famous for ravines?', 'Chambal'],
  ['The Sundarbans delta is chiefly formed by which great river system?', 'Ganga–Brahmaputra–Meghna system']
];

const damsCities = [
  ['Bhakra-Nangal', 'Sutlej', 'Himachal Pradesh / Punjab region'],
  ['Tehri', 'Bhagirathi', 'Uttarakhand'],
  ['Hirakud', 'Mahanadi', 'Odisha'],
  ['Sardar Sarovar', 'Narmada', 'Gujarat'],
  ['Nagarjuna Sagar', 'Krishna', 'Telangana / Andhra Pradesh'],
  ['Ahmedabad', 'Sabarmati', 'Gujarat'],
  ['Delhi', 'Yamuna', 'Delhi'],
  ['Kolkata', 'Hooghly distributary', 'West Bengal'],
  ['Varanasi', 'Ganga', 'Uttar Pradesh'],
  ['Nashik', 'Godavari', 'Maharashtra']
];

export default function RiverIsland() {
  const [river, setRiver] = useState('Ganga');
  const [index, setIndex] = useState(0);
  const [selected, setSelected] = useState<string | null>(null);
  const [confidence, setConfidence] = useState<Confidence | null>(null);
  const [records, setRecords] = useState<{ correct: boolean; confidence: Confidence }[]>([]);
  const [showAnswers, setShowAnswers] = useState(false);

  const active = rivers.find((r) => r.name === river) ?? rivers[0];
  const current = quickQuestions[index];
  const score = records.filter((r) => r.correct).length;
  const mastery = useMemo(() => {
    if (!records.length) return 0;
    const points = records.reduce((sum, r) => sum + (r.correct ? (r.confidence === 'knew' ? 3 : r.confidence === 'worked' ? 2 : 1) : 0), 0);
    return Math.round((points / (records.length * 3)) * 100);
  }, [records]);

  function saveAnswer() {
    if (!selected || !confidence) return;
    const next = [...records, { correct: selected === current.a, confidence }];
    setRecords(next);
    setSelected(null);
    setConfidence(null);
    if (index < quickQuestions.length - 1) setIndex(index + 1);
  }

  function restart() {
    setIndex(0); setSelected(null); setConfidence(null); setRecords([]);
  }

  return (
    <main style={{ maxWidth: 1180, margin: '0 auto', padding: '32px 20px 80px' }}>
      <Link href="/" style={{ color: '#17223b', fontWeight: 800, textDecoration: 'none' }}>← Back to Malay’s Story Trail</Link>

      <section style={{ padding: '54px 0 30px' }}>
        <span className="eyebrow">River Island · India GK</span>
        <h1 style={{ fontSize: 'clamp(3rem,8vw,6.6rem)', lineHeight: .92, margin: '10px 0 18px' }}>Follow India’s rivers from source to sea.</h1>
        <p style={{ maxWidth: 790, fontSize: '1.1rem' }}>Learn origins, tributaries, states, dams, cities, east/west flow and high-frequency RMS/Sainik School facts. Start with the map-memory idea: <strong>source → direction → states → tributaries → mouth.</strong></p>
      </section>

      <section style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(190px,1fr))', gap: 12, marginBottom: 26 }}>
        {rivers.map((r) => <button key={r.name} onClick={() => setRiver(r.name)} style={{ textAlign: 'left', padding: 16, borderRadius: 18, background: river === r.name ? '#1d6b5b' : '#fff', color: river === r.name ? '#fff' : '#17223b', border: '1px solid #ded9cf' }}><strong>{r.name}</strong><br/><span style={{ fontSize: '.8rem', opacity: .8 }}>{r.direction}</span></button>)}
      </section>

      <section style={{ padding: 28, borderRadius: 28, background: '#eaf5f1', marginBottom: 44 }}>
        <span className="eyebrow">River passport</span>
        <h2 style={{ fontSize: '2.4rem' }}>{active.name}</h2>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(220px,1fr))', gap: 12 }}>
          {[['Source',active.source],['Direction',active.direction],['States / region',active.states],['Major tributaries',active.tributaries],['Mouth',active.mouth],['Memory hook',active.memory]].map(([k,v]) => <div key={k} style={{ background:'#fff',padding:18,borderRadius:18 }}><strong>{k}</strong><p style={{marginBottom:0}}>{v}</p></div>)}
        </div>
      </section>

      <section style={{ marginBottom: 44 }}>
        <span className="eyebrow">Big pattern</span><h2>Four distinctions Malay should know</h2>
        <div style={{ display:'grid',gridTemplateColumns:'repeat(auto-fit,minmax(230px,1fr))',gap:12 }}>
          {comparison.map(([title,desc,examples]) => <article key={title} style={{padding:20,border:'1px solid #ded9cf',borderRadius:20,background:'#fff'}}><h3>{title}</h3><p>{desc}</p><strong>{examples}</strong></article>)}
        </div>
      </section>

      <section style={{ marginBottom:44 }}>
        <span className="eyebrow">Dams & cities</span><h2>Match the river quickly</h2>
        <div style={{overflowX:'auto',background:'#fff',border:'1px solid #ded9cf',borderRadius:22}}><table style={{width:'100%',borderCollapse:'collapse'}}><thead><tr>{['Place / Project','River','Location'].map(h=><th key={h} style={{textAlign:'left',padding:14,borderBottom:'1px solid #ded9cf'}}>{h}</th>)}</tr></thead><tbody>{damsCities.map(row=><tr key={row[0]}>{row.map(cell=><td key={cell} style={{padding:14,borderBottom:'1px solid #eee8df'}}>{cell}</td>)}</tr>)}</tbody></table></div>
      </section>

      <section style={{ padding:28,borderRadius:28,background:'#fff2ce',marginBottom:44 }}>
        <span className="eyebrow">Water cycle connection</span><h2>Why rivers keep moving</h2>
        <p>Evaporation moves water into the atmosphere, condensation forms clouds, precipitation returns water to land, and runoff plus groundwater feed streams and rivers. Himalayan rivers are strongly supported by snow/glacier melt as well as rainfall; many Peninsular rivers depend more heavily on monsoon rainfall.</p>
        <p style={{marginBottom:0}}><strong>Environment link:</strong> forests, wetlands and healthy floodplains help store water and slow runoff. Pollution, sand mining and excessive extraction can damage river ecosystems.</p>
      </section>

      <section style={{ marginBottom:50 }}>
        <span className="eyebrow">Quick test</span><h2>8 questions with confidence tracking</h2>
        {records.length < quickQuestions.length ? <div style={{padding:28,borderRadius:28,background:'#fff',border:'1px solid #ded9cf'}}>
          <p><strong>Question {index+1} of {quickQuestions.length}</strong></p><h2>{current.q}</h2>
          <div style={{display:'grid',gap:10,margin:'20px 0'}}>{current.options.map(o=><button key={o} onClick={()=>setSelected(o)} style={{textAlign:'left',background:selected===o?'#fff3e9':'#f8f5ee',color:'#17223b',border:selected===o?'2px solid #e6753f':'1px solid #ded9cf'}}>{o}</button>)}</div>
          <p><strong>How did you choose?</strong></p><div style={{display:'flex',gap:8,flexWrap:'wrap'}}>{([['knew','I knew it'],['worked','I worked it out'],['guessed','I guessed']] as [Confidence,string][]).map(([v,l])=><button key={v} onClick={()=>setConfidence(v)} style={{background:confidence===v?'#1d6b5b':'#fff',color:confidence===v?'#fff':'#17223b',border:'1px solid #cfc8bc'}}>{l}</button>)}</div>
          <button disabled={!selected||!confidence} onClick={saveAnswer} style={{marginTop:20}}>Save & continue</button>
        </div> : <div style={{padding:28,borderRadius:28,background:'#1d6b5b',color:'#fff'}}><h2>River test complete</h2><p style={{color:'#e4f4ef'}}>Score: {score}/{quickQuestions.length} · confidence-weighted mastery: {mastery}%</p><button onClick={restart}>Try again</button></div>}
      </section>

      <section>
        <span className="eyebrow">RMS + Sainik School exam focus</span><h2>15 high-frequency river questions</h2>
        <p>Use these as an archive-derived exam-focus drill. A question should only be labelled with a specific year when its original paper has been verified.</p>
        <button className="secondary" onClick={()=>setShowAnswers(!showAnswers)}>{showAnswers?'Hide answers':'Show answers'}</button>
        <div style={{display:'grid',gap:10,marginTop:18}}>{examFocus.map(([q,a],i)=><div key={q} style={{padding:18,borderRadius:18,background:'#fff',border:'1px solid #ded9cf'}}><strong>{i+1}. {q}</strong>{showAnswers&&<p style={{marginBottom:0,color:'#1d6b5b'}}>{a}</p>}</div>)}</div>
      </section>
    </main>
  );
}
