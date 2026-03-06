function Contact() {
  return (
    <div className="container">
      <h2>Contact Me</h2>

      <form>
        <label>Name</label>
        <input type="text" placeholder="Enter your name" />

        <label>Email</label>
        <input type="email" placeholder="Enter your email" />

        <label>Message</label>
        <textarea placeholder="Write your message"></textarea>

        <button type="submit">Submit</button>
      </form>
    </div>
  );
}

export default Contact;