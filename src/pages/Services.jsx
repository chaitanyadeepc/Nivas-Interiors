import { Link } from '../router.jsx'
import { Icon, PageHead, Photo, WhatsAppIcon } from '../components.jsx'
import { rooms, whatsapp } from '../data.js'

export default function Services() {
  return (
    <>
      <PageHead title="Services" photos={['kitchen-charcoal', 'bedroom-teak', 'foyer-mirror']}>
        One room or the whole home. Here is what we design, room by room.
      </PageHead>
      <div className="wrap services">
        {rooms.map((room, position) => (
          <section key={room.id} id={room.id} className="service">
            <div className="frame" data-reveal="">
              <Photo name={room.image} alt={room.alt} eager={position === 0} sizes="(min-width: 900px) 56vw, 94vw" />
            </div>
            <div className="service-copy" data-reveal="">
              <h2><Icon name={room.id} />{room.name}</h2>
              <p>{room.text}</p>
              <ul>
                {room.items.map((item) => <li key={item}>{item}</li>)}
              </ul>
              <div className="actions">
                <a
                  className="text-link icon-link"
                  href={whatsapp(`Hi Manoj, I would like to know more about ${room.name.toLowerCase()}.`)}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <WhatsAppIcon />
                  Ask on WhatsApp
                </a>
                <Link className="text-link icon-link" to={`/designs?room=${room.id}`}>See designs<Icon name="arrow" /></Link>
              </div>
            </div>
          </section>
        ))}
      </div>
    </>
  )
}
