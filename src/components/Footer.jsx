import React from 'react'

export default function Footer(){
  return (
    <footer className="bg-slate-50 border-t mt-12">
      <div className="max-w-6xl mx-auto px-6 py-8 flex flex-col md:flex-row items-center justify-between gap-4">
        <div className="text-sm text-slate-600">© {new Date().getFullYear()} NexaAI. All rights reserved.</div>
        <div className="flex gap-4 items-center">
          <a href="#" className="text-slate-600 hover:text-indigo-600">Privacy</a>
          <a href="#" className="text-slate-600 hover:text-indigo-600">Terms</a>
          <a href="#contact" className="bg-indigo-600 text-white px-3 py-1 rounded-md text-sm">Contact</a>
        </div>
      </div>
    </footer>
  )
}
