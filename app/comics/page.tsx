'use client';

import { useMemo, useState } from 'react';

type Category = 'All' | 'India & Demography' | 'Geography & Environment' | 'Government & Civics' | 'History & Culture' | 'Science & Health' | 'Life Skills' | 'Accessibility';

type ComicResource = {
  id: string;
  title: string;
  category: Exclude<Category, 'All'>;
  level: string;
  source: string;
  description: string;
  href: string;
  format: 'collection' | 'reader';
  pdf?: string;
  priority?: boolean;
};

const categories: Category[] = ['All', 'India & Demography', 'Geography & Environment', 'Government & Civics', 'History & Culture', 'Science & Health', 'Life Skills', 'Accessibility'];

const resources: ComicResource[] = [
  {
    id: 'curriculum-social-science',
    title: 'CBSE–NCERT Curriculum Comics: Social Science',
    category: 'India & Demography',
    level: 'Classes 3–12',
    source: 'NCERT / CBSE / DIKSHA',
    description: 'The main official curriculum-comics collection. Use the Social Science, Geography, Civics, History and Environmental Studies filters on DIKSHA to reach chapter-aligned comics about India, people, places, resources and society.',
    href: 'https://diksha.gov.in/',
    format: 'collection',
    priority: true
  },
  {
    id: 'geography-environment',
    title: 'Geography, Environment and Our Earth Comics',
    category: 'Geography & Environment',
    level: 'Primary to Secondary',
    source: 'NCERT / CBSE / DIKSHA',
    description: 'Curriculum-linked comics covering landforms, climate, water, natural resources, agriculture, communities, forests and environmental responsibility.',
    href: 'https://diksha.gov.in/',
    format: 'collection',
    priority: true
  },
  {
    id: 'government-civics',
    title: 'Government, Democracy and Citizenship Comics',
    category: 'Government & Civics',
    level: 'Middle and Secondary School',
    source: 'NCERT / CBSE / DIKSHA',
    description: 'Chapter-linked comic learning on local government, democracy, equality, public institutions, rights, responsibilities and citizenship.',
    href: 'https://diksha.gov.in/',
    format: 'collection',
    priority: true
  },
  {
    id: 'history-culture',
    title: 'Indian History, Heritage and Culture Comics',
    category: 'History & Culture',
    level: 'Classes 3–12',
    source: 'NCERT / CBSE / DIKSHA',
    description: 'Comics connected to NCERT history and cultural chapters, including communities, rulers, monuments, traditions, art and social change.',
    href: 'https://diksha.gov.in/',
    format: 'collection',
    priority: true
  },
  {
    id: 'mann-ki-baat',
    title: 'Mann Ki Baat — Stories of Change',
    category: 'Government & Civics',
    level: 'General Reading',
    source: 'Government of India',
    description: 'Illustrated stories of citizens, communities, innovation, public service, environment and local action from across India.',
    href: 'https://amritkaal.nic.in/mann-ki-baat',
    format: 'collection',
    priority: true
  },
  {
    id: 'rashtriya-epustakalaya',
    title: 'Rashtriya e-Pustakalaya Comics and Children’s Books',
    category: 'India & Demography',
    level: 'Children and Young Readers',
    source: 'Ministry of Education / National Book Trust',
    description: 'A multilingual national digital library with comics, biographies, history, culture, geography and general-knowledge reading.',
    href: 'https://ndl.education.gov.in/home',
    format: 'collection',
    priority: true
  },
  {
    id: 'science-health',
    title: 'Science, Health and Everyday Life Comics',
    category: 'Science & Health',
    level: 'Classes 3–12',
    source: 'NCERT / CBSE / DIKSHA',
    description: 'Curriculum comics that break down science chapters into short stories and worksheets, including health, food, materials, living systems and the environment.',
    href: 'https://diksha.gov.in/',
    format: 'collection'
  },
  {
    id: 'life-skills',
    title: 'Let’s Move Forward and Life-Skills Comics',
    category: 'Life Skills',
    level: 'Adolescents',
    source: 'NCERT / UNESCO / Ministry of Education',
    description: 'Official comics on responsible choices, well-being, health, self-esteem, relationships and life skills, available in multiple Indian languages.',
    href: 'https://www.unicef.org/india/reports/self-esteem-and-life-skills-comic-books',
    format: 'collection'
  },
  {
    id: 'priya-en',
    title: 'Priya — The Accessibility Warrior',
    category: 'Accessibility',
    level: 'General Reading',
    source: 'NCERT / Ministry of Education',
    description: 'An official NCERT comic about accessibility, inclusion and how accessible spaces help everyone.',
    href: 'https://ncert.nic.in/accessibility.php/textbook.php',
    pdf: 'https://ncert.nic.in/pdf/publication/otherpublications/pawe1.pdf',
    format: 'reader'
  },
  {
    id: 'priya-hi',
    title: 'प्रिया — सुगम्यता योद्धा',
    category: 'Accessibility',
    level: 'General Reading',
    source: 'NCERT / Ministry of Education',
    description: 'सुगम्यता, समावेशन और सभी के लिए सुविधाजनक वातावरण पर आधिकारिक एनसीईआरटी कॉमिक।',
    href: 'https://ncert.nic.in/accessibility.php/textbook.php',
    pdf: 'https://ncert.nic.in/pdf/publication/otherpublications/pawh1.pdf',
    format: 'reader'
  }
];

