import Button from '../common/Button.jsx';

export default function ContactForm() {
  return (
    <form className="contact-form">
      <label>
        Name
        <input type="text" name="name" placeholder="Your name" />
      </label>
      <label>
        Email
        <input type="email" name="email" placeholder="you@example.com" />
      </label>
      <label>
        Message
        <textarea name="message" rows="5" placeholder="How can we help?" />
      </label>
      <Button type="submit">Send Message</Button>
    </form>
  );
}
