import React from 'react'

const cards = [
  {title: 'Autonomous agents', desc: 'Create agents that monitor, triage, and act on your workflows automatically.'},
  {title: 'Easy integrations', desc: 'Connect to GitHub, Slack, webhooks and more with simple connectors.'},
  {title: 'Secure & Scalable', desc: 'Enterprise-grade security, role controls, and horizontal scaling.'}
]

export default function Features(){
  return (
    <section id="features" className="py-16">
      <div className="max-w-6xl mx-auto px-6">
        <h2 className="text-2xl font-bold text-slate-900 text-center">Powerful features</h2>
        <p className="text-center text-slate-600 mt-2">Everything you need to build AI-first workflows and keep human oversight.</p>
        <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-6">
          {cards.map((c) => (
            <div key={c.title} className="p-6 bg-white rounded-lg shadow hover:shadow-md">
              <h3 className="text-lg font-semibold text-slate-800">{c.title}</h3>
              <p className="mt-2 text-slate-600">{c.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
