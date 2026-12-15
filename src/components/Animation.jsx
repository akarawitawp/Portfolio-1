import { videos, img } from '../data.js'

export default function Animation() {
  return (
    <section id="animation">
      <div className="wrap">
        <h2>Work with animation</h2>
        <p className="sub">Motion studies and assembly instructions. Each opens the video on Google Drive.</p>
        <div className="vids">
          {videos.map((v) => (
            <a key={v.title} className="vid" href={v.url} target="_blank" rel="noopener noreferrer">
              <div className="p">
                <img src={img(v.image)} alt="" loading="lazy" />
                <span className="play" />
              </div>
              <div className="t">
                <h3>{v.title}</h3>
                <small>Watch on Google Drive</small>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  )
}
