'use client';

import { useEffect, useMemo, useState } from 'react';

type View = 'home' | 'story' | 'quiz' | 'library' | 'parent';
type Confidence = 'knew' | 'worked_out' | 'guessed';

type AnswerRecord = {
  questionId: string;
  correct: boolean;
  confidence: Confidence;
};

const worlds = [
  { name: 'India Express', focus: 'States, capitals, symbols and culture', icon: '🚂', status: 'ready' },
  { name: 'River Island', focus: 'Rivers, water cycle and environment', icon: '🏝️', status: 'next' },
  { name: 'Animal Kingdom', focus: 'Wildlife, habitats and adjectives', icon: '🦚', status: 'next' },
  { name: 'Space Station', focus: 'Solar system, Earth and question words', icon: '🪐', status: 'next' },
  { name: 'Time Castle', focus: 'History, sequence and past tense', icon: '🏰', status: 'next' },
  { name: 'Mystery Library', focus: 'Comprehension, vocabulary and authors', icon: '📚', status: 'next' }
];

const storyPanels = [
  {
    title: 'The golden ticket',
    text: 'Malay found a golden train ticket tucked inside an atlas. It invited him aboard the India Express, a train that opened five knowledge gates across the country.',
    fact: null
  },
  {
    title: 'Gate One: The Capital',
    text: 'The train stopped beneath a grand arch. “Name the capital of India,” said the conductor. Malay answered New Delhi, and the first gate opened.',
    fact: 'New Delhi is the capital of India.'
  },
  {
    title: 'Gate Two: The Largest State',
    text: 'A desert wind carried a clue: forts, dunes and colourful turbans. Malay chose Rajasthan—the largest Indian state by area.',
    fact: 'Rajasthan is India’s largest state by area.'
  },
  {
    title: 'Gate Three: The National Pair',
    text: 'A Bengal tiger padded beside the railway line while an Indian peacock spread its bright feathers. Together they guarded the third gate.',
    fact: 'The Bengal tiger is India’s national animal, and the Indian peacock is the national bird.'
  },
  {
    title: 'Gate Four: The Marble Monument',
    text: 'At Agra, moonlight shone on the Taj Mahal. Malay remembered that Emperor Shah Jahan commissioned this famous monument.',
    fact: 'The Taj Mahal is in Agra and was commissioned by Shah Jahan.'
  },
  {
    title: 'Gate Five: The River Within India',
    text: 'The final clue flowed like a river. Malay selected the Godavari, the longest river that flows entirely within India. The India Express whistled with delight.',
    fact: 'The Godavari is the longest river flowing entirely within India.'
  }
];

const questions = [
  { id: 'q1', prompt: 'What is the capital of India?', options: ['Mumbai', 'New Delhi', 'Kolkata', 'Chennai'], answer: 'New Delhi' },
  { id: 'q2', prompt: 'Which is India’s largest state by area?', options: ['Madhya Pradesh', 'Maharashtra', 'Rajasthan', 'Uttar Pradesh'], answer: 'Rajasthan' },
  { id: 'q3', prompt: 'Which animal is India’s national animal?', options: ['Lion', 'Elephant', 'Bengal tiger', 'Leopard'], answer: 'Bengal tiger' },
  { id: 'q4', prompt: 'Where is the Taj Mahal located?', options: ['Jaipur', 'Delhi', 'Agra', 'Lucknow'], answer: 'Agra' },
  { id: 'q5', prompt: 'Which part of the story was imaginary?', options: ['New Delhi is the capital', 'A magical train opened knowledge gates', 'The Taj Mahal is in Agra', 'Rajasthan is largest by area'], answer: 'A magical train opened knowledge gates' }
];

