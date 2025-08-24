'use client'
import { useState } from 'react'

export function ContactForm() {
  const [status, setStatus] = useState<'idle'|'sending'|'sent'|'error'>('idle')

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    setStatus('sending')

    const form = e.currentTarget
    const data = {
      name: (form.elements.namedItem('name') as HTMLInputElement).value,
      email: (form.elements.namedItem('email') as HTMLInputElement).value,
      message: (form.elements.namedItem('message') as HTMLTextAreaElement).value,
    }

    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data)
      })
      if (!res.ok) throw new Error('Failed')
      setStatus('sent')
      form.reset()
    } catch (e) {
      setStatus('error')
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div>
        <label className="label">Name</label>
        <input name="name" required className="input" placeholder="Your name" />
      </div>
      <div>
        <label className="label">Email</label>
        <input name="email" type="email" required className="input" placeholder="you@example.com" />
      </div>
      <div>
        <label className="label">Message</label>
        <textarea name="message" required className="input h-28" placeholder="How can we help?" />
      </div>
      <button className="btn-primary" disabled={status==='sending'}>
        {status==='sending' ? 'Sending...' : 'Send message'}
      </button>
      {status==='sent' && <p className="text-sm text-green-700">Thanks! We received your message.</p>}
      {status==='error' && <p className="text-sm text-red-700">Something went wrong. Please try again.</p>}
    </form>
  )
}
