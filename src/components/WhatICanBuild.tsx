const buildItems = [
  '🎮 Full Games (PC & Mobile)',
  '🔗 Multiplayer Systems',
  '🖥️ SaaS Platforms',
  '⚙️ Backend Architectures',
  '🌐 Interactive Websites',
  '🧊 3D Environments & Assets',
  '🤖 AI / ML Solutions',
]

function WhatICanBuild() {
  return (
    <section id="build">
      <div className="reveal">
        <h2 className="section-title">What I Can Build For You</h2>
        <div className="build-grid">
          {buildItems.map((item) => (
            <div key={item} className="build-tile glass-card">
              {item}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default WhatICanBuild
