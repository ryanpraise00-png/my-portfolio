function Contact() {

  return (
    <section id="contact">
      <div className="reveal">
        <h2 className="section-title">Let's Build Something</h2>

        <div className="contact-grid">
          <div className="contact-info glass-card">
            <p>Open to remote work, freelance projects, and studio collaborations.</p>

            <div className="social-links">
              <a href="mailto:ryanpraise00@gmail.com">
                Email: {/* INSERT EMAIL */} ryanpraise00@gmail.com
              </a>
              <a href="https://github.com/ryanpraise00-png" target="_blank" rel="noreferrer">
                GitHub: {/* ryanpraise00-png */} ryanpraise00-png
              </a>
              <a href="https://linkedin.com/in/ryan-praise" target="_blank" rel="noreferrer">
                LinkedIn: {/* INSERT LINKEDIN */} Ryan Praise
              </a>
              <a href="https://dreadbyte-studios.itch.io/" target="_blank" rel="noreferrer">
                Itch.io: dreadbyte-studios.itch.io
              </a>
            </div>
          </div>

          <form className="contact-form glass-card" action="https://formspree.io/f/xpqkjpzp" method="POST">
            <div className="form-row">
              <label htmlFor="name">Name</label>
              <input
                id="name"
                name="name"
                required
                placeholder="Your name"
              />
            </div>

            <div className="form-row">
              <label htmlFor="email">Email</label>
              <input
                id="email"
                name="email"
                type="email"
                required
                placeholder="Your email"
              />
            </div>

            <div className="form-row">
              <label htmlFor="message">Message</label>
              <textarea
                id="message"
                name="message"
                rows={5}
                required
                placeholder="Tell me what you want to build..."
              />
            </div>

            <button className="btn btn-primary" type="submit">
              Send
            </button>
          </form>
        </div>
      </div>
    </section>
  )
}

export default Contact
