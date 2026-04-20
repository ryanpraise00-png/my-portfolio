import fzArenaImg from '../Pics/project-pics/fz arena.jpg'
import lastBrethrenImg from '../Pics/project-pics/the last brethren.png'
import zanniImg from '../Pics/project-pics/zanni.png'
import infinityMarketImg from '../Pics/project-pics/infinity-market.png'

type Project = {
  name: string
  role: string
  tech: string
  built: string[]
  link: string
  mediaLabel: string
  image?: string
  comingSoon: boolean
}

const projects: Project[] = [
  {
    name: 'FZ Arena',
    role: 'Gameplay Programmer / Systems Developer',
    tech: 'Unity (C#)',
    built: ['Core gameplay systems', 'Combat mechanics', 'AI behavior', 'UI & progression systems'],
    link: 'https://dreadbyte-studios.itch.io/',
    mediaLabel: 'FZ ARENA',
    image: fzArenaImg,
    comingSoon: false,
  },
  {
    name: 'The Last Brethren',
    role: 'Game Designer / Lead Developer',
    tech: 'Unity (C#)',
    built: ['Story-driven gameplay', 'Level systems', 'Character mechanics', 'Environment design'],
    link: 'https://dreadbyte-studios.itch.io/the-last-brethren',
    mediaLabel: 'THE LAST BRETHREN',
    image: lastBrethrenImg,
    comingSoon: false,
  },
  {
    name: 'Zanni',
    role: 'Developer / 3D Artist',
    tech: 'Unity (C#)',
    built: ['Core game loop', '3D assets', 'Environment', 'Gameplay mechanics'],
    link: 'https://dreadbyte-studios.itch.io/zanni',
    mediaLabel: 'ZANNI',
    image: zanniImg,
    comingSoon: false,
  },
  {
    name: 'Infinity Market',
    role: 'Full-Stack Developer',
    tech: 'Web platform',
    built: ['Full e-commerce platform', 'Product listings', 'Cart system', 'Backend API', 'Responsive UI'],
    link: 'https://infinitymarket01.com/',
    mediaLabel: 'INFINITY MARKET',
    image: infinityMarketImg,
    comingSoon: false,
  },
]

function Projects() {
  return (
    <section id="projects">
      <div className="reveal">
        <h2 className="section-title">Featured Work</h2>
        <div className="projects-grid">
          {projects.map((project) => (
            <article key={project.name} className="project-card glass-card">
              <div className="project-head">
                <h3>{project.name}</h3>
                {project.comingSoon ? (
                  <span className="coming-soon-badge">Coming Soon</span>
                ) : (
                  <span className="role-badge">{project.role}</span>
                )}
              </div>

                {project.image ? (
                  <img src={project.image} alt={project.mediaLabel} />
                ) : (
                  project.mediaLabel
                )}
              
              {!project.comingSoon && <p className="project-tech">{project.tech}</p>}
              {project.comingSoon && <p className="project-tech">Status: Upcoming release</p>}

              <ul>
                {project.built.map((point) => (
                  <li key={point}>{point}</li>
                ))}
              </ul>

              <a href={project.link} className="btn btn-primary" target="_blank" rel="noreferrer">
                {project.comingSoon ? 'Studio Profile' : 'View Project'}
              </a>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Projects
