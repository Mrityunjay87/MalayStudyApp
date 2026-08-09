'use client';

import { useMemo, useState } from 'react';
import PastExamCulture from '../../components/PastExamCulture';

type Category = 'All' | 'Folk Art' | 'Dance' | 'Music';

type CultureItem = {
  name: string;
  category: Exclude<Category, 'All'>;
  region: string;
  emoji: string;
  fact: string;
  clue: string;
};

const items: CultureItem[] = [
  { name: 'Madhubani', category: 'Folk Art', region: 'Bihar', emoji: '🎨', fact: 'A traditional painting style associated with the Mithila region, known for bold outlines, patterns and nature or mythological themes.', clue: 'Mithila · Bihar' },
  { name: 'Warli', category: 'Folk Art', region: 'Maharashtra', emoji: '🖌️', fact: 'A tribal painting tradition using simple geometric human and animal forms, often showing village life, farming and celebrations.', clue: 'Triangles and circles · Maharashtra' },
  { name: 'Pattachitra', category: 'Folk Art', region: 'Odisha', emoji: '🧵', fact: 'A traditional cloth-based painting tradition of Odisha, famous for detailed narrative scenes and decorative borders.', clue: 'Painted cloth · Odisha' },
  { name: 'Gond Painting', category: 'Folk Art', region: 'Central India', emoji: '🌿', fact: 'A visual tradition associated with Gond communities, often transforming animals, trees and legends into patterned forms.', clue: 'Dots, lines, nature · Central India' },
  { name: 'Phad Painting', category: 'Folk Art', region: 'Rajasthan', emoji: '📜', fact: 'A long painted scroll tradition from Rajasthan used to narrate stories of local deities and heroes.', clue: 'Story scroll · Rajasthan' },
  { name: 'Kalamkari', category: 'Folk Art', region: 'Andhra Pradesh / Telangana', emoji: '✍️', fact: 'A textile art tradition whose name refers to pen work; designs are drawn or block-printed on fabric.', clue: 'Pen on cloth · Andhra/Telangana' },
  { name: 'Bharatanatyam', category: 'Dance', region: 'Tamil Nadu', emoji: '💃', fact: 'A major Indian classical dance tradition from Tamil Nadu combining pure dance, expression and dramatic storytelling.', clue: 'Classical · Tamil Nadu' },
  { name: 'Kathak', category: 'Dance', region: 'North India', emoji: '🕺', fact: 'A classical dance tradition strongly associated with North India, known for rhythmic footwork, spins and storytelling.', clue: 'Footwork and spins · North India' },
  { name: 'Kathakali', category: 'Dance', region: 'Kerala', emoji: '🎭', fact: 'A classical dance-drama tradition of Kerala noted for elaborate make-up, costumes, gestures and epic stories.', clue: 'Painted faces · Kerala' },
  { name: 'Odissi', category: 'Dance', region: 'Odisha', emoji: '🪷', fact: 'A classical dance tradition of Odisha recognized for sculptural poses, expressive movement and lyrical grace.', clue: 'Sculptural poses · Odisha' },
  { name: 'Kuchipudi', category: 'Dance', region: 'Andhra Pradesh', emoji: '✨', fact: 'A classical dance tradition associated with Andhra Pradesh that combines dance, acting and narrative.', clue: 'Dance-drama · Andhra Pradesh' },
  { name: 'Sattriya', category: 'Dance', region: 'Assam', emoji: '🌸', fact: 'A classical dance tradition of Assam that developed in Vaishnavite monasteries called sattras.', clue: 'Sattras · Assam' },
  { name: 'Garba', category: 'Dance', region: 'Gujarat', emoji: '🪔', fact: 'A famous folk dance of Gujarat performed in circular formations, especially during Navratri.', clue: 'Circle dance · Gujarat' },
  { name: 'Ghoomar', category: 'Dance', region: 'Rajasthan', emoji: '🌀', fact: 'A folk dance of Rajasthan known for graceful circular movements and swirling traditional dress.', clue: 'Swirling skirts · Rajasthan' },
  { name: 'Nati', category: 'Dance', region: 'Himachal Pradesh', emoji: '🏔️', fact: 'A well-known folk dance of Himachal Pradesh characterized by gentle rhythmic group movement.', clue: 'Hills · Himachal Pradesh' },
  { name: 'Chhau', category: 'Dance', region: 'Odisha / Jharkhand / West Bengal', emoji: '🥁', fact: 'A vigorous dance tradition with martial movement; some styles use distinctive masks.', clue: 'Martial movement · Eastern India' },
  { name: 'Hindustani Music', category: 'Music', region: 'North India', emoji: '🎶', fact: 'One of India’s two broad classical music traditions, historically associated mainly with northern India.', clue: 'North Indian classical' },
  { name: 'Carnatic Music', category: 'Music', region: 'South India', emoji: '🎼', fact: 'One of India’s two broad classical music traditions, associated mainly with southern India.', clue: 'South Indian classical' },
  { name: 'Baul', category: 'Music', region: 'Bengal', emoji: '🎵', fact: 'Baul performers are poet-musicians of Bengal whose songs combine music, movement and spiritual expression.', clue: 'Ektara · Bengal' },
  { name: 'Lavani', category: 'Music', region: 'Maharashtra', emoji: '🥁', fact: 'A powerful Marathi performance tradition combining song, rhythm and dance, often accompanied by the dholki.', clue: 'Dholki · Maharashtra' },
  { name: 'Bihu Songs', category: 'Music', region: 'Assam', emoji: '🌾', fact: 'Music associated with Bihu celebrations reflects seasonal and agricultural life in Assam.', clue: 'Festival and harvest · Assam' },
  { name: 'Ektara', category: 'Music', region: 'Folk traditions', emoji: '🪕', fact: 'A simple one-string instrument strongly associated with wandering folk singers including Baul performers.', clue: 'One string' },
  { name: 'Tabla', category: 'Music', region: 'North Indian music', emoji: '🪘', fact: 'A pair of hand drums widely used in Hindustani classical and many other Indian music traditions.', clue: 'Pair of drums' },
  { name: 'Mridangam', category: 'Music', region: 'South Indian music', emoji: '🥁', fact: 'A double-headed drum central to Carnatic classical music performances.', clue: 'Carnatic percussion' }
];

