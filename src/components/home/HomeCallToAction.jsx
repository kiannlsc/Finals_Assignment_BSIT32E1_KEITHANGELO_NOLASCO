import { Link } from 'react-router-dom'

function HomeCallToAction() {
  return (
    <section className="content-card">
      <h2>Let's Connect</h2>
      <p>
        If you want to collaborate on a project or discuss opportunities, feel
        free to reach out through the contact page.
      </p>
      <Link className="btn-link" to="/contact-me">
        Go to Contact Me
      </Link>
    </section>
  )
}

export default HomeCallToAction
