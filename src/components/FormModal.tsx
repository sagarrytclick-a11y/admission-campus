'use client'

import React, { useEffect } from 'react'
import { useFormModal } from '@/context/FormModalContext'
import { X, Send, User, Mail, Phone, MapPin, CheckCircle2, AlertCircle, GraduationCap, ShieldCheck } from 'lucide-react'

export const FormModal: React.FC = () => {
  const { isOpen, closeModal, formData, updateFormData, resetForm } = useFormModal()
  const [isSubmitting, setIsSubmitting] = React.useState(false)
  const [submitStatus, setSubmitStatus] = React.useState<'idle' | 'success' | 'error'>('idle')

  useEffect(() => {
    if (!isOpen) return
    const prev = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      document.body.style.overflow = prev
    }
  }, [isOpen])

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)
    setSubmitStatus('idle')

    try {
      const response = await fetch('/api/send', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      })

      if (response.ok) {
        setSubmitStatus('success')
        setTimeout(() => {
          resetForm()
          closeModal()
          setSubmitStatus('idle')
        }, 2000)
      } else {
        throw new Error('Failed')
      }
    } catch {
      setSubmitStatus('error')
    } finally {
      setIsSubmitting(false)
    }
  }

  const handleClose = () => {
    resetForm()
    setSubmitStatus('idle')
    closeModal()
  }

  if (!isOpen) return null

  const fields = [
    { id: 'name' as const, label: 'Full Name', type: 'text', icon: User, placeholder: 'Enter your name', autoComplete: 'name' },
    { id: 'email' as const, label: 'Email Address', type: 'email', icon: Mail, placeholder: 'email@example.com', autoComplete: 'email' },
    { id: 'number' as const, label: 'Contact Number', type: 'tel', icon: Phone, placeholder: '+91 XXXXX XXXXX', autoComplete: 'tel' },
    { id: 'city' as const, label: 'Current City', type: 'text', icon: MapPin, placeholder: 'e.g. Mumbai', autoComplete: 'address-level2' },
  ]

  return (
    <div
      className="fixed inset-0 z-[1100] flex items-center justify-center p-2 sm:p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="form-modal-title"
    >
      {/* Backdrop */}
      <button
        type="button"
        aria-label="Close modal"
        className="absolute inset-0 bg-slate-950/60 backdrop-blur-sm animate-in fade-in duration-200"
        onClick={handleClose}
      />

      <form
        onSubmit={handleSubmit}
        className="relative z-10 flex w-full max-w-[calc(100vw-1rem)] max-h-[min(92dvh,640px)] flex-col overflow-hidden rounded-2xl bg-white shadow-[0_24px_70px_-24px_rgba(15,23,42,0.55)] ring-1 ring-slate-900/5 animate-in fade-in zoom-in-95 slide-in-from-bottom-4 duration-300 sm:max-w-md"
      >
        {/* Header */}
        <div className="relative shrink-0 overflow-hidden border-b border-white/10 bg-linear-to-br from-[#0066F5] to-[#0047B3] px-4 py-3.5 text-white sm:px-5 sm:py-4">
          <div className="pointer-events-none absolute -right-6 -top-8 h-24 w-24 rounded-full bg-[#FACC15]/20 blur-2xl" />
          <div className="pointer-events-none absolute -bottom-10 left-8 h-24 w-24 rounded-full bg-white/10 blur-2xl" />
          <div className="relative flex items-start justify-between gap-3">
            <div className="flex min-w-0 items-center gap-2.5">
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-white/15 ring-1 ring-white/20">
                <GraduationCap size={18} />
              </span>
              <div className="min-w-0">
                <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-[#FACC15]">
                  Free Consultation
                </p>
                <h2 id="form-modal-title" className="truncate text-lg font-bold leading-tight tracking-tight sm:text-xl">
                  Get in Touch
                </h2>
              </div>
            </div>
            <button
              type="button"
              onClick={handleClose}
              className="shrink-0 rounded-lg p-1.5 text-white/80 transition-colors hover:bg-white/15 hover:text-white"
              aria-label="Close"
            >
              <X size={18} />
            </button>
          </div>
        </div>

        {/* Scrollable fields */}
        <div className="min-h-0 flex-1 space-y-3 overflow-y-auto overscroll-contain px-4 py-4 sm:px-5">
          <div className="grid grid-cols-1 gap-3">
            {fields.map((field) => (
              <div key={field.id} className="group">
                <label
                  htmlFor={`modal-${field.id}`}
                  className="mb-1 block text-[10px] font-bold uppercase tracking-wider text-slate-500"
                >
                  {field.label}
                </label>
                <div className="relative">
                  <div className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 transition-colors group-focus-within:text-[#0066F5]">
                    <field.icon size={15} />
                  </div>
                  <input
                    id={`modal-${field.id}`}
                    type={field.type}
                    required
                    autoComplete={field.autoComplete}
                    inputMode={field.type === 'tel' ? 'tel' : field.type === 'email' ? 'email' : 'text'}
                    value={formData[field.id]}
                    onChange={(e) => updateFormData({ [field.id]: e.target.value })}
                    className="w-full rounded-lg border border-slate-200 bg-slate-50 py-2.5 pl-9 pr-3 text-sm font-medium text-slate-800 outline-none transition-all placeholder:text-slate-400 hover:border-slate-300 focus:border-[#0066F5] focus:bg-white focus:ring-4 focus:ring-[#0066F5]/10"
                    placeholder={field.placeholder}
                  />
                </div>
              </div>
            ))}

            <div className="group">
              <label
                htmlFor="modal-course"
                className="mb-1 block text-[10px] font-bold uppercase tracking-wider text-slate-500"
              >
                Course you&apos;re looking for
              </label>
              <div className="relative">
                <select
                  id="modal-course"
                  value={formData.course_category}
                  onChange={(e) => updateFormData({ course_category: e.target.value })}
                  className="w-full appearance-none rounded-lg border border-slate-200 bg-slate-50 py-2.5 pl-3 pr-9 text-sm font-medium text-slate-800 outline-none transition-all hover:border-slate-300 focus:border-[#0066F5] focus:bg-white focus:ring-4 focus:ring-[#0066F5]/10"
                >
                  <option value="">Select a course category</option>
                  <option value="Medical">Medical</option>
                  <option value="Management">Management</option>
                  <option value="Law">Law</option>
                  <option value="Design">Design</option>
                  <option value="Engineering">Engineering</option>
                  <option value="Online MBA">Online MBA</option>
                </select>
                <div className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-slate-400">
                  <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                  </svg>
                </div>
              </div>
            </div>
          </div>

          {submitStatus === 'success' && (
            <div className="flex items-center gap-2 rounded-lg border border-emerald-200 bg-emerald-50 p-3 text-emerald-700">
              <CheckCircle2 size={16} className="shrink-0" />
              <p className="text-xs font-semibold">Request received! We&apos;ll contact you soon.</p>
            </div>
          )}

          {submitStatus === 'error' && (
            <div className="flex items-center gap-2 rounded-lg border border-red-200 bg-red-50 p-3 text-red-700">
              <AlertCircle size={16} className="shrink-0" />
              <p className="text-xs font-semibold">Something went wrong. Please try again.</p>
            </div>
          )}
        </div>

        {/* Actions */}
        <div className="shrink-0 border-t border-slate-100 bg-slate-50/80 px-4 pb-3 pt-3 sm:px-5 sm:pb-4">
          <div className="flex gap-2.5">
            <button
              type="button"
              onClick={handleClose}
              className="flex-1 rounded-lg bg-white py-2.5 text-xs font-semibold text-slate-600 ring-1 ring-slate-200 transition-all hover:bg-slate-100 hover:text-slate-800 active:scale-[0.98] sm:text-sm"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={isSubmitting}
              className="flex flex-[1.6] items-center justify-center gap-2 rounded-lg bg-linear-to-r from-[#0066F5] to-[#0047B3] py-2.5 text-xs font-bold text-white shadow-lg shadow-[#0066F5]/25 transition-all hover:shadow-xl hover:shadow-[#0066F5]/30 active:scale-[0.98] disabled:opacity-60 disabled:active:scale-100 sm:text-sm"
            >
              {isSubmitting ? (
                <div className="h-4 w-4 animate-spin rounded-full border-2 border-white/30 border-t-white" />
              ) : (
                <>
                  <Send size={14} />
                  <span>Submit</span>
                </>
              )}
            </button>
          </div>
          <p className="mt-2.5 flex items-center justify-center gap-1.5 text-center text-[10px] font-medium text-slate-400">
            <ShieldCheck size={12} /> Privacy protected · Secure submission
          </p>
        </div>
      </form>
    </div>
  )
}
