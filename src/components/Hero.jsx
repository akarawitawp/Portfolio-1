import Gear from './Gear.jsx'
import { profile, projects, img } from '../data.js'

export default function Hero() {
  const views = projects.reduce((s, p) => s + p.images.length, 0)
  const figs = [
    [projects.length, 'projects'],
    [views, 'design views'],
    [3, 'CAD tools'],
  ]

  return (
    <header className="hero">
      <Gear style={{ width: 420, right: -120, top: -140 }} />
      <Gear style={{ width: 300, left: -110, bottom: -130 }} />
      <div className="wrap">
        <div>
          <h1>{profile.name}</h1>
          <div className="role">{profile.role}</div>
          <p>{profile.intro}</p>
          <div className="tools">
            {profile.tools.map((t) => <span key={t}>{t}</span>)}
          </div>
          <div className="figs">
            {figs.map(([n, l]) => (
              <div key={l}><b>{n}</b><small>{l}</small></div>
            ))}
          </div>
          <a className="btn" href="#work">See the work</a>
        </div>
        <figure className="shot">
          <img src={img(profile.heroImage)} alt={profile.heroCaption} width="827" height="853" />
          <figcaption>{profile.heroCaption}</figcaption>
        </figure>
      </div>
    </header>
  )
}
