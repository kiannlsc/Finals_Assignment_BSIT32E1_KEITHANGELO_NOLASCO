import { useEffect, useState } from 'react'

const initialFormState = {
  senderName: '',
  message: '',
}

function ContactForm() {
  const [formValues, setFormValues] = useState(initialFormState)
  const [submission, setSubmission] = useState(null)
  const [isModalOpen, setIsModalOpen] = useState(false)

  useEffect(() => {
    if (!isModalOpen) {
      return undefined
    }

    const handleEscape = (event) => {
      if (event.key === 'Escape') {
        setIsModalOpen(false)
      }
    }

    window.addEventListener('keydown', handleEscape)
    return () => window.removeEventListener('keydown', handleEscape)
  }, [isModalOpen])

  const handleChange = (event) => {
    const { name, value } = event.target

    setFormValues((currentValues) => ({
      ...currentValues,
      [name]: value,
    }))
  }

  const closeModal = () => setIsModalOpen(false)

  const handleSubmit = (event) => {
    event.preventDefault()

    const senderName = formValues.senderName.trim()
    const message = formValues.message.trim()

    if (!senderName || !message) {
      return
    }

    setSubmission({ senderName, message })
    setIsModalOpen(true)
    setFormValues(initialFormState)
  }

  return (
    <>
      <section className="content-card">
        <h2>Send a Message</h2>
        <form className="form-grid" onSubmit={handleSubmit}>
          <label htmlFor="senderName">
            Sender Name
            <input
              id="senderName"
              name="senderName"
              type="text"
              value={formValues.senderName}
              onChange={handleChange}
              required
            />
          </label>
          <label htmlFor="message">
            Message
            <textarea
              id="message"
              name="message"
              rows="5"
              value={formValues.message}
              onChange={handleChange}
              required
            />
          </label>
          <button type="submit">Submit</button>
        </form>
      </section>

      {isModalOpen && submission ? (
        <div className="modal-backdrop" onClick={closeModal}>
          <section
            className="submission-modal"
            role="dialog"
            aria-modal="true"
            aria-labelledby="submission-title"
            onClick={(event) => event.stopPropagation()}
          >
            <header className="submission-modal-header">
              <p className="submission-badge">Message Received</p>
              <button
                type="button"
                className="modal-close"
                onClick={closeModal}
                aria-label="Close message preview"
              >
                ×
              </button>
            </header>
            <h3 id="submission-title">Submission Preview</h3>
            <article className="submission-details">
              <p className="submission-label">Sender</p>
              <p className="submission-value">{submission.senderName}</p>
            </article>
            <article className="submission-message">
              <p className="submission-label">Message</p>
              <p>{submission.message}</p>
            </article>
            <button type="button" className="modal-action" onClick={closeModal}>
              Close
            </button>
          </section>
        </div>
      ) : null}
    </>
  )
}

export default ContactForm
