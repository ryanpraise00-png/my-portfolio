const milestones = [
  { year: 2021, text: 'Started Unity game development' },
  { year: 2022, text: 'Released early game projects (Zanni, etc.)' },
  { year: 2023, text: 'Expanded into full-stack web development' },
  { year: 2024, text: 'Built Infinity Market - first commercial web platform' },
  { year: 2024, text: 'Learned backend engineering & mobile development' },
  { year: 2025, text: 'Advanced into 3D art & studio-level game production' },
  { year: 2025, text: 'Exploring AI / ML and intelligent systems' },
  { year: 2026, text: 'Founded Dreadbyte Studios' },
]

function Timeline() {
  return (
    <section id="experience">
      <div className="reveal">
        <h2 className="section-title">My Journey</h2>
        <div className="timeline">
          {milestones.map((item) => (
            <div key={item.text} className="timeline-item glass-card">
              <div className="timeline-year">
                {item.year}
              </div>
              <p>{item.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Timeline
