import { useEffect, useState } from 'react'
import profilePic1 from '../Pics/profile-pics/pic-1.jpeg'
import profilePic2 from '../Pics/profile-pics/pic-2.jpeg'
import profilePic3 from '../Pics/profile-pics/pic-3.jpeg'

const titles = ['Game Developer', 'Full-Stack Engineer', 'Backend Developer', '3D Artist', 'AI / ML Engineer']

function Hero() {
  const [titleIndex, setTitleIndex] = useState(0)
  const [typedText, setTypedText] = useState('')
  const [isDeleting, setIsDeleting] = useState(false)

  useEffect(() => {
    const currentTitle = titles[titleIndex]
    const typeSpeed = isDeleting ? 55 : 90

    const timer = setTimeout(() => {
      if (!isDeleting) {
        const next = currentTitle.slice(0, typedText.length + 1)
        setTypedText(next)

        if (next === currentTitle) {
          setTimeout(() => setIsDeleting(true), 900)
        }
      } else {
        const next = currentTitle.slice(0, typedText.length - 1)
        setTypedText(next)

        if (next.length === 0) {
          setIsDeleting(false)
          setTitleIndex((prev) => (prev + 1) % titles.length)
        }
      }
    }, typeSpeed)

    return () => clearTimeout(timer)
  }, [typedText, isDeleting, titleIndex])

  return (
    <section id="hero" className="hero">
      <div className="hero-grid-bg" />
      <div className="hero-content reveal">
        <div>
          <h1>
            {/* INSERT YOUR NAME */}
            TCHRAMBEGHEU RYAN PRAISE
          </h1>
          <div className="typing-line">
            {typedText}
            <span>|</span>
          </div>
          <p className="studio-line">Founder & Lead Developer - Dreadbyte Studios</p>
          <p className="tagline">
            Building immersive games, scalable systems, and interactive digital experiences.
          </p>

          <div className="hero-buttons">
            <a href="#projects" className="btn btn-primary">
              View Projects
            </a>
            <a href="#contact" className="btn btn-outline">
              Contact Me
            </a>
            <a href="/RyanPraise_Portfolio.docx" className="btn btn-outline" download>
              Download CV
            </a>
          </div>
        </div>

        <div className="profile-slots">
          <div className="profile-slot">
            <img src={profilePic1} alt="Profile 1" />
          </div>
          <div className="profile-slot">
            <img src={profilePic2} alt="Profile 2" />
          </div>
          <div className="profile-slot">
            <img src={profilePic3} alt="Profile 3" />
          </div>
        </div>
      </div>
    </section>
  )
}

export default Hero
