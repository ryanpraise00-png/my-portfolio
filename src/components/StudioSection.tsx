import dreadbyteLogoImg from '../Pics/project-pics/Dreadbyte Studios Logo.png'

function StudioSection() {
  return (
    <section id="studio">
      <div className="studio-panel glass-card reveal">
        <div className="studio-logo-placeholder">
          <img src={dreadbyteLogoImg} alt="Dreadbyte Studios Logo" />
        </div>

        <div>
          <h2 className="section-title">Dreadbyte Studios</h2>
          <p className="studio-subtitle">Independent Game & Software Studio</p>
          <p>
            Dreadbyte Studios is an independent development studio focused on building immersive games,
            scalable software platforms, and interactive digital experiences. Founded and led by a solo
            multi-disciplinary developer, the studio operates across game development, full-stack engineering,
            and 3D art production.
          </p>

          <div className="studio-links">
            <a
              className="btn btn-outline"
              href="https://dreadbyte-studios.itch.io/"
              target="_blank"
              rel="noreferrer"
            >
              itch.io Studio Profile
            </a>
            <a
              className="btn btn-outline"
              href="https://dreadbyte-studios.itch.io/the-last-brethren"
              target="_blank"
              rel="noreferrer"
            >
              The Last Brethren
            </a>
            <a
              className="btn btn-outline"
              href="https://dreadbyte-studios.itch.io/zanni"
              target="_blank"
              rel="noreferrer"
            >
              Zanni
            </a>
          </div>

          <p className="studio-vision">
            Building the future of interactive entertainment - one system at a time.
          </p>
        </div>
      </div>
    </section>
  )
}

export default StudioSection
