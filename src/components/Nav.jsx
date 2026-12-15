import { profile } from '../data.js'

export default function Nav() {
  return (
    <nav>
      <div className="wrap">
        <b>{profile.short}</b>
        <div>
          <a href="#work">Work</a>
          <a className="hide-sm" href="#animation">Animation</a>
          <a href="#contact">Contact</a>
        </div>
      </div>
    </nav>
  )
}
