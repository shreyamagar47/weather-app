
function Contact() {
  function handleSubmit(e) {
    e.preventDefault();
    alert("Thank you for contacting us!");
  }

  return (
    <div className="page">
      <h1>Contact Us</h1>

      <form onSubmit={handleSubmit}>
        <label htmlFor="name">Name:</label>
        <input id="name" type="text" required />

        <label htmlFor="email">Email:</label>
        <input id="email" type="email" required />

        <label htmlFor="message">Message:</label>
        <textarea id="message" rows="5" required />

        <button type="submit">Submit</button>
      </form>
    </div>
  );
}

export default Contact;
