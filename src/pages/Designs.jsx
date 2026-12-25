import { useEffect, useRef, useState } from 'react'
import { base, useRouter, withTransition } from '../router.jsx'
import { PageHead, Photo, WhatsAppIcon } from '../components.jsx'
import { designs, rooms, styles, whatsapp } from '../data.js'

const roomFrom = (search) => {
  const id = new URLSearchParams(search).get('room')
  return rooms.some((room) => room.id === id) ? id : 'all'
}

function Lightbox({ list, index, setIndex }) {
  const dialog = useRef(null)
  const design = list[index]
  const step = (by) => setIndex((index + by + list.length) % list.length)

  useEffect(() => {
    dialog.current.showModal()
    document.body.style.overflow = 'hidden'
    return () => { document.body.style.overflow = '' }
  }, [])

  return (
    <dialog
      ref={dialog}
      className="lightbox"
      aria-label={design.title}
      onClose={() => setIndex(null)}
      onClick={(event) => event.target === dialog.current && dialog.current.close()}
      onKeyDown={(event) => {
        if (event.key === 'ArrowRight') step(1)
        if (event.key === 'ArrowLeft') step(-1)
      }}
    >
      <div className="lightbox-body">
        <img key={design.image} src={`${base}/images/${design.image}.webp`} alt={design.title} />
        <div className="lightbox-bar">
          <p aria-live="polite">{design.title}</p>
          <div>
            {list.length > 1 && (
              <>
                <button type="button" onClick={() => step(-1)}>Previous</button>
                <button type="button" onClick={() => step(1)}>Next</button>
              </>
            )}
            <button type="button" onClick={() => dialog.current.close()}>Close</button>
          </div>
          <a
            className="button button-tan"
            href={whatsapp(`Hi Manoj, I like the "${design.title}" design on your website. Can we discuss something similar for my home?`)}
            target="_blank"
            rel="noopener noreferrer"
          >
            <WhatsAppIcon />
            Ask about this look
          </a>
        </div>
      </div>
    </dialog>
  )
}

export default function Designs() {
  const { search } = useRouter()
  const [room, setRoom] = useState(() => roomFrom(search))
  const [index, setIndex] = useState(null)
  const list = room === 'all' ? designs : designs.filter((design) => design.room === room)

  useEffect(() => setRoom(roomFrom(search)), [search])

  const choose = (id) => {
    window.history.replaceState(null, '', id === 'all' ? `${base}/designs` : `${base}/designs?room=${id}`)
    withTransition(() => setRoom(id), 'filtering')
  }

  return (
    <>
      <PageHead title="Our designs" photos={['kitchen-gloss', 'living-rattan', 'bedroom-velvet']}>
        Ideas for every room, to help you show us what you like. Open one and send it to Manoj as a starting point.
      </PageHead>

      <section className="wrap" aria-label="Design gallery">
        <div className="filters" role="group" aria-label="Filter by room">
          {[{ id: 'all', short: 'All rooms' }, ...rooms].map((option) => (
            <button key={option.id} type="button" aria-pressed={room === option.id} onClick={() => choose(option.id)}>
              {option.short}
            </button>
          ))}
        </div>
        <div className="gallery">
          {list.map((design, position) => (
            <button
              key={design.image}
              type="button"
              className="design"
              style={{ '--vt': `design-${design.image}` }}
              onClick={() => setIndex(position)}
            >
              <span className="frame">
                <Photo name={design.image} eager={position < 3} sizes="(min-width: 1000px) 32vw, (min-width: 620px) 48vw, 94vw" />
              </span>
              <span>{design.title}</span>
            </button>
          ))}
        </div>
      </section>

      <section className="section wrap" id="styles">
        <div className="section-head" data-reveal="">
          <h2>Eight styles to choose from.</h2>
          <p>Pick one, or mix two. Most homes do.</p>
        </div>
        <ul className="style-grid">
          {styles.map((style) => (
            <li key={style.name} data-reveal="">
              <div className="frame"><Photo name={style.image} sizes="(min-width: 1000px) 24vw, 47vw" /></div>
              <h3>{style.name}</h3>
              <p>{style.text}</p>
            </li>
          ))}
        </ul>
      </section>

      {index !== null && <Lightbox list={list} index={index} setIndex={setIndex} />}
    </>
  )
}
