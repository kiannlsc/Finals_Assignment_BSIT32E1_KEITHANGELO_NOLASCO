const highlights = [
  {
    title: 'Web Development',
    text: 'Crafting responsive interfaces with reusable, component-driven design.',
  },
  {
    title: 'Problem Solving',
    text: 'Breaking complex requirements into maintainable implementation steps.',
  },
  {
    title: 'Continuous Learning',
    text: 'Exploring modern tools and best practices to build better products.',
  },
]

function HomeHighlights() {
  return (
    <section className="content-card">
      <h2>What I Focus On</h2>
      <div className="highlights-grid">
        {highlights.map((item) => (
          <article className="tile" key={item.title}>
            <h3>{item.title}</h3>
            <p>{item.text}</p>
          </article>
        ))}
      </div>
    </section>
  )
}

export default HomeHighlights
