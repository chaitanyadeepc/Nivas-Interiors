import { InstagramIcon, PageHead, Photo } from '../components.jsx'
import { business } from '../data.js'

const beliefs = [
  { name: 'Creativity', text: 'Your home should look like you live there, so we start from your taste and your habits.' },
  { name: 'Functionality', text: 'Every drawer, switch and shelf needs a reason to be where it is.' },
  { name: 'Attention to detail', text: 'Edges, joints, handles and lighting are what you notice every day, so we plan them early.' },
]

export default function About() {
  return (
    <>
      <PageHead title="Where imagination meets reality" photos={['bedroom-boho', 'living-loft', 'living-neutral']}>
        Nivas Interiors is led by {business.owner}. We turn houses into homes that suit the people living in them.
      </PageHead>
      <div className="wrap about-photo" data-reveal="">
        <Photo name="living-corner" eager alt="Living room with a sofa, chairs and table" sizes="96vw" />
      </div>
      <section className="section wrap about-owner">
        <h2 data-reveal="">You deal with Manoj directly.</h2>
        <div data-reveal="">
          <p>
            “Nivas” means home. That is the whole job: understanding how your family lives, then shaping the
            rooms, storage and light around it.
          </p>
          <p>
            Manoj is your contact for the project, from the first conversation onwards. Send him a
            question, a photo or a half-formed idea and take it from there.
          </p>
          <a className="text-link icon-link" href={business.instagram} target="_blank" rel="noopener noreferrer">
            <InstagramIcon />
            Follow {business.instagramHandle}
          </a>
        </div>
      </section>
      <section className="wrap beliefs">
        <div className="frame fill-photo" data-reveal="">
          <Photo name="living-arched" alt="Bright living room with arched windows" sizes="(min-width: 800px) 42vw, 94vw" />
        </div>
        <div>
          <h2 data-reveal="">What we care about</h2>
          <dl>
            {beliefs.map((belief) => (
              <div key={belief.name} data-reveal="">
                <dt>{belief.name}</dt>
                <dd>{belief.text}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>
    </>
  )
}