const officialResources = [
  {
    title: 'CBSE–NCERT Curriculum Comics',
    description: '100+ comics aligned with NCERT chapters for Classes 3–12, created by CBSE teachers and students and curated by NCERT.',
    source: 'Ministry of Education / DIKSHA',
    href: 'https://diksha.gov.in/',
    tags: ['Curriculum', 'Comics', 'Classes 3–12']
  },
  {
    title: 'CBSE E-Books and Support Material',
    description: 'Official CBSE publications, activity books, manuals and electronic learning resources.',
    source: 'CBSE Academic',
    href: 'https://cbseacademic.nic.in/publication_ebooks.html',
    tags: ['CBSE', 'E-books', 'Official']
  },
  {
    title: 'Rashtriya e-Pustakalaya',
    description: 'Government of India digital library with comics, history, culture, biographies and children’s reading across many languages.',
    source: 'Ministry of Education / National Book Trust',
    href: 'https://ndl.education.gov.in/home',
    tags: ['Library', 'Comics', 'Multilingual']
  },
  {
    title: 'Mann Ki Baat – Stories of Change',
    description: 'Government-backed comic stories featuring inspiring people, communities and civic action from across India.',
    source: 'Ministry of Culture',
    href: 'https://amritkaal.nic.in/mann-ki-baat',
    tags: ['India', 'Citizenship', 'Stories']
  },
  {
    title: 'Life Skills Comic Books',
    description: 'Free comic resources for adolescents on self-esteem, choices and life skills, available through UNICEF and DIKSHA.',
    source: 'UNICEF / DIKSHA',
    href: 'https://www.unicef.org/india/reports/self-esteem-and-life-skills-comic-books',
    tags: ['Life skills', 'Well-being', 'Comics']
  }
];

const vocabulary = [
  ['capital', 'the city where a government is based'],
  ['largest', 'greater in size than all others'],
  ['national', 'connected with an entire country'],
  ['monument', 'a structure built to remember a person or event'],
  ['commissioned', 'officially ordered to be created']
];

