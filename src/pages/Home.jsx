import { base, Link } from '../router.jsx'
import BeforeAfter from '../BeforeAfter.jsx'
import { ConsultButton, Icon, Photo } from '../components.jsx'
import { rooms, steps, styles } from '../data.js'

const towers = [
  { room: 'wardrobe', image: 'wardrobe-glass', label: 'Wardrobes' },
  { room: 'kitchen', image: 'kitchen-walnut', label: 'Kitchens' },
  { room: 'living', image: 'living-oak', label: 'Living rooms' },
  { room: 'bedroom', image: 'bedroom-dark', label: 'Bedrooms' },
  { room: 'foyer', image: 'foyer-green', label: 'Entrances' },
]

export default function Home() {
  return (
    <>
      <section className="hero wrap">
        <div className="hero-copy">
          <h1>Spaces that speak your style.</h1>
          <p>Thoughtfully designed interiors for every room of your home, by Manoj Jagadeesh.</p>
          <div className="actions">
            <ConsultButton />
            <Link className="text-link" to="/designs">Explore our designs</Link>
          </div>
        </div>
        <div className="skyline">
          {towers.map((tower) => (
            <Link key={tower.room} to={`/designs?room=${tower.room}`} className="tower">
              <span className="tower-shape">
                <img src={`${base}/images/tower-${tower.image}.webp`} alt="" width="560" height="1200" />
              </span>
              <span className="tower-label">{tower.label}</span>
            </Link>
          ))}
        </div>
      </section>

      <section className="intro wrap">
        <h2 data-reveal="">We create spaces you’ll love coming home to.</h2>
        <div className="intro-body" data-reveal="">
          <p>
            At Nivas Interiors, we transform houses into thoughtfully designed homes through creativity,
            functionality and attention to detail.
          </p>
          <Link className="text-link" to="/about">About Nivas</Link>
        </div>
        <div className="intro-photo" data-reveal="">
          <Photo name="drawing" alt="Pen and design drawings" sizes="96vw" />
        </div>
      </section>

      <section className="section wrap">
        <div className="section-head" data-reveal="">
          <h2>Designed around your lifestyle.</h2>
          <Link className="text-link" to="/services">See all services</Link>
        </div>
        <div className="room-grid">
          {rooms.map((room) => (
            <Link key={room.id} to={`/services#${room.id}`} className="room-card" data-reveal="">
              <span className="frame">
                <Photo name={room.image} alt={room.alt} sizes="(min-width: 800px) 60vw, 94vw" />
              </span>
              <strong><Icon name={room.id} />{room.name}</strong>
            </Link>
          ))}
        </div>
      </section>

      <BeforeAfter />

      <section className="section styles-band">
        <div className="wrap section-head" data-reveal="">
          <h2>Find the look that feels like you.</h2>
          <Link className="text-link" to="/designs#styles">Compare styles</Link>
        </div>
        <ul className="strip" tabIndex={0} aria-label="Interior design styles">
          {styles.map((style) => (
            <li key={style.name}>
              <div className="frame"><Photo name={style.image} alt="" sizes="340px" /></div>
              <h3>{style.name}</h3>
              <p>{style.text}</p>
            </li>
          ))}
        </ul>
      </section>

      <section className="section wrap process-brief">
        <div className="process-lead" data-reveal="">
          <h2>From first message to moving in.</h2>
          <Link className="text-link" to="/process">See how we work</Link>
          <div className="frame fill-photo">
            <Photo name="dining-concrete" alt="Dining table beside a concrete wall and staircase" sizes="(min-width: 800px) 42vw, 94vw" />
          </div>
        </div>
        <ol>
          {steps.map((step) => (
            <li key={step.name} data-reveal="">
              <h3>{step.name}</h3>
              <p>{step.text}</p>
            </li>
          ))}
        </ol>
      </section>
    </>
  )
}
