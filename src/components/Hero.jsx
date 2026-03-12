import React from 'react'

export default function Hero(){
  return (
    <section className="bg-gradient-to-b from-indigo-50 to-white">
      <div className="max-w-6xl mx-auto px-6 py-20 text-center">
        <h1 className="text-4xl md:text-5xl font-extrabold text-slate-900">NexaAI — Build smarter workflows</h1>
        <p className="mt-4 text-lg text-slate-600 max-w-2xl mx-auto">Autonomous agents and integrations that let your team focus on strategic work. Ship features faster with AI-assisted automation.</p>
        <div className="mt-8 flex justify-center gap-4">
          <a href="#" className="px-6 py-3 bg-indigo-600 text-white rounded-md font-semibold hover:bg-indigo-500">Get started — it's free</a>
          <a href="#features" className="px-6 py-3 border border-slate-200 rounded-md text-slate-700 hover:bg-slate-50">Learn more</a>
        </div>
        <div className="mt-12">
          <div className="inline-flex gap-6 bg-white/60 backdrop-blur rounded-md p-4 shadow">
            <div className="text-sm text-slate-700"><strong>Launch time:</strong> Minutes</div>
            <div className="text-sm text-slate-700"><strong>Integrations:</strong> Slack, GitHub, Webhooks</div>
            <div className="text-sm text-slate-700"><strong>Scale:</strong> Teams of any size</div>
          </div>
        </div>
      </div>
    </section>
  )
}
