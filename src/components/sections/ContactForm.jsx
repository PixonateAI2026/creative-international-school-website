import Button from '../common/Button.jsx';

export default function ContactForm() {
  return (
    <form className="contact-form">
      <label>
        Full Name *
        <input type="text" name="name" placeholder="Full Name" required />
      </label>
      <label>
        Email *
        <input type="email" name="email" placeholder="Email" required />
      </label>
      <label>
        Comment or Message *
        <textarea name="message" rows="5" placeholder="Comment or Message" required />
      </label>
      <Button type="submit">Submit</Button>
    </form>
  );
}
