const milestones = [
  {
    title: 'Started Learning Web Development',
    text: 'Built foundational skills in HTML, CSS, and JavaScript.',
  },
  {
    title: 'Explored React',
    text: 'Practiced modular component architecture and client-side routing.',
  },
  {
    title: 'Built School Projects',
    text: 'Delivered practical applications with database and API integrations.',
  },
]

function AboutTimeline() {
  return (
    <section className="content-card">
      <h2>Learning Timeline</h2>
      <div className="timeline">
        {milestones.map((item) => (
          <article className="timeline-item" key={item.title}>
            <h3>{item.title}</h3>
            <p>{item.text}</p>
          </article>
        ))}
      </div>
    </section>
  )
}

export default AboutTimeline
