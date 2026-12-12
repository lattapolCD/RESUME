"use client";

// mock contact form handler (replace with real backend or Formspree)
export default function ContactForm() {
  function handleSubmit(e) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    alert(
      "ขอบคุณ! ข้อความของคุณถูกส่งเรียบร้อย (ตัวอย่าง demo)\nName: " + data.get("name")
    );
    form.reset();
  }

  return (
    <form className="contact-form" onSubmit={handleSubmit}>
      <label>
        Name
        <input type="text" name="name" required />
      </label>
      <label>
        Email
        <input type="email" name="email" required />
      </label>
      <label>
        Message
        <textarea name="message" rows={5} required />
      </label>
      <button type="submit" className="btn btn-primary">
        Send
      </button>
    </form>
  );
}
