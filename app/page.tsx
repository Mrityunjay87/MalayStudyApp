const worlds = [
  { name: 'India Express', focus: 'States, capitals, symbols and culture', icon: '🚂' },
  { name: 'River Island', focus: 'Rivers, water cycle and environment', icon: '🏝️' },
  { name: 'Animal Kingdom', focus: 'Wildlife, habitats and adjectives', icon: '🦚' },
  { name: 'Space Station', focus: 'Solar system, Earth and question words', icon: '🪐' },
  { name: 'Time Castle', focus: 'History, sequence and past tense', icon: '🏰' },
  { name: 'Mystery Library', focus: 'Comprehension, vocabulary and authors', icon: '📚' }
];

export default function Home() {
  return (
    <main>
      <section className="hero">
        <div>
          <span className="eyebrow">Malay's learning adventure</span>
          <h1>Discover a new story every day.</h1>
          <p>Learn General Knowledge and English through original adventures, quick challenges and smart revision.</p>
          <div className="actions">
            <button>Continue Adventure</button>
            <button className="secondary">Parent View</button>
          </div>
        </div>
        <div className="story-card">
          <span>Tonight's story</span>
          <h2>Malay and the Five Gates of India</h2>
          <p>6 real facts · 5 new words · 10 minutes</p>
          <button>Start Story</button>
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
              <a href="#">View adventures →</a>
            </article>
          ))}
        </div>
      </section>

      <section className="progress">
        <div><span className="eyebrow">Today's trail</span><h2>Small steps, real learning</h2></div>
        <div className="metrics">
          <div><strong>1</strong><span>Story</span></div>
          <div><strong>5</strong><span>New facts</span></div>
          <div><strong>5</strong><span>New words</span></div>
          <div><strong>8</strong><span>Quick questions</span></div>
        </div>
      </section>
    </main>
  );
}