const questions = [
  { q: 'Madhubani painting is strongly associated with which state?', a: 'Bihar', options: ['Bihar', 'Kerala', 'Punjab', 'Goa'] },
  { q: 'Garba is a famous folk dance of which state?', a: 'Gujarat', options: ['Assam', 'Gujarat', 'Odisha', 'Tamil Nadu'] },
  { q: 'Sattriya is associated with which state?', a: 'Assam', options: ['Rajasthan', 'Assam', 'Kerala', 'Bihar'] },
  { q: 'Which dance is known for elaborate make-up and dance-drama in Kerala?', a: 'Kathakali', options: ['Kathakali', 'Garba', 'Nati', 'Ghoomar'] },
  { q: 'Which instrument has one string and is associated with Baul singers?', a: 'Ektara', options: ['Tabla', 'Ektara', 'Mridangam', 'Shehnai'] },
  { q: 'Carnatic classical music is mainly associated with which broad region?', a: 'South India', options: ['North India', 'South India', 'Western Himalaya', 'North-East only'] },
  { q: 'Warli art is most strongly associated with which state?', a: 'Maharashtra', options: ['Maharashtra', 'Bihar', 'Odisha', 'Assam'] },
  { q: 'Ghoomar is associated with which state?', a: 'Rajasthan', options: ['Gujarat', 'Rajasthan', 'Kerala', 'Manipur'] }
];

