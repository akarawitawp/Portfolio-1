import { useState } from 'react'
import { projects, categories, img } from '../data.js'

export default function Work({ onOpen }) {
  const [cat, setCat] = useState('all')
  const list = cat === 'all' ? projects : projects.filter((p) => p.cat === cat)
  const count = (k) => (k === 'all' ? projects.length : projects.filter((p) => p.cat === k).length)

  return (
    <section id="work">
      <div className="wrap">
        <div className="head">
          <h2>Selected work</h2>
          <p>Projects drawn in SolidWorks, AutoCAD and ZW3D. Open any card to see every view.</p>
        </div>

        <div className="chips" role="group" aria-label="Filter projects">
          {Object.entries(categories).map(([k, label]) => (
            <button key={k} aria-pressed={cat === k} onClick={() => setCat(k)}>
              {label}<span>{count(k)}</span>
            </button>
          ))}
        </div>

        <div className="grid">
          {list.map((p) => (
            <button key={p.title} className="card" onClick={() => onOpen(p)} aria-label={`Open ${p.title}`}>
              <div className="pic">
                <img src={img(p.images[0])} alt="" loading="lazy" />
                {p.images.length > 1 && <span className="n">{p.images.length} views</span>}
              </div>
              <div className="t">
                <h3>{p.title}</h3>
                <div className="m"><b>{p.tool}</b> · {categories[p.cat]}</div>
              </div>
            </button>
          ))}
        </div>
      </div>
    </section>
  )
}
