import { useEffect, useRef, useState } from 'react'

const skillsData = [
  {
    icon: '🎮',
    name: 'Unity / C#',
    detail: 'Gameplay systems, physics, AI, mechanics',
    level: 92,
  },
  {
    icon: '🌐',
    name: 'Web Stack',
    detail: 'HTML, CSS, JS, React, APIs',
    level: 88,
  },
  {
    icon: '⚙️',
    name: 'Backend',
    detail: 'Auth, databases, REST APIs, system architecture',
    level: 85,
  },
  {
    icon: '📱',
    name: 'Mobile',
    detail: 'Cross-platform app development',
    level: 78,
  },
  {
    icon: '🧊',
    name: '3D Art',
    detail: 'Blender/modeling, texturing, environment art',
    level: 80,
  },
  {
    icon: '🤖',
    name: 'AI / ML',
    detail: 'Machine learning, neural networks, data processing',
    level: 75,
  },
]

function Skills() {
  const [animateBars, setAnimateBars] = useState(false)
  const sectionRef = useRef<HTMLElement | null>(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          setAnimateBars(true)
        }
      },
      { threshold: 0.25 },
    )

    if (sectionRef.current) observer.observe(sectionRef.current)
    return () => observer.disconnect()
  }, [])

  return (
    <section id="skills" ref={sectionRef}>
      <div className="reveal">
        <h2 className="section-title">What I Work With</h2>
        <div className="skills-list">
          {skillsData.map((skill) => (
            <div key={skill.name} className="skill-item glass-card">
              <div className="skill-top">
                <div className="skill-label">
                  {skill.icon} {skill.name}
                </div>
                <span>{skill.level}%</span>
              </div>
              <p className="skill-desc">{skill.detail}</p>
              <div className="progress-wrap">
                <div className="progress-fill" style={{ width: animateBars ? `${skill.level}%` : '0%' }} />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Skills