export default function CulturePage() {
  const [filter, setFilter] = useState<Category>('All');
  const [quizIndex, setQuizIndex] = useState(0);
  const [score, setScore] = useState(0);
  const [answered, setAnswered] = useState(false);
  const [selected, setSelected] = useState<string | null>(null);

  const visible = useMemo(() => filter === 'All' ? items : items.filter(x => x.category === filter), [filter]);
  const current = questions[quizIndex];

  function answer(option: string) {
    if (answered) return;
    setSelected(option);
    setAnswered(true);
    if (option === current.a) setScore(s => s + 1);
  }

  function next() {
    if (quizIndex < questions.length - 1) {
      setQuizIndex(i => i + 1);
      setSelected(null);
      setAnswered(false);
    } else {
      setQuizIndex(0);
      setScore(0);
      setSelected(null);
      setAnswered(false);
    }
  }

  return (
    <main style={{maxWidth:1180,margin:'0 auto',padding:'30px 22px 80px'}}>
      <a href="../" style={{fontWeight:850,color:'#17223b',textDecoration:'none'}}>← Back to Malay’s Story Trail</a>
      <section style={{padding:'55px 0 28px'}}>
        <span className="eyebrow">Indian Culture · GK Priority</span>
        <h1 style={{fontSize:'clamp(3rem,7vw,6rem)',maxWidth:950}}>Folk art, dance & music of India.</h1>
        <p style={{maxWidth:820,fontSize:'1.12rem'}}>A quick-study cultural map for today’s test: learn the art form, state or region, one memory clue, and then test recall.</p>
      </section>
      <section style={{padding:'22px',borderRadius:26,background:'#1d6b5b',color:'white',marginBottom:28}}>
        <strong style={{fontSize:'1.25rem'}}>Fast test strategy</strong>
        <p style={{color:'#e3f1ed',marginBottom:0}}>First remember the pairs: <b>form ↔ state</b>. Then remember one visual or sound clue. Example: Garba ↔ Gujarat ↔ circle dance.</p>
      </section>
      <div style={{display:'flex',gap:8,flexWrap:'wrap',margin:'22px 0'}}>
        {(['All','Folk Art','Dance','Music'] as Category[]).map(c => <button key={c} onClick={()=>setFilter(c)} style={{background:filter===c?'#17223b':'#fff',color:filter===c?'#fff':'#17223b',border:'1px solid #d8d1c6'}}>{c}</button>)}
      </div>
      <section style={{display:'grid',gridTemplateColumns:'repeat(auto-fit,minmax(240px,1fr))',gap:16}}>
        {visible.map(item => (
          <article key={item.name} style={{padding:22,borderRadius:22,background:'#fff',border:'1px solid #ded9cf',minHeight:245}}>
            <div style={{fontSize:'2.2rem'}}>{item.emoji}</div>
            <span style={{display:'inline-block',marginTop:10,fontSize:'.75rem',fontWeight:850,color:'#1d6b5b'}}>{item.category.toUpperCase()}</span>
            <h2 style={{marginBottom:6}}>{item.name}</h2>
            <strong>{item.region}</strong>
            <p>{item.fact}</p>
            <div style={{padding:'10px 12px',borderRadius:12,background:'#fff2ce',fontWeight:750}}>Memory clue: {item.clue}</div>
          </article>
        ))}
      </section>
      <section style={{marginTop:54,padding:'clamp(24px,5vw,46px)',borderRadius:30,background:'#fff',border:'1px solid #ded9cf'}}>
        <span className="eyebrow">8-question quick test</span>
        <h2 style={{fontSize:'clamp(2rem,5vw,3.4rem)'}}>Question {quizIndex + 1}: {current.q}</h2>
        <div style={{display:'grid',gap:10,margin:'24px 0'}}>
          {current.options.map(option => {
            const isCorrect = answered && option === current.a;
            const isWrong = answered && option === selected && option !== current.a;
            return <button key={option} onClick={()=>answer(option)} style={{textAlign:'left',background:isCorrect?'#e5f5ed':isWrong?'#fde8e4':'#f8f5ee',color:'#17223b',border:isCorrect?'2px solid #1d6b5b':isWrong?'2px solid #c6532f':'1px solid #d9d2c7'}}>{option}</button>
          })}
        </div>
        {answered && <div>
          <p><strong>{selected === current.a ? 'Correct.' : `Correct answer: ${current.a}`}</strong> Score so far: {score}/{quizIndex + 1}</p>
          <button onClick={next}>{quizIndex === questions.length - 1 ? 'Restart test' : 'Next question'}</button>
        </div>}
      </section>
      <PastExamCulture />
      <section style={{marginTop:44}}>
        <span className="eyebrow">Official learning sources</span>
        <h2>Go deeper after the test</h2>
        <div style={{display:'grid',gridTemplateColumns:'repeat(auto-fit,minmax(260px,1fr))',gap:14}}>
          <a href="https://ccrtindia.gov.in/performing-arts/" target="_blank" rel="noreferrer" style={{padding:20,borderRadius:18,background:'#fff',border:'1px solid #ded9cf',color:'#17223b',textDecoration:'none'}}><strong>CCRT Performing Arts ↗</strong><p>Official overview of Indian folk and classical dance, music and theatre.</p></a>
          <a href="https://ccrtindia.gov.in/publication-and-audio-visual-productions/audio-visual-catalogue/" target="_blank" rel="noreferrer" style={{padding:20,borderRadius:18,background:'#fff',border:'1px solid #ded9cf',color:'#17223b',textDecoration:'none'}}><strong>CCRT Audio-Visual Catalogue ↗</strong><p>Videos and descriptions of Nati, Sikkim folk dances, Baul, Odissi and more.</p></a>
          <a href="https://ccrtindia.gov.in/publication-and-audio-visual-productions/cultural-packages/" target="_blank" rel="noreferrer" style={{padding:20,borderRadius:18,background:'#fff',border:'1px solid #ded9cf',color:'#17223b',textDecoration:'none'}}><strong>CCRT Cultural Packages ↗</strong><p>Dance, musical instruments, puppetry, textile designs and cultural history.</p></a>
        </div>
      </section>
    </main>
  );
}
