import { Link } from 'react-router-dom'

function NotFoundPage() {
  return (
    <section className="content-card error-layout">
      <div>
        <h1>404 - Page Not Found</h1>
        <p>The page you are trying to access does not exist.</p>
        <Link className="btn-link" to="/">
          Back to Home
        </Link>
      </div>
    </section>
  )
}

export default NotFoundPage
