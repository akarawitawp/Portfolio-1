import { contact } from '../data.js'

export default function Contact() {
  return (
    <section id="contact">
      <div className="wrap">
        <h2>Let's build something</h2>
        <p>{contact.blurb}</p>
        <div className="cl">
          <div className="ci"><small>Email</small><a href={`mailto:${contact.email}`}>{contact.email}</a></div>
          <div className="ci"><small>LINE ID</small><span>{contact.line}</span></div>
          <div className="ci"><small>Phone</small><a href={`tel:${contact.phoneIntl}`}>{contact.phone}</a></div>
        </div>
      </div>
    </section>
  )
}