export default function ComicsReader() {
  const [category, setCategory] = useState<Category>('All');
  const [selectedId, setSelectedId] = useState('priya-en');
  const selected = resources.find((item) => item.id === selectedId && item.format === 'reader');
  const filtered = useMemo(() => {
    const list = category === 'All' ? resources : resources.filter((item) => item.category === category);
    return [...list].sort((a, b) => Number(Boolean(b.priority)) - Number(Boolean(a.priority)));
  }, [category]);

  return (
    <main style={{ maxWidth: 1180, margin: '0 auto', padding: '32px 20px 80px' }}>
      <a href="../" style={{ color: '#17223b', fontWeight: 800, textDecoration: 'none' }}>← Back to Malay’s Story Trail</a>

      <section style={{ padding: '48px 0 20px' }}>
        <span className="eyebrow">Official comics library</span>
        <h1 style={{ fontSize: 'clamp(2.8rem, 7vw, 5.8rem)', maxWidth: 960, marginBottom: 16 }}>India, people, places and government—first.</h1>
        <p style={{ maxWidth: 820 }}>The complete official collection is preserved through authoritative source links. General Knowledge, demography, geography and civics are prioritised, while science, life skills and accessibility remain available as separate categories.</p>
      </section>

      <section style={{ padding: 22, borderRadius: 24, background: '#1d6b5b', color: '#fff', marginBottom: 28 }}>
        <strong style={{ fontSize: '1.15rem' }}>100+ CBSE–NCERT curriculum comics</strong>
        <p style={{ color: '#dceee9', marginBottom: 8 }}>The Ministry of Education’s collection spans NCERT chapters from Classes 3–12. DIKSHA is the master library; this app provides a child-friendly subject map and direct readers where stable official PDF links are available.</p>
        <a href="https://diksha.gov.in/" target="_blank" rel="noreferrer" style={{ color: '#fff2ce', fontWeight: 800 }}>Open the complete DIKSHA collection ↗</a>
      </section>

      <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', marginBottom: 26 }}>
        {categories.map((item) => (
          <button key={item} onClick={() => setCategory(item)} style={{ background: category === item ? '#17223b' : '#fff', color: category === item ? '#fff' : '#17223b', border: '1px solid #d7d0c5', padding: '10px 14px' }}>{item}</button>
        ))}
      </div>

      <section className="catalog-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: 16 }}>
        {filtered.map((item) => (
          <article key={item.id} style={{ minHeight: 250, padding: 24, borderRadius: 24, background: '#fff', border: item.priority ? '2px solid #e6753f' : '1px solid #ded9cf' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', gap: 12, alignItems: 'start' }}>
              <span className="source-badge">{item.category}</span>
              {item.priority && <span style={{ fontSize: '.75rem', fontWeight: 900, color: '#c6532f' }}>GK PRIORITY</span>}
            </div>
            <h2>{item.title}</h2>
            <p>{item.description}</p>
            <p style={{ fontSize: '.86rem' }}><strong>{item.source}</strong> · {item.level}</p>
            {item.format === 'reader' ? (
              <button onClick={() => setSelectedId(item.id)}>Read inside app</button>
            ) : (
              <a href={item.href} target="_blank" rel="noreferrer" style={{ color: '#c6532f', fontWeight: 800 }}>Open official collection ↗</a>
            )}
          </article>
        ))}
      </section>

      {selected && (
        <section style={{ marginTop: 42, background: '#fff', border: '1px solid #ded9cf', borderRadius: 24, overflow: 'hidden' }}>
          <div style={{ padding: 20, borderBottom: '1px solid #ded9cf' }}>
            <span className="eyebrow">In-app reader · {selected.category}</span>
            <h2>{selected.title}</h2>
            <p>{selected.description}</p>
            <a href={selected.pdf} target="_blank" rel="noreferrer" style={{ color: '#c6532f', fontWeight: 800 }}>Open full-screen on NCERT ↗</a>
          </div>
          <iframe key={selected.pdf} src={`${selected.pdf}#toolbar=1&navpanes=0`} title={selected.title} style={{ width: '100%', height: '75vh', minHeight: 620, border: 0, display: 'block' }} />
        </section>
      )}

      <section style={{ marginTop: 28, padding: 22, borderRadius: 22, background: '#fff2ce' }}>
        <strong>Reading sequence for Malay</strong>
        <p style={{ marginBottom: 0 }}>Start with India & Demography → Geography & Environment → Government & Civics → History & Culture. After each comic, capture three facts, two new words and one question.</p>
      </section>

      <style jsx>{`
        @media (max-width: 800px) {
          .catalog-grid { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </main>
  );
}
