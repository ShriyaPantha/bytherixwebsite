import { useState } from 'react';
import { motion } from 'framer-motion';
import { Mail, Phone, MapPin, Send, Loader2, CheckCircle2 } from 'lucide-react';
import { FaYoutube, FaFacebookF, FaInstagram, FaTiktok } from 'react-icons/fa6';
import Container from '../../common/Container';

const CONTACT_INFO = [
  {
    icon: Mail,
    label: 'Email',
    value: 'demonhunters402@gmail.com',
    href: 'mailto:demonhunters402@gmail.com',
  },
  {
    icon: Phone,
    label: 'Phone',
    value: '+977 9861165413',
    href: 'tel:+9779861165413',
  },
  {
    icon: MapPin,
    label: 'Location',
    value: 'Kathmandu, Nepal',
    href: null,
  },
];

const SOCIAL_LINKS = [
  {
    platform: 'YouTube',
    href: 'https://www.youtube.com/@Bytherix_1',
    Icon: FaYoutube,
    hoverClass: 'group-hover:text-[#FF0000]',
  },
  {
    platform: 'Facebook',
    href: 'https://www.facebook.com/profile.php?id=61591150259850',
    Icon: FaFacebookF,
    hoverClass: 'group-hover:text-[#1877F2]',
  },
  {
    platform: 'Instagram',
    href: 'https://www.instagram.com/bytherix_/',
    Icon: FaInstagram,
    hoverClass: 'bg-gradient-to-br from-[#F58529] via-[#DD2A7B] to-[#8134AF] bg-clip-text text-transparent',
  },
  {
    platform: 'TikTok',
    href: 'https://www.tiktok.com/@bytherix',
    Icon: FaTiktok,
    hoverClass: 'group-hover:text-[#25F4EE]',
  },
];

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', message: '' });
  const [status, setStatus] = useState('idle'); // idle | sending | sent

  const handleChange = (e) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus('sending');
    // Wire this up to your actual backend / email service (e.g. Formspree, EmailJS, your own API route)
    await new Promise((resolve) => setTimeout(resolve, 1200));
    setStatus('sent');
  };

  return (
    <section id="contact" className="relative bg-surface-950 overflow-hidden py-16 sm:py-24">
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute top-0 right-0 h-80 w-80 rounded-full bg-brand-teal-500/10 blur-[110px]" />
        <div className="absolute bottom-0 left-0 h-64 w-64 rounded-full bg-brand-red-500/10 blur-[100px]" />
      </div>

      <Container className="relative">
        <div className="max-w-xl">
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="text-xs font-medium tracking-wide uppercase text-brand-teal-400"
          >
            Get in touch
          </motion.p>

          <motion.h2
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="mt-2 font-display font-semibold text-2xl sm:text-3xl leading-snug text-white"
          >
            Have a project, or want to learn something new?
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="mt-3 text-sm sm:text-base text-white/55 leading-relaxed"
          >
            Tell us what you're building, or what you want to learn. We'll get
            back to you soon.
          </motion.p>
        </div>

        <div className="mt-10 grid lg:grid-cols-5 gap-10 lg:gap-14">
          {/* Left — contact info */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-2 space-y-3"
          >
            {CONTACT_INFO.map((item, i) => {
              const Icon = item.icon;
              const content = (
                <motion.div
                  key={item.label}
                  initial={{ opacity: 0, y: 12 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: i * 0.08 }}
                  whileHover={{ x: 4 }}
                  className="group flex items-center gap-4 rounded-card border border-white/8 hover:border-brand-teal-500/40 bg-white/[0.03] hover:bg-white/[0.06] transition-colors duration-300 px-4 py-3.5"
                >
                  <span className="grid place-items-center h-10 w-10 shrink-0 rounded-full bg-white/5 text-brand-teal-400 group-hover:bg-brand-teal-500 group-hover:text-white transition-colors duration-300">
                    <Icon className="h-4 w-4" />
                  </span>
                  <div>
                    <p className="text-xs text-white/40">{item.label}</p>
                    <p className="text-sm font-medium text-white">{item.value}</p>
                  </div>
                </motion.div>
              );

              return item.href ? (
                <a key={item.label} href={item.href} className="block">
                  {content}
                </a>
              ) : (
                <div key={item.label}>{content}</div>
              );
            })}

            <motion.div
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
              className="mt-4 rounded-card border border-white/8 bg-white/[0.03] px-4 py-4 shadow-[0_10px_30px_rgba(0,0,0,0.2)] backdrop-blur-sm"
            >
              <p
                className="text-[11px] font-semibold uppercase tracking-[0.24em] text-brand-teal-400"
                style={{ fontFamily: 'Inter, ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif' }}
              >
                Follow us
              </p>

              <div className="mt-4 flex flex-wrap items-center gap-3 md:justify-center lg:justify-start">
                {SOCIAL_LINKS.map((social, i) => {
                  const Icon = social.Icon;
                  return (
                    <motion.a
                      key={social.platform}
                      href={social.href}
                      target="_blank"
                      rel="noreferrer"
                      initial={{ opacity: 0, y: 18, scale: 0.94 }}
                      whileInView={{ opacity: 1, y: 0, scale: 1 }}
                      viewport={{ once: true, amount: 0.25 }}
                      transition={{ duration: 0.35, delay: i * 0.08, ease: [0.22, 1, 0.36, 1] }}
                      whileHover={{ y: -5, scale: 1.08, boxShadow: '0 12px 30px rgba(23, 182, 167, 0.16)' }}
                      title={social.platform}
                      className="group grid h-[54px] w-[54px] place-items-center rounded-full border border-white/8 bg-white/5 shadow-[0_8px_24px_rgba(0,0,0,0.2)] backdrop-blur-md transition-all duration-300"
                    >
                      <Icon className={`h-6 w-6 text-white/90 transition-all duration-300 ${social.hoverClass}`} />
                    </motion.a>
                  );
                })}
              </div>

              <div className="mt-5 space-y-3 border-t border-white/8 pt-4">
                <div>
                  <p className="text-sm font-medium text-white/80">Office Hours</p>
                  <p className="mt-1 text-sm leading-6 text-white/50">
                    Monday – Friday
                    <br />
                    9:00 AM – 6:00 PM (NPT)
                  </p>
                </div>
                <div>
                  <p className="text-sm font-medium text-white/80">Response Time</p>
                  <p className="mt-1 flex items-center gap-2 text-sm leading-6 text-white/50">
                    We usually respond within 24 hours.
                    <span className="h-2.5 w-2.5 rounded-full bg-emerald-400 shadow-[0_0_10px_rgba(52,211,153,0.6)] animate-pulse" />
                  </p>
                </div>
              </div>
            </motion.div>
          </motion.div>

          {/* Right — form */}
          <motion.form
            onSubmit={handleSubmit}
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-3 space-y-4"
          >
            <div className="grid sm:grid-cols-2 gap-4">
              <div>
                <label htmlFor="name" className="text-xs text-white/50">
                  Name
                </label>
                <input
                  id="name"
                  name="name"
                  type="text"
                  required
                  value={form.name}
                  onChange={handleChange}
                  placeholder="Your name"
                  className="mt-1.5 w-full rounded-card border border-white/10 bg-white/[0.03] px-4 py-2.5 text-sm text-white placeholder:text-white/30 outline-none focus:border-brand-teal-500 transition-colors"
                />
              </div>
              <div>
                <label htmlFor="email" className="text-xs text-white/50">
                  Email
                </label>
                <input
                  id="email"
                  name="email"
                  type="email"
                  required
                  value={form.email}
                  onChange={handleChange}
                  placeholder="you@example.com"
                  className="mt-1.5 w-full rounded-card border border-white/10 bg-white/[0.03] px-4 py-2.5 text-sm text-white placeholder:text-white/30 outline-none focus:border-brand-teal-500 transition-colors"
                />
              </div>
            </div>

            <div>
              <label htmlFor="message" className="text-xs text-white/50">
                Message
              </label>
              <textarea
                id="message"
                name="message"
                rows={4}
                required
                value={form.message}
                onChange={handleChange}
                placeholder="Tell us a bit about what you need"
                className="mt-1.5 w-full rounded-card border border-white/10 bg-white/[0.03] px-4 py-2.5 text-sm text-white placeholder:text-white/30 outline-none focus:border-brand-teal-500 transition-colors resize-none"
              />
            </div>

            <motion.button
              type="submit"
              disabled={status !== 'idle'}
              whileHover={{ scale: status === 'idle' ? 1.02 : 1 }}
              whileTap={{ scale: status === 'idle' ? 0.98 : 1 }}
              transition={{ type: 'spring', stiffness: 400, damping: 20 }}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-pill bg-brand-teal-500 hover:bg-brand-teal-400 disabled:opacity-70 text-white text-sm font-medium px-6 py-3 transition-colors"
            >
              {status === 'idle' && (
                <>
                  Send message <Send className="h-4 w-4" />
                </>
              )}
              {status === 'sending' && (
                <>
                  Sending <Loader2 className="h-4 w-4 animate-spin" />
                </>
              )}
              {status === 'sent' && (
                <>
                  Sent <CheckCircle2 className="h-4 w-4" />
                </>
              )}
            </motion.button>
          </motion.form>
        </div>
      </Container>
    </section>
  );
}