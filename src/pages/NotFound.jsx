import { Link } from '../router.jsx'
import { PageHead } from '../components.jsx'

export default function NotFound() {
  return (
    <>
      <PageHead title="This page isn’t here">The link may be old or mistyped.</PageHead>
      <div className="wrap not-found"><Link className="button" to="/">Go to the home page</Link></div>
    </>
  )
}
