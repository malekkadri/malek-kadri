'use client'

import type { FormEvent } from 'react'
import { ArrowUpRight } from 'lucide-react'
import { site } from '@/lib/site'

const projectTypes = ['Web application', 'ERP / CRM', 'E-commerce', 'API / integration', 'Automation', 'Cloud / DevOps', 'Existing application', 'Other']

export function ContactForm() {
  function openEmail(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const data = new FormData(event.currentTarget)
    const value = (name: string) => String(data.get(name) ?? '').trim()
    const subject = `Project inquiry — ${value('projectType')}`
    const body = [`Name: ${value('name')}`, `Email: ${value('email')}`, `Company / Organization: ${value('company') || 'Not provided'}`, `Project type: ${value('projectType')}`, `Budget range: ${value('budget') || 'Not provided'}`, '', 'Project context:', value('message')].join('\n')
    window.location.href = `mailto:${site.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`
  }

  return <form className="inquiry-form" onSubmit={openEmail}>
    <div className="field-row"><label>Name<input name="name" autoComplete="name" required /></label><label>Email<input name="email" type="email" autoComplete="email" required /></label></div>
    <label>Company / Organization<input name="company" autoComplete="organization" /></label>
    <div className="field-row"><label>Project type<select name="projectType" required defaultValue=""><option value="" disabled>Select a project type</option>{projectTypes.map((type) => <option key={type}>{type}</option>)}</select></label><label>Budget range <span>Optional</span><input name="budget" placeholder="Your working range" /></label></div>
    <label>Message<textarea name="message" rows={7} required placeholder="What are you building or improving? Include the workflow, users, existing systems, and current constraints where relevant." /></label>
    <div className="form-submit"><p>This opens a prepared email in your email application. No information is sent by this website.</p><button className="button button-primary" type="submit">Prepare project email <ArrowUpRight aria-hidden="true" /></button></div>
  </form>
}
