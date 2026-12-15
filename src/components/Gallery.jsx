import { useEffect, useRef, useState } from 'react'
import { categories, img } from '../data.js'

export default function Gallery({ project, onClose }) {
  const dlg = useRef(null)
  const track = useRef(null)
  const [idx, setIdx] = useState(0)
  const n = project.images.length

  useEffect(() => {
    const d = dlg.current
    d.showModal()
    const close = () => onClose()
    d.addEventListener('close', close)
    return () => d.removeEventListener('close', close)
  }, [onClose])

  const go = (i) => {
    const t = Math.max(0, Math.min(n - 1, i))
    track.current.scrollTo({ left: t * track.current.clientWidth, behavior: 'smooth' })
    setIdx(t)
  }

  const onScroll = () => {
    const t = track.current
    const i = Math.round(t.scrollLeft / t.clientWidth)
    if (i !== idx) setIdx(i)
  }

  const onKey = (e) => {
    if (e.key === 'ArrowLeft') go(idx - 1)
    if (e.key === 'ArrowRight') go(idx + 1)
  }

  const meta = [project.tool, categories[project.cat], project.note].filter(Boolean).join(' · ')

  return (
    <dialog
      ref={dlg}
      aria-labelledby="gal-title"
      onKeyDown={onKey}
      onClick={(e) => e.target === dlg.current && dlg.current.close()}
    >
      <div className="dh">
        <div>
          <h3 id="gal-title">{project.title}</h3>
          <small>{meta}</small>
        </div>
        <button className="x" aria-label="Close" autoFocus onClick={() => dlg.current.close()}>×</button>
      </div>
      <div className="track" ref={track} onScroll={onScroll}>
        {project.images.map((s) => (
          <div className="slide" key={s}><img src={img(s)} alt={project.title} /></div>
        ))}
      </div>
      <div className="df">
        <button disabled={idx === 0} onClick={() => go(idx - 1)}>Previous</button>
        <span>{idx + 1} / {n}</span>
        <button disabled={idx === n - 1} onClick={() => go(idx + 1)}>Next</button>
      </div>
    </dialog>
  )
}
