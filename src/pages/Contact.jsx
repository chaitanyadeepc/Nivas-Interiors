import { Icon, InstagramIcon, PageHead, WhatsAppIcon } from '../components.jsx'
import { business, consultation, rooms, whatsapp } from '../data.js'

export default function Contact() {
  const send = (event) => {
    event.preventDefault()
    const form = new FormData(event.currentTarget)
    const lines = [
      `Hi Manoj, my name is ${form.get('name').trim()}.`,
      `Contact number: ${form.get('phone').trim()}`,
      `I am interested in: ${form.get('room')}`,
      form.get('place').trim() && `Location: ${form.get('place').trim()}`,
      form.get('message').trim(),
    ]
    window.open(whatsapp(lines.filter(Boolean).join('\n')), '_blank', 'noopener,noreferrer')
  }

  return (
    <>
      <PageHead title="Let’s talk about your home" photos={['foyer-oak', 'living-scandi', 'bedroom-platform']}>
        Tell Manoj about your rooms and your ideas. Send a message, call, or fill in the form.
      </PageHead>
      <div className="wrap contact">
        <div className="contact-ways">
          <a href={consultation} target="_blank" rel="noopener noreferrer">
            <span><WhatsAppIcon /> WhatsApp</span>
            <strong>{business.phone}</strong>
          </a>
          <a href={business.tel}>
            <span><Icon name="phone" /> Call {business.owner}</span>
            <strong>{business.phone}</strong>
          </a>
          <a href={`mailto:${business.email}`}>
            <span><Icon name="mail" /> Email</span>
            <strong className="handle">{business.email}</strong>
          </a>
          <a href={business.instagram} target="_blank" rel="noopener noreferrer">
            <span><InstagramIcon /> Instagram</span>
            <strong className="handle">{business.instagramHandle}</strong>
          </a>
          <a href="#map">
            <span><Icon name="pin" /> Location</span>
            <strong className="handle">{business.place}</strong>
          </a>
        </div>
        <form onSubmit={send}>
          <div className="form-pair">
            <label>
              Your name
              <input name="name" autoComplete="name" required maxLength={80} pattern=".*\S.*" title="Enter your name" />
            </label>
            <label>
              Contact number
              <input name="phone" type="tel" autoComplete="tel" required minLength={10} maxLength={18} pattern="\+?(?:[\s\-]*\d){10,13}\s*" title="Enter a phone number with 10 to 13 digits" />
            </label>
          </div>
          <label>
            What do you need?
            <select name="room" defaultValue="Full home interiors">
              <option>Full home interiors</option>
              {rooms.map((room) => <option key={room.id}>{room.name}</option>)}
            </select>
          </label>
          <label>
            Where is the home? <small>Optional</small>
            <input name="place" autoComplete="address-level2" maxLength={120} />
          </label>
          <label>
            Tell us about it <small>Optional</small>
            <textarea name="message" rows={5} maxLength={1000} placeholder="For example: 2BHK flat, need a kitchen and two wardrobes" />
          </label>
          <button className="button" type="submit">
            <WhatsAppIcon />
            Continue in WhatsApp
          </button>
          <p className="form-note">This opens WhatsApp with your message ready to send. Nothing is stored on this website.</p>
        </form>
      </div>
      <section className="wrap map" id="map">
        <h2>Find us in {business.place}</h2>
        <iframe
          src={business.mapEmbed}
          title={`Map showing ${business.name} in ${business.place}`}
          loading="lazy"
          referrerPolicy="strict-origin-when-cross-origin"
          allowFullScreen
        />
      </section>
    </>
  )
}
