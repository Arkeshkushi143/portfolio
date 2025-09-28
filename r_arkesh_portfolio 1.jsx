// R_Arkesh_Portfolio.jsx
// Single-file React component (TailwindCSS + Framer Motion)
// Usage notes:
// 1) Add this file into a React app (Create React App / Vite). TailwindCSS must be configured in the project.
// 2) Ensure Framer Motion is installed: `npm i framer-motion`
// 3) Place your image in `public/images/arkesh.jpg` or adjust the import path below.
// 4) Run the app and this component will render a dynamic portfolio landing page.

import React from 'react'
import { motion } from 'framer-motion'

// If you placed the image in public/images, use this path (works with CRA or Vite's public folder)
const PROFILE_IMG = '/images/arkesh.jpg' // => copy /mnt/data/WhatsApp Image 2025-09-16 at 22.15.22_62bc9250.jpg to public/images/arkesh.jpg

export default function RArkeshPortfolio() {
  const services = [
    {
      title: 'Data Analytics',
      desc: 'Sales & customer analytics, dashboards, KPI tracking and actionable insights to grow revenue.',
      badge: 'Python / SQL / Excel / Looker',
    },
    {
      title: 'Meta & Google Ads',
      desc: 'Campaign strategy, conversion tracking, ROAS optimizations and A/B testing based on sales data.',
      badge: 'Meta / Google Ads / GTM',
    },
    {
      title: 'Dynamic Web Design',
      desc: 'Responsive, conversion-focused sites with analytics wiring and lightweight performance-first code.',
      badge: 'React / Next.js / Tailwind',
    },
  ]

  const caseStudies = [
    {
      name: 'Local Retailer — +42% Sales',
      summary: 'Combined ad optimization and product analytics to increase sales and reduce CPL by 31%.',
    },
    {
      name: 'D2C Apparel — ROAS 6.2x',
      summary: 'Scaled Meta campaigns with creative testing and funnel analytics to improve ROAS.',
    },
    {
      name: 'Service Business — Website Revamp',
      summary: 'Built dynamic site, integrated booking analytics and reduced bounce by 28%.',
    },
  ]

  return (
    <div className="min-h-screen bg-gradient-to-b from-white via-gray-50 to-gray-100 text-gray-800">
      <header className="max-w-6xl mx-auto px-6 py-8 flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-semibold">R. Arkesh</h1>
          <p className="text-sm text-gray-600">Digital Marketer — Data Analytics · Meta & Google Ads · Dynamic Web Design</p>
        </div>
        <nav className="space-x-4 hidden md:block">
          <a href="#services" className="text-sm hover:underline">Services</a>
          <a href="#work" className="text-sm hover:underline">Case Studies</a>
          <a href="#contact" className="text-sm hover:underline">Contact</a>
        </nav>
      </header>

      <main className="max-w-6xl mx-auto px-6 py-8 grid grid-cols-1 md:grid-cols-3 gap-8 items-center">
        <section className="md:col-span-2">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            className="bg-white p-8 rounded-2xl shadow-md"
          >
            <div className="flex flex-col md:flex-row items-center gap-6">
              <img src={PROFILE_IMG} alt="R. Arkesh" className="w-40 h-40 object-cover rounded-lg border" />

              <div>
                <h2 className="text-3xl font-bold">R. Arkesh</h2>
                <p className="mt-1 text-gray-600">Digital Marketer · Data-driven growth for businesses</p>

                <div className="mt-4 flex flex-wrap gap-3">
                  <a href="tel:+918675923827" className="px-4 py-2 bg-indigo-600 text-white rounded-md text-sm">Call: 8675923827</a>
                  <a href="mailto:brandliftconsulting01@gmail.com" className="px-4 py-2 border rounded-md text-sm">Email Me</a>
                  <a href="#contact" className="px-4 py-2 border rounded-md text-sm">Work With Me</a>
                </div>

                <div className="mt-4 text-sm text-gray-600">
                  <strong>What I do:</strong>
                  <ul className="list-disc ml-5 mt-2">
                    <li>Data analytics to uncover revenue opportunities</li>
                    <li>Meta & Google Ads management focused on sales</li>
                    <li>Fast, dynamic websites that convert visitors to customers</li>
                  </ul>
                </div>
              </div>
            </div>

            <div className="mt-6 grid grid-cols-1 sm:grid-cols-3 gap-4">
              {services.map((s) => (
                <div key={s.title} className="p-4 border rounded-lg">
                  <h3 className="font-semibold">{s.title}</h3>
                  <p className="text-sm text-gray-600 mt-2">{s.desc}</p>
                  <div className="mt-3 text-xs text-gray-500">{s.badge}</div>
                </div>
              ))}
            </div>
          </motion.div>

          <section id="work" className="mt-8">
            <h3 className="text-xl font-semibold mb-4">Case Studies</h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {caseStudies.map((c) => (
                <motion.article key={c.name} whileHover={{ y: -6 }} className="bg-white p-4 rounded-xl shadow-sm border">
                  <h4 className="font-semibold">{c.name}</h4>
                  <p className="text-sm text-gray-600 mt-2">{c.summary}</p>
                  <div className="mt-3 text-xs text-gray-500">Role: Strategy · Analytics · Ads</div>
                </motion.article>
              ))}
            </div>
          </section>
        </section>

        <aside className="md:col-span-1">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className="sticky top-24 bg-white p-6 rounded-xl shadow-md border">
            <h4 className="font-semibold">Quick Contact</h4>
            <p className="text-sm text-gray-600 mt-2">Call or email to schedule a free 15-min discovery call.</p>

            <div className="mt-4 space-y-3">
              <a className="block w-full text-center px-4 py-2 bg-indigo-600 text-white rounded-md" href="tel:+918675923827">Call 8675923827</a>
              <a className="block w-full text-center px-4 py-2 border rounded-md" href="mailto:brandliftconsulting01@gmail.com">Mail: brandliftconsulting01@gmail.com</a>
            </div>

            <div className="mt-5">
              <h5 className="text-sm font-semibold">Mini Dashboard</h5>
              <p className="text-xs text-gray-500">Example: Sales trend (mock)</p>
              <svg viewBox="0 0 100 40" className="w-full mt-2 h-20">
                <polyline fill="none" stroke="#4F46E5" strokeWidth="3" points="0,30 20,18 40,10 60,12 80,7 100,4" />
              </svg>
            </div>

            <div className="mt-4 text-xs text-gray-500">Available for freelance and consulting. Based in India.</div>
          </motion.div>

          <motion.div initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} className="mt-6 bg-white p-4 rounded-xl shadow-sm border">
            <h5 className="font-semibold">Services Breakdown</h5>
            <ul className="mt-3 text-sm text-gray-600 space-y-2">
              <li>Campaign audit & roadmap</li>
              <li>UTM & conversion tracking setup</li>
              <li>Weekly performance reports</li>
              <li>Landing page & funnel optimization</li>
            </ul>
          </motion.div>
        </aside>
      </main>

      <footer id="contact" className="mt-10 bg-white border-t">
        <div className="max-w-6xl mx-auto px-6 py-10 flex flex-col md:flex-row items-start justify-between gap-6">
          <div>
            <h4 className="font-semibold">Get in touch</h4>
            <p className="text-sm text-gray-600 mt-2">Call: <a href="tel:+918675923827" className="font-medium">8675923827</a> · Email: <a href="mailto:brandliftconsulting01@gmail.com" className="font-medium">brandliftconsulting01@gmail.com</a></p>

            <p className="text-xs text-gray-500 mt-4">© {new Date().getFullYear()} R. Arkesh — BrandLift Consulting</p>
          </div>

          <div className="w-full md:w-1/2">
            <form className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <input name="name" placeholder="Your name" className="p-2 border rounded-md" />
              <input name="email" placeholder="Your email" className="p-2 border rounded-md" />
              <textarea name="message" placeholder="Message" className="p-2 border rounded-md col-span-1 sm:col-span-2" rows={4} />
              <button type="submit" className="col-span-1 sm:col-span-2 px-4 py-2 bg-indigo-600 text-white rounded-md">Send message</button>
            </form>
            <p className="text-xs text-gray-500 mt-2">(The form is a UI placeholder — connect to your backend / Formspree / Netlify forms.)</p>
          </div>
        </div>
      </footer>
    </div>
  )
}
