import { useState } from 'react'
import { Photo } from './components.jsx'
import { transformation } from './data.js'

function Slider({ room }) {
  const [position, setPosition] = useState(50)

  const follow = (event) => {
    const box = event.currentTarget.getBoundingClientRect()
    const percent = ((event.clientX - box.left) / box.width) * 100
    setPosition(Math.round(Math.min(100, Math.max(0, percent))))
  }

  return (
    <div
      className="compare"
      style={{ '--position': `${position}%` }}
      onPointerDown={(event) => {
        if (event.button !== 0) return
        event.currentTarget.setPointerCapture(event.pointerId)
        follow(event)
      }}
      onPointerMove={(event) => event.currentTarget.hasPointerCapture(event.pointerId) && follow(event)}
    >
      <Photo name={room.after} alt={`${room.name} after: the finished room`} sizes="96vw" />
      <div className="compare-before">
        <Photo name={room.before} alt={`${room.name} before: illustration of the same room without interiors`} sizes="96vw" />
      </div>
      <span className="compare-label" data-faded={position < 15 || undefined}>Before</span>
      <span className="compare-label compare-label-after" data-faded={position > 85 || undefined}>After</span>
      <input
        type="range"
        min="0"
        max="100"
        value={position}
        onChange={(event) => setPosition(Number(event.target.value))}
        aria-label={`Compare before and after: ${room.name}`}
        aria-valuetext={`${position}% before, ${100 - position}% after`}
      />
      <span className="compare-handle" aria-hidden="true">
        <svg viewBox="0 0 32 32" width="32" height="32" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M12 9l-7 7 7 7M20 9l7 7-7 7" />
        </svg>
      </span>
    </div>
  )
}

export default function BeforeAfter() {
  return (
    <section className="section wrap">
      <div className="section-head" data-reveal="">
        <h2>See the room take shape.</h2>
        <p>Drag the bar to compare before and after. The before view is an illustration.</p>
      </div>
      <div data-reveal="">
        <Slider room={transformation} />
      </div>
    </section>
  )
}
