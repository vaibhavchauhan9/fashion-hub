import { useState } from 'react';
import { Mail, Phone, MapPin, Clock, Send, X } from 'lucide-react';

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' });
  const [status, setStatus] = useState(null);
  const [loading, setLoading] = useState(false);

  const handle = (e) => setForm((p) => ({ ...p, [e.target.name]: e.target.value }));

  const handleSubmit = (e) => {
    e.preventDefault();
    setStatus(null);
    const { name, email, subject, message } = form;
    if (!name || !email || !subject || !message) {
      setStatus({ type: 'error', msg: 'Please fill in all fields.' });
      return;
    }
    if (!email.includes('@')) {
      setStatus({ type: 'error', msg: 'Enter a valid email address.' });
      return;
    }

    setLoading(true);
    setTimeout(() => {
      setStatus({ type: 'success', msg: "Message sent! We'll get back to you shortly." });
      setForm({ name: '', email: '', subject: '', message: '' });
      setLoading(false);
    }, 800);
  };

  return (
    <div>
      <section className="bg-gradient-to-r from-maroon-dark to-indigo text-white py-16 text-center px-4">
        <h1 className="text-4xl sm:text-5xl font-black mb-3">Contact Us</h1>
        <p className="text-gray-200 text-lg max-w-xl mx-auto">
          Questions, feedback, or just want to say hello? We'd love to hear from you.
        </p>
      </section>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2">
            <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-8">
              <h2 className="text-2xl font-black text-gray-900 mb-1">Send a Message</h2>
              <p className="text-gray-500 text-sm mb-6">We'll reply within 24 hours.</p>

              {status && (
                <div className={`mb-5 flex items-start gap-3 px-4 py-3 rounded-xl text-sm font-semibold ${
                  status.type === 'success'
                    ? 'bg-green-50 border border-green-200 text-green-700'
                    : 'bg-red-50 border border-red-200 text-red-700'
                }`}>
                  <span className="flex-1">{status.msg}</span>
                  <button onClick={() => setStatus(null)}>
                    <X size={14} />
                  </button>
                </div>
              )}

              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label className="block text-sm font-bold text-gray-700 mb-1.5">Full Name</label>
                    <input
                      name="name"
                      placeholder="Your name"
                      value={form.name}
                      onChange={handle}
                      className="w-full px-4 py-3 border border-gray-200 rounded-xl text-sm focus:outline-none focus:border-maroon transition-colors"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-bold text-gray-700 mb-1.5">Email</label>
                    <input
                      name="email"
                      type="email"
                      placeholder="you@example.com"
                      value={form.email}
                      onChange={handle}
                      className="w-full px-4 py-3 border border-gray-200 rounded-xl text-sm focus:outline-none focus:border-maroon transition-colors"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-bold text-gray-700 mb-1.5">Subject</label>
                  <input
                    name="subject"
                    placeholder="How can we help?"
                    value={form.subject}
                    onChange={handle}
                    className="w-full px-4 py-3 border border-gray-200 rounded-xl text-sm focus:outline-none focus:border-maroon transition-colors"
                  />
                </div>

                <div>
                  <label className="block text-sm font-bold text-gray-700 mb-1.5">Message</label>
                  <textarea
                    name="message"
                    rows={5}
                    placeholder="Write your message..."
                    value={form.message}
                    onChange={handle}
                    className="w-full px-4 py-3 border border-gray-200 rounded-xl text-sm focus:outline-none focus:border-maroon transition-colors resize-vertical"
                  />
                </div>

                <div className="flex gap-3">
                  <button
                    type="submit"
                    disabled={loading}
                    className="flex items-center gap-2 bg-gradient-to-r from-maroon to-indigo text-white font-black px-8 py-3.5 rounded-xl hover:opacity-90 transition-opacity disabled:opacity-60"
                  >
                    {loading ? '⏳ Sending...' : (<><Send size={16} /> Send Message</>)}
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setForm({ name: '', email: '', subject: '', message: '' });
                      setStatus(null);
                    }}
                    className="px-6 py-3.5 border border-gray-300 text-gray-600 font-bold rounded-xl hover:border-maroon hover:text-maroon transition-colors"
                  >
                    Clear
                  </button>
                </div>
              </form>
            </div>
          </div>

          <div className="space-y-4">
            {[
              { icon: <Mail size={20} />, title: 'Email', value: 'vaibhavkumarvk143674@gmail.com', sub: 'Reply within 24 hours' },
              { icon: <Phone size={20} />, title: 'Phone', value: '+91 9990938XXX', sub: 'Mon–Fri 9am–6pm' },
              { icon: <MapPin size={20} />, title: 'Address', value: '133 Lalkaun, Ghaziabad U.P', sub: '201002, India' },
              { icon: <Clock size={20} />, title: 'Hours', value: 'Mon–Fri: 9:00–18:00', sub: 'Sat: 10:00–16:00' },
            ].map(({ icon, title, value, sub }) => (
              <div key={title} className="bg-white rounded-2xl shadow-sm border border-gray-100 p-5 flex gap-4 items-start">
                <div className="w-10 h-10 bg-maroon/10 text-maroon rounded-xl flex items-center justify-center flex-shrink-0">
                  {icon}
                </div>
                <div>
                  <p className="text-xs text-gray-400 font-semibold uppercase tracking-wide">{title}</p>
                  <p className="font-bold text-gray-900 text-sm mt-0.5">{value}</p>
                  <p className="text-xs text-gray-500 mt-0.5">{sub}</p>
                </div>
              </div>
            ))}

            <div className="bg-maroon/10 rounded-2xl h-40 flex items-center justify-center text-maroon font-bold text-sm border-2 border-dashed border-maroon/30">
              <MapPin size={20} className="mr-2" /> Ghaziabad, U.P, India
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
