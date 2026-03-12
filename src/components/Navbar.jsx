import React from 'react'

export default function Navbar(){
  return (
    <header className="bg-white shadow">
      <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="text-2xl font-bold text-indigo-600">NexaAI</div>
          <div className="text-sm text-slate-500">Intelligent automation</div>
        </div>
        <nav className="space-x-6 hidden md:block">
          <a href="#features" className="text-slate-700 hover:text-indigo-600">Features</a>
          <a href="#pricing" className="text-slate-700 hover:text-indigo-600">Pricing</a>
          <a href="#contact" className="text-slate-700 hover:text-indigo-600">Contact</a>
        </nav>
        <div>
          <a href="#" className="inline-block bg-indigo-600 text-white px-4 py-2 rounded-md text-sm hover:bg-indigo-500">Get started</a>
        </div>
      </div>
    </header>
  )
}
