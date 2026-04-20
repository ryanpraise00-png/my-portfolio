const aboutItems = [
  {
    icon: '🎮',
    title: 'Game Development',
    text: 'Unity, C#, gameplay systems, mechanics, AI',
  },
  {
    icon: '🌐',
    title: 'Web Development',
    text: 'Full-stack apps, APIs, responsive UI',
  },
  {
    icon: '📱',
    title: 'Mobile Development',
    text: 'Cross-platform app development',
  },
  {
    icon: '⚙️',
    title: 'Backend Engineering',
    text: 'Auth systems, databases, APIs, scalability',
  },
  {
    icon: '🧊',
    title: '3D Art',
    text: 'Modeling, texturing, environments, optimization',
  },
  {
    icon: '🤖',
    title: 'AI / ML',
    text: 'Machine learning models, neural networks, data processing',
  },
]

function About() {
  return (
    <section id="about">
      <div className="reveal">
        <h2 className="section-title">Who I Am</h2>
        <div className="about-grid">
          {aboutItems.map((item) => (
            <article key={item.title} className="about-card glass-card">
              <div className="icon">{item.icon}</div>
              <h3>{item.title}</h3>
              <p>{item.text}</p>
            </article>
          ))}
        </div>
        <p className="about-closure">I build full digital experiences - from concept to deployment.</p>
      </div>
    </section>
  )
}

export default About
