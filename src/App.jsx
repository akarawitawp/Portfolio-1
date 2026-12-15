import { useState } from 'react'
import Nav from './components/Nav.jsx'
import Hero from './components/Hero.jsx'
import Work from './components/Work.jsx'
import Animation from './components/Animation.jsx'
import Contact from './components/Contact.jsx'
import Gallery from './components/Gallery.jsx'
import { profile } from './data.js'

export default function App() {
  const [open, setOpen] = useState(null) // โปรเจกต์ที่เปิดดูอยู่

  return (
    <>
      <Nav />
      <Hero />
      <Work onOpen={setOpen} />
      <Animation />
      <Contact />
      <footer>© {new Date().getFullYear()} {profile.name} · Mechanical design portfolio</footer>
      {open && <Gallery project={open} onClose={() => setOpen(null)} />}
    </>
  )
}
