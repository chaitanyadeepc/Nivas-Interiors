import { PageHead, Photo } from '../components.jsx'
import { steps } from '../data.js'

export default function Process() {
  return (
    <>
      <PageHead title="Our process" photos={['kitchen-mono', 'living-open', 'wardrobe-open']}>
        Five steps, in order. You know what happens next and what we need from you at each one.
      </PageHead>
      <div className="wrap process">
        <div className="process-photo">
          <Photo name="drawing" eager alt="Pen and design drawings" sizes="(min-width: 900px) 40vw, 94vw" />
        </div>
        <ol className="steps">
          {steps.map((step, position) => (
            <li key={step.name} data-reveal="">
              <span className="step-number" aria-hidden="true">{position + 1}</span>
              <div>
                <h2>{step.name}</h2>
                <p>{step.text}</p>
                <p className="step-yours"><strong>From you:</strong> {step.yours}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </>
  )
}
