function ContactForm() {
  const handleSubmit = (event) => {
    event.preventDefault()
  }

  return (
    <section className="content-card">
      <h2>Send a Message</h2>
      <form className="form-grid" onSubmit={handleSubmit}>
        <label htmlFor="name">
          Full Name
          <input id="name" name="name" type="text" required />
        </label>
        <label htmlFor="email">
          Email Address
          <input id="email" name="email" type="email" required />
        </label>
        <label htmlFor="message">
          Message
          <textarea id="message" name="message" rows="4" required />
        </label>
        <button type="submit">Submit</button>
      </form>
    </section>
  )
}

export default ContactForm
