// src/components/ContactForm.jsx
import React, { useState } from "react";

export default function ContactForm() {
  const [form, setForm] = useState({ name: "", email: "", message: "", consent: false });
  const [sent, setSent] = useState(false);

  function handleChange(e) {
    const { name, value, type, checked } = e.target;
    setForm(f => ({ ...f, [name]: type === "checkbox" ? checked : value }));
  }

  function handleSubmit(e) {
    e.preventDefault();
    if (!form.consent) {
      alert("Please accept consent.");
      return;
    }
    console.log("Contact form submitted:", form);
    // optionally: save to localStorage or call an API
    setSent(true);
  }

  return (
    <section id="contact" className="py-10">
      <div className="app-container">
        <h2 className="text-2xl font-semibold mb-4">Contact & Support</h2>
        <form onSubmit={handleSubmit} className="max-w-lg">
          <label className="block mb-2">
            <span className="text-sm">Name</span>
            <input name="name" value={form.name} onChange={handleChange} className="mt-1 block w-full p-2 border rounded" />
          </label>
          <label className="block mb-2">
            <span className="text-sm">Email</span>
            <input name="email" type="email" value={form.email} onChange={handleChange} className="mt-1 block w-full p-2 border rounded" />
          </label>
          <label className="block mb-2">
            <span className="text-sm">Message</span>
            <textarea name="message" value={form.message} onChange={handleChange} className="mt-1 block w-full p-2 border rounded" />
          </label>
          <label className="flex items-center gap-2 mb-4">
            <input name="consent" type="checkbox" checked={form.consent} onChange={handleChange} />
            <span className="text-sm">I agree to be contacted.</span>
          </label>
          <button className="px-4 py-2 bg-blue-600 text-white rounded" type="submit">Send</button>
          {sent && <p className="mt-3 text-green-600">Message sent (simulated).</p>}
        </form>
      </div>
    </section>
  );
}
