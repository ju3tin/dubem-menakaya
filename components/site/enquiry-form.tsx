'use client'

import { useState } from 'react'
import { ArrowUpRight } from 'lucide-react'

export function EnquiryForm() {
  const [opened, setOpened] = useState(false)
  function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const data = new FormData(event.currentTarget)
    const subject = encodeURIComponent(`Conversation enquiry from ${data.get('name')}`)
    const body = encodeURIComponent(`Name: ${data.get('name')}\nEmail: ${data.get('email')}\nInterested in: ${data.get('interest')}\n\n${data.get('message')}`)
    window.location.href = `mailto:dmenakaya@gmail.com?subject=${subject}&body=${body}`
    setOpened(true)
  }
  return <form onSubmit={submit} className="enquiry-form">
    <div className="form-row"><label>Your name<input name="name" required autoComplete="name" placeholder="How should I address you?" /></label><label>Email address<input name="email" type="email" required autoComplete="email" placeholder="you@example.com" /></label></div>
    <label>What would you like to explore?<select name="interest" defaultValue=""><option value="" disabled>Select an area</option><option>Your Next Chapter</option><option>Founder Leadership</option><option>Organisations & Teams</option><option>Speaking & Facilitation</option><option>Something else</option></select></label>
    <label>Tell me a little about what is on your mind<textarea name="message" rows={4} required placeholder="There’s no perfect place to start. Just start here." /></label>
    <button className="button button-light" type="submit">Start a conversation <ArrowUpRight size={17} /></button>
    <p className="form-note" role="status">{opened ? 'Your email app should now open with your enquiry ready to send.' : 'This opens your email app with your enquiry ready to send.'}</p>
  </form>
}