export default function LearningApp() {
  const [view, setView] = useState<View>('home');
  const [panel, setPanel] = useState(0);
  const [questionIndex, setQuestionIndex] = useState(0);
  const [selected, setSelected] = useState<string | null>(null);
  const [confidence, setConfidence] = useState<Confidence | null>(null);
  const [answers, setAnswers] = useState<AnswerRecord[]>([]);
  const [completedStories, setCompletedStories] = useState(0);

  useEffect(() => {
    const saved = localStorage.getItem('malay-study-progress');
    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        setAnswers(parsed.answers ?? []);
        setCompletedStories(parsed.completedStories ?? 0);
      } catch {}
    }
  }, []);

  useEffect(() => {
    localStorage.setItem('malay-study-progress', JSON.stringify({ answers, completedStories }));
  }, [answers, completedStories]);

  const score = answers.filter((item) => item.correct).length;
  const guessed = answers.filter((item) => item.confidence === 'guessed').length;
  const misconceptions = answers.filter((item) => !item.correct && item.confidence === 'knew').length;
  const currentQuestion = questions[questionIndex];

  const mastery = useMemo(() => {
    if (!answers.length) return 0;
    const weighted = answers.reduce((total, item) => {
      if (!item.correct) return total;
      return total + (item.confidence === 'knew' ? 5 : item.confidence === 'worked_out' ? 3 : 1);
    }, 0);
    return Math.min(100, Math.round((weighted / (questions.length * 5)) * 100));
  }, [answers]);

  function beginStory() {
    setPanel(0);
    setView('story');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function beginQuiz() {
    setQuestionIndex(0);
    setSelected(null);
    setConfidence(null);
    setAnswers([]);
    setView('quiz');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function submitAnswer() {
    if (!selected || !confidence) return;
    const nextRecord = { questionId: currentQuestion.id, correct: selected === currentQuestion.answer, confidence };
    const nextAnswers = [...answers.filter((item) => item.questionId !== currentQuestion.id), nextRecord];
    setAnswers(nextAnswers);
    if (questionIndex < questions.length - 1) {
      setQuestionIndex(questionIndex + 1);
      setSelected(null);
      setConfidence(null);
    } else {
      setCompletedStories(1);
      setView('parent');
    }
  }

  return (
    <>
      <header className="topbar">
        <button className="brand" onClick={() => setView('home')}>Malay’s Story Trail</button>
        <nav>
          <button onClick={() => setView('home')}>Explore</button>
          <button onClick={() => setView('library')}>Official Library</button>
          <button onClick={() => setView('parent')}>Parent View</button>
        </nav>
      </header>

      {view === 'home' && (
        <main>
          <section className="hero">
            <div>
              <span className="eyebrow">Malay’s learning adventure</span>
              <h1>Discover a new story every day.</h1>
              <p>Learn General Knowledge and English through original adventures, quick challenges, official learning resources and smart revision.</p>
              <div className="actions">
                <button onClick={beginStory}>Continue Adventure</button>
                <button className="secondary" onClick={() => setView('library')}>Explore Comic Library</button>
              </div>
            </div>
            <div className="story-card">
              <span>Today’s story</span>
              <h2>Malay and the Five Gates of India</h2>
              <p>6 real facts · 5 new words · 10 minutes</p>
              <button onClick={beginStory}>Start Story</button>
            </div>
          </section>

          <section>
            <div className="section-heading">
              <div><span className="eyebrow">Explore</span><h2>Story worlds</h2></div>
              <p>Each world combines GK facts with English comprehension and vocabulary.</p>
            </div>
            <div className="grid">
              {worlds.map((world) => (
                <article key={world.name}>
                  <div className="icon">{world.icon}</div>
                  <h3>{world.name}</h3>
                  <p>{world.focus}</p>
                  <button className="text-button" onClick={world.status === 'ready' ? beginStory : undefined}>
                    {world.status === 'ready' ? 'Open adventure →' : 'Coming next'}
                  </button>
                </article>
              ))}
            </div>
          </section>

          <section className="progress">
            <div><span className="eyebrow">Today’s trail</span><h2>Small steps, real learning</h2></div>
            <div className="metrics">
              <div><strong>{completedStories}</strong><span>Stories completed</span></div>
              <div><strong>{score}</strong><span>Correct answers</span></div>
              <div><strong>{mastery}%</strong><span>Mastery evidence</span></div>
              <div><strong>{guessed}</strong><span>Guessed answers</span></div>
            </div>
          </section>
        </main>
      )}

      {view === 'story' && (
        <main className="lesson-shell">
          <button className="back-link" onClick={() => setView('home')}>← Back to trail</button>
          <div className="lesson-progress"><span style={{ width: `${((panel + 1) / storyPanels.length) * 100}%` }} /></div>
          <section className="lesson-card">
            <span className="eyebrow">Chapter {panel + 1} of {storyPanels.length}</span>
            <div className="panel-art">{['🎫','🏛️','🏜️','🐅','🕌','🌊'][panel]}</div>
            <h1>{storyPanels[panel].title}</h1>
            <p className="story-copy">{storyPanels[panel].text}</p>
            {storyPanels[panel].fact && <div className="fact-box"><strong>Real-world fact</strong><span>{storyPanels[panel].fact}</span></div>}
            <div className="lesson-actions">
              <button className="secondary" disabled={panel === 0} onClick={() => setPanel(panel - 1)}>Previous</button>
              {panel < storyPanels.length - 1
                ? <button onClick={() => setPanel(panel + 1)}>Next chapter</button>
                : <button onClick={beginQuiz}>Start challenge</button>}
            </div>
          </section>
          <section className="vocab-strip">
            <span className="eyebrow">Word treasure</span>
            <div className="vocab-grid">{vocabulary.map(([word, meaning]) => <div key={word}><strong>{word}</strong><span>{meaning}</span></div>)}</div>
          </section>
        </main>
      )}

      {view === 'quiz' && (
        <main className="quiz-shell">
          <span className="eyebrow">Question {questionIndex + 1} of {questions.length}</span>
          <div className="lesson-progress"><span style={{ width: `${((questionIndex + 1) / questions.length) * 100}%` }} /></div>
          <section className="quiz-card">
            <h2>{currentQuestion.prompt}</h2>
            <div className="option-grid">
              {currentQuestion.options.map((option) => (
                <button key={option} className={selected === option ? 'option selected' : 'option'} onClick={() => setSelected(option)}>{option}</button>
              ))}
            </div>
            <div className="confidence-box">
              <strong>How did you choose your answer?</strong>
              <div>
                {([
                  ['knew', 'I knew it'],
                  ['worked_out', 'I worked it out'],
                  ['guessed', 'I guessed']
                ] as [Confidence, string][]).map(([value, label]) => (
                  <button key={value} className={confidence === value ? 'confidence active' : 'confidence'} onClick={() => setConfidence(value)}>{label}</button>
                ))}
              </div>
            </div>
            <button disabled={!selected || !confidence} onClick={submitAnswer}>{questionIndex === questions.length - 1 ? 'Finish challenge' : 'Save and continue'}</button>
          </section>
        </main>
      )}

      {view === 'library' && (
        <main>
          <section className="library-hero">
            <span className="eyebrow">Verified learning library</span>
            <h1>Official comics and free reading.</h1>
            <p>These resources open on their official government or institutional websites. We catalogue them here rather than copying their artwork or full books into this repository.</p>
          </section>
          <div className="resource-grid">
            {officialResources.map((resource) => (
              <article className="resource-card" key={resource.title}>
                <span className="source-badge">{resource.source}</span>
                <h2>{resource.title}</h2>
                <p>{resource.description}</p>
                <div className="tag-row">{resource.tags.map((tag) => <span key={tag}>{tag}</span>)}</div>
                <a href={resource.href} target="_blank" rel="noreferrer">Open official resource ↗</a>
              </article>
            ))}
          </div>
        </main>
      )}

      {view === 'parent' && (
        <main>
          <section className="dashboard-head">
            <div><span className="eyebrow">Parent view</span><h1>Learning quality, not just marks.</h1></div>
            <button className="secondary" onClick={() => setView('home')}>Return to child view</button>
          </section>
          <div className="dashboard-grid">
            <section className="dashboard-card wide">
              <h2>Current progress</h2>
              <div className="big-metrics">
                <div><strong>{completedStories}</strong><span>Stories completed</span></div>
                <div><strong>{score}/{questions.length}</strong><span>Quiz score</span></div>
                <div><strong>{mastery}%</strong><span>Evidence-based mastery</span></div>
              </div>
            </section>
            <section className="dashboard-card">
              <h2>Answer quality</h2>
              <ul>
                <li><strong>{answers.filter(a => a.confidence === 'knew').length}</strong> answered “I knew it”</li>
                <li><strong>{answers.filter(a => a.confidence === 'worked_out').length}</strong> worked out</li>
                <li><strong>{guessed}</strong> guessed</li>
                <li><strong>{misconceptions}</strong> confident misconceptions</li>
              </ul>
            </section>
            <section className="dashboard-card">
              <h2>Recommended next step</h2>
              <p>{answers.length === 0 ? 'Complete the first India Express story and challenge.' : guessed > 1 ? 'Repeat the guessed questions tomorrow using free recall before showing options.' : misconceptions > 0 ? 'Correct confident misconceptions immediately and ask Malay to explain the right fact aloud.' : 'Revisit these facts after three days, then begin River Island.'}</p>
            </section>
            <section className="dashboard-card wide">
              <h2>Revision plan</h2>
              <div className="timeline"><span>Today</span><span>Tomorrow</span><span>3 days</span><span>7 days</span><span>14 days</span><span>30 days</span></div>
            </section>
          </div>
        </main>
      )}
    </>
  );
}
