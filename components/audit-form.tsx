'use client'

import React from "react"

import { useState } from 'react'
import { Send } from 'lucide-react'

export function AuditForm() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    company: '',
    service: '',
    message: '',
  })
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitStatus, setSubmitStatus] = useState<'idle' | 'success' | 'error'>('idle')

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target
    setFormData(prev => ({ ...prev, [name]: value }))
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)

    try {
      const response = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json',
        },
        body: JSON.stringify({
          access_key: 'a6e7f031-6e38-4fd3-8e01-9db439a064ff',
          subject: `Free Audit Request from ${formData.name}${formData.company ? ` - ${formData.company}` : ''}`,
          from_name: 'Magnefiq Audit Form',
          name: formData.name,
          email: formData.email,
          phone: formData.phone,
          company: formData.company,
          service: formData.service,
          message: formData.message,
        }),
      })

      const result = await response.json()

      if (result.success) {
        setSubmitStatus('success')
        setFormData({ name: '', email: '', phone: '', company: '', service: '', message: '' })
        setTimeout(() => setSubmitStatus('idle'), 5000)
      } else {
        throw new Error(result.message || 'Submission failed')
      }
    } catch (error) {
      console.error('Submission error:', error)
      setSubmitStatus('error')
      setTimeout(() => setSubmitStatus('idle'), 3000)
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div>
          <label htmlFor="name" className="block text-sm font-semibold mb-2">
            Your Name
          </label>
          <input
            type="text"
            id="name"
            name="name"
            value={formData.name}
            onChange={handleChange}
            required
            className="w-full px-4 py-3 bg-background rounded-lg border border-border focus:border-accent focus:outline-none text-foreground placeholder-muted-foreground transition-colors"
            placeholder="John Doe"
          />
        </div>
        <div>
          <label htmlFor="email" className="block text-sm font-semibold mb-2">
            Email Address
          </label>
          <input
            type="email"
            id="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            required
            className="w-full px-4 py-3 bg-background rounded-lg border border-border focus:border-accent focus:outline-none text-foreground placeholder-muted-foreground transition-colors"
            placeholder="john@example.com"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div>
          <label htmlFor="phone" className="block text-sm font-semibold mb-2">
            Phone Number
          </label>
          <input
            type="tel"
            id="phone"
            name="phone"
            value={formData.phone}
            onChange={handleChange}
            className="w-full px-4 py-3 bg-background rounded-lg border border-border focus:border-accent focus:outline-none text-foreground placeholder-muted-foreground transition-colors"
            placeholder="+91-9876543210"
          />
        </div>
        <div>
          <label htmlFor="company" className="block text-sm font-semibold mb-2">
            Company Name
          </label>
          <input
            type="text"
            id="company"
            name="company"
            value={formData.company}
            onChange={handleChange}
            className="w-full px-4 py-3 bg-background rounded-lg border border-border focus:border-accent focus:outline-none text-foreground placeholder-muted-foreground transition-colors"
            placeholder="Your Company"
          />
        </div>
      </div>

      <div>
        <label htmlFor="service" className="block text-sm font-semibold mb-2">
          Service Interested In
        </label>
        <select
          id="service"
          name="service"
          value={formData.service}
          onChange={handleChange}
          className="w-full px-4 py-3 bg-background rounded-lg border border-border focus:border-accent focus:outline-none text-foreground transition-colors"
        >
          <option value="">Select a service</option>
          <option value="seo">SEO & Local SEO</option>
          <option value="social-media">Social Media Marketing</option>
          <option value="google-ads">Google Ads & PPC</option>
          <option value="web-design">Website Design & Development</option>
          <option value="branding">Branding & Content</option>
          <option value="automation">Marketing Automation</option>
          <option value="other">Other / Consultation</option>
        </select>
      </div>

      <div>
        <label htmlFor="message" className="block text-sm font-semibold mb-2">
          Message
        </label>
        <textarea
          id="message"
          name="message"
          value={formData.message}
          onChange={handleChange}
          required
          rows={5}
          className="w-full px-4 py-3 bg-background rounded-lg border border-border focus:border-accent focus:outline-none text-foreground placeholder-muted-foreground transition-colors resize-none"
          placeholder="Tell us about your project or goals..."
        />
      </div>

      {/* Status Messages */}
      {submitStatus === 'success' && (
        <div className="p-4 bg-green-500/10 border border-green-500/20 rounded-lg text-green-400">
          <p className="font-semibold">Thank you! Your audit request has been submitted successfully.</p>
          <p className="text-sm">We'll review your information and get back to you within 3-5 business days with your comprehensive audit report.</p>
        </div>
      )}

      {submitStatus === 'error' && (
        <div className="p-4 bg-red-500/10 border border-red-500/20 rounded-lg text-red-400">
          <p className="font-semibold">Something went wrong. Please try again.</p>
        </div>
      )}

      <button
        type="submit"
        disabled={isSubmitting}
        className="w-full px-8 py-3 bg-accent text-accent-foreground rounded-lg font-semibold hover:shadow-lg hover:shadow-accent/40 transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
      >
        {isSubmitting ? (
          <>
            <span className="animate-spin">⏳</span>
            Submitting...
          </>
        ) : (
          <>
            <Send size={18} />
            Request Free Audit
          </>
        )}
      </button>

      <p className="text-xs text-muted-foreground text-center">
        By submitting, you agree to our privacy policy. We'll never spam you.
      </p>
    </form>
  )
}
