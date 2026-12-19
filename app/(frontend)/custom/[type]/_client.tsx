'use client'

import { useCallback, useEffect, useMemo, useRef, useState, Suspense } from 'react'
import { useRouter, useSearchParams } from 'next/navigation'
import { motion, AnimatePresence } from 'framer-motion'
import {
  CheckCircle2, Upload, ArrowRight, ArrowLeft, Sparkles, Diamond, HelpCircle, Type, Leaf, FlaskConical, DollarSign, CalendarCheck,
} from 'lucide-react'
import { isCalendlyConfigured } from '@/lib/calendly'
import CalendlyScheduler from '@/components/scheduling/CalendlyScheduler'
import {
  pieceTypeOptions, typeConfig, styleIcons, sizeConfig, stoneOptions, stoneShapeOptions,
  metalSwatches, goldColorOptions, budgetOptions, timelineOptions,
} from '@/lib/bespoke/config'

// ---------------------------------------------------------------------------
// Floating diamond icons (matches homepage hero)
// ---------------------------------------------------------------------------

// ---------------------------------------------------------------------------
// Review row
// ---------------------------------------------------------------------------

function ReviewRow({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex justify-between border-b border-white/10 pb-2">
      <span className="font-medium text-gold text-sm">{label}:</span>
      <span className="text-white text-sm">{value}</span>
    </div>
  )
}

// ---------------------------------------------------------------------------
// Step type
// ---------------------------------------------------------------------------

type StepId =
  | 'contact' | 'budget' | 'pieceType' | 'style' | 'metal'
  | 'goldColor' | 'stones' | 'stoneShape' | 'diamondType' | 'photos'
  | 'size' | 'timeline' | 'notes' | 'review'

// ---------------------------------------------------------------------------
// Router — landing page for specific types, portal form for /custom/general
// ---------------------------------------------------------------------------

/**
 * /custom-form — the inquiry form. The bespoke landing pages that used to be
 * rendered from this client component are now server components
 * (components/service/ServiceLanding.tsx), so this file only carries the form.
 */
export default function CustomFormClient() {
  return <PortalForm />
}

/**
 * Reads the address-bar query (?type=…&style=…) and reports it to the form.
 *
 * useSearchParams() opts whatever renders it out of the server HTML. Keeping
 * it in this tiny component, inside its own Suspense boundary, means the form
 * itself (the H1 and the first step) is still prerendered, and the choices in
 * the link are applied as soon as the page is interactive.
 */
function QueryReader({ onChange }: { onChange: (qs: string) => void }) {
  const sp = useSearchParams()
  const qs = sp?.toString() ?? ''
  useEffect(() => {
    onChange(qs)
  }, [qs, onChange])
  return null
}

// ---------------------------------------------------------------------------
// Portal form (only for /custom/general — Start Your Journey)
// ---------------------------------------------------------------------------

function PortalForm() {
  const router = useRouter()
  const [qs, setQs] = useState('')
  const onQuery = useCallback((next: string) => setQs(next), [])
  const searchParams = useMemo(() => new URLSearchParams(qs), [qs])
  const typeParam = searchParams?.get('type') || ''
  const isDirectType = typeParam in typeConfig
  const urlType = isDirectType ? typeParam : 'general'

  // Choices made in a service page's "design brief" arrive as query params.
  // Only values that exist in this piece type's own option lists are used.
  const cfgForType = isDirectType ? typeConfig[urlType] : null
  const pStyle = searchParams?.get('style') || ''
  const pMetal = searchParams?.get('metal') || ''
  const pGold = searchParams?.get('goldColor') || ''
  const pStones = (searchParams?.get('stones') || '').split(',').map((x) => x.trim()).filter(Boolean)
  const initStyle = cfgForType && cfgForType.styles.includes(pStyle) ? pStyle : ''
  const initMetal = cfgForType && cfgForType.metals.includes(pMetal) ? pMetal : ''
  const initGold = goldColorOptions.some((g) => g.label === pGold) ? pGold : ''
  const initStones = urlType !== 'grillz' ? pStones.filter((x) => stoneOptions.some((o) => o.name === x)) : []

  const [formData, setFormData] = useState({
    pieceType: isDirectType ? urlType : '',
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    budget: '',
    style: initStyle,
    metalType: initMetal,
    goldColor: initGold,
    stonePreferences: initStones as string[],
    stoneShape: '',
    diamondType: '',
    size: '',
    timeline: '',
    notes: '',
    inspirationImages: [] as string[],
    inspirationImageUrls: [] as { url: string; filename: string }[],
  })
  // The query arrives just after the first render (see QueryReader), so the
  // choices it carries are applied here rather than in the initial state.
  const appliedQs = useRef<string | null>(null)
  useEffect(() => {
    if (appliedQs.current === qs) return
    appliedQs.current = qs
    if (!qs) return
    setFormData((prev) => ({
      ...prev,
      pieceType: isDirectType ? urlType : prev.pieceType,
      style: initStyle || prev.style,
      metalType: initMetal || prev.metalType,
      goldColor: initGold || prev.goldColor,
      stonePreferences: initStones.length ? initStones : prev.stonePreferences,
    }))
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [qs])

  const [currentStep, setCurrentStep] = useState<StepId>('contact')
  const [submitted, setSubmitted] = useState(false)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [uploading, setUploading] = useState(false)
  const [submitError, setSubmitError] = useState('')
  const [contactErrors, setContactErrors] = useState<{ firstName?: string; lastName?: string; email?: string }>({})
  const [direction, setDirection] = useState<1 | -1>(1)
  // Scheduling step shown after submit: the API's order number (falling back
  // to the inquiry id) travels to Calendly as utm_content so a booking can be
  // matched back to this inquiry; consultationBooked flips when the embed
  // reports calendly.event_scheduled.
  const [inquiryRef, setInquiryRef] = useState('')
  const [consultationBooked, setConsultationBooked] = useState(false)

  // Derived
  const activeType = formData.pieceType || ''
  const config = typeConfig[activeType] || null
  const activeSizeConfig = sizeConfig[activeType] || sizeConfig['other']
  const pieceTypeLabel = pieceTypeOptions.find(p => p.value === formData.pieceType)?.label || formData.pieceType

  // ---------------------------------------------------------------------------
  // Build dynamic step sequence
  // ---------------------------------------------------------------------------

  const getSteps = (): StepId[] => {
    const s: StepId[] = ['contact', 'budget']
    if (!isDirectType) s.push('pieceType')

    if (formData.pieceType) {
      const pt = formData.pieceType
      const cfg = typeConfig[pt]
      if (pt !== 'other' && cfg && cfg.styles.length > 0) s.push('style')
      s.push('metal')
      if (formData.metalType.includes('Gold')) s.push('goldColor')
      if (pt !== 'grillz') s.push('stones')
      if (formData.stonePreferences.length > 0 && !formData.stonePreferences.every(sp => sp === 'None')) s.push('stoneShape')
      if (formData.stonePreferences.includes('Diamond')) s.push('diamondType')
      s.push('photos', 'size', 'timeline', 'notes', 'review')
    }
    return s
  }

  const steps = getSteps()
  const idx = steps.indexOf(currentStep)
  const isFirst = idx === 0
  const isLast = idx === steps.length - 1
  const progress = steps.length > 1 ? (idx / (steps.length - 1)) * 100 : 0

  // ---------------------------------------------------------------------------
  // Navigation
  // ---------------------------------------------------------------------------

  const validateContact = () => {
    const errs: { firstName?: string; lastName?: string; email?: string } = {}
    if (!formData.firstName.trim()) errs.firstName = 'Please enter your first name'
    if (!formData.lastName.trim()) errs.lastName = 'Please enter your last name'
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email.trim())) errs.email = 'Please enter a valid email address'
    setContactErrors(errs)
    return Object.keys(errs).length === 0
  }

  const goNext = () => {
    if (currentStep === 'contact' && !validateContact()) return
    const s = getSteps()
    const i = s.indexOf(currentStep)
    if (i < s.length - 1) { setDirection(1); setCurrentStep(s[i + 1]) }
  }

  const goBack = () => {
    const s = getSteps()
    const i = s.indexOf(currentStep)
    if (i > 0) { setDirection(-1); setCurrentStep(s[i - 1]) }
  }

  // ---------------------------------------------------------------------------
  // Handlers
  // ---------------------------------------------------------------------------

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target
    setFormData(prev => ({ ...prev, [name]: value }))
  }

  const selectPieceType = (pieceType: string) => {
    setFormData(prev => ({
      ...prev, pieceType, style: '', metalType: '', goldColor: '',
      stonePreferences: [], stoneShape: '', diamondType: '', size: '',
    }))
    setTimeout(() => {
      setDirection(1)
      const cfg = typeConfig[pieceType]
      const hasStyles = pieceType !== 'other' && cfg && cfg.styles.length > 0
      setCurrentStep(hasStyles ? 'style' : 'metal')
    }, 300)
  }

  const selectMetal = (metal: string) => {
    setFormData(prev => ({
      ...prev, metalType: metal,
      goldColor: metal.includes('Gold') ? prev.goldColor : '',
    }))
    setTimeout(() => {
      setDirection(1)
      if (metal.includes('Gold')) {
        setCurrentStep('goldColor')
      } else {
        setCurrentStep(formData.pieceType !== 'grillz' ? 'stones' : 'photos')
      }
    }, 300)
  }

  const selectGoldColor = (color: string) => {
    setFormData(prev => ({ ...prev, goldColor: color }))
    setTimeout(() => {
      setDirection(1)
      setCurrentStep(formData.pieceType !== 'grillz' ? 'stones' : 'photos')
    }, 300)
  }

  const toggleStone = (stone: string) => {
    setFormData(prev => {
      const has = prev.stonePreferences.includes(stone)
      const stones = has ? prev.stonePreferences.filter(s => s !== stone) : [...prev.stonePreferences, stone]
      return { ...prev, stonePreferences: stones, diamondType: stones.includes('Diamond') ? prev.diamondType : '' }
    })
  }

  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files || [])
    if (files.length === 0) return
    setUploading(true)

    try {
      const fd = new FormData()
      files.forEach(f => fd.append('files', f))

      const res = await fetch('/api/inquiries/upload', { method: 'POST', body: fd })
      const data = await res.json()

      if (data.success && data.images) {
        setFormData(prev => ({
          ...prev,
          inspirationImages: [...prev.inspirationImages, ...data.images.map((img: { filename: string }) => img.filename)],
          inspirationImageUrls: [...prev.inspirationImageUrls, ...data.images],
        }))
      } else {
        setFormData(prev => ({ ...prev, inspirationImages: [...prev.inspirationImages, ...files.map(f => f.name)] }))
      }
    } catch {
      setFormData(prev => ({ ...prev, inspirationImages: [...prev.inspirationImages, ...files.map(f => f.name)] }))
    }

    setUploading(false)
  }

  const handleSubmit = async () => {
    if (isSubmitting) return
    setIsSubmitting(true)
    try {
      const baseUrl = typeof window !== 'undefined' ? window.location.origin : ''
      const response = await fetch(`${baseUrl}/api/inquiries`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...formData,
          type: formData.pieceType || 'general',
          name: `${formData.firstName} ${formData.lastName}`.trim(),
          jewelryCategory: formData.pieceType || 'general',
          inspirationNames: formData.inspirationImages.join(', '),
          inspirationImageUrls: formData.inspirationImageUrls,
        }),
      })
      if (response.ok) {
        const data = await response.json().catch(() => null)
        setInquiryRef(data?.orderNo || data?.id || '')
        setSubmitted(true)
      } else {
        setIsSubmitting(false)
        setSubmitError('We couldn’t send your request. Please try again, or call us at (647) 562-4340.')
      }
    } catch (error) {
      setIsSubmitting(false)
      console.error('Error submitting inquiry:', error)
      setSubmitError('We couldn’t send your request. Please try again, or call us at (647) 562-4340.')
    }
  }

  // ---------------------------------------------------------------------------
  // Styles
  // ---------------------------------------------------------------------------

  const cardBase = 'flex flex-col items-center justify-center rounded-xl border-2 transition-all cursor-pointer'
  const cardSelected = 'bg-gold/[0.12] border-gold shadow-[0_0_0_1px_rgba(201,164,94,0.55),0_20px_40px_-25px_rgba(201,164,94,0.7)]'
  const cardUnselected = 'bg-white/[0.03] border-white/10 hover:border-gold/40 hover:bg-white/[0.06]'
  const inputClass = 'w-full min-h-[50px] px-4 py-3 rounded-xl bg-white/[0.04] border border-white/15 text-white placeholder:text-mist-400 focus:border-gold focus:ring-2 focus:ring-gold/30 transition-all outline-none'

  const slideVariants = {
    enter: (d: number) => ({ x: d > 0 ? 80 : -80, opacity: 0 }),
    center: { x: 0, opacity: 1 },
    exit: (d: number) => ({ x: d > 0 ? -80 : 80, opacity: 0 }),
  }

  // Determine if current step needs manual "Next" vs auto-advance
  const needsManualNext = ['contact', 'size', 'notes', 'photos', 'stones'].includes(currentStep)
  // A step that already holds a choice (e.g. carried over from a service
  // page's design brief) offers "Next" rather than "Skip".
  const stepValue: Partial<Record<StepId, string>> = {
    budget: formData.budget, pieceType: formData.pieceType, style: formData.style, metal: formData.metalType,
    goldColor: formData.goldColor, stoneShape: formData.stoneShape, diamondType: formData.diamondType, timeline: formData.timeline,
  }
  const stepHasValue = Boolean(stepValue[currentStep])

  // =========================================================================
  // SUBMITTED
  // =========================================================================

  if (submitted) {
    // Without a configured Calendly URL the confirmation stays a single
    // full-viewport screen; with one, it becomes a scrollable page whose
    // final step is booking the initial consultation.
    if (!isCalendlyConfigured()) {
      return (
        <div className="h-[calc(100dvh-68px)] surface-ink grain relative overflow-hidden flex items-center justify-center" data-testid="form-confirmation">
          <div aria-hidden="true" className="lattice pointer-events-none absolute inset-0 opacity-50 [mask-image:radial-gradient(70%_60%_at_50%_40%,black,transparent)]" />
          <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} className="max-w-3xl mx-auto text-center px-4 relative z-10">
            <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ delay: 0.2, type: 'spring' }} className="inline-block mb-8">
              <div className="w-28 h-28 rounded-full bg-gold/15 flex items-center justify-center">
                <CheckCircle2 className="w-16 h-16 text-gold" />
              </div>
            </motion.div>
            <h1 className="text-4xl md:text-5xl font-bold text-white mb-4" style={{ fontFamily: 'var(--font-heading)' }}>Thank You!</h1>
            <p className="text-lg text-stone mb-4">Your custom {pieceTypeLabel.toLowerCase() || 'jewelry'} inquiry has been received.</p>
            <p className="text-stone mb-10 max-w-xl mx-auto text-sm">Our master craftspeople will review your request and contact you within 24-48 hours to begin bringing your vision to life.</p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button onClick={() => router.push('/')} className="btn-ghost-light">Return Home</button>
              <button onClick={() => router.push('/portfolio')} className="btn-gold">View Portfolio</button>
            </div>
          </motion.div>
        </div>
      )
    }

    return (
      <div className="min-h-[calc(100dvh-68px)] surface-ink grain relative overflow-hidden" data-testid="form-confirmation">
        <div aria-hidden="true" className="lattice pointer-events-none absolute inset-0 opacity-50 [mask-image:radial-gradient(70%_60%_at_50%_40%,black,transparent)]" />
        <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} className="max-w-3xl mx-auto text-center px-4 py-12 md:py-16 relative z-10">
          <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ delay: 0.2, type: 'spring' }} className="inline-block mb-6">
            <div className="w-20 h-20 rounded-full bg-gold/15 flex items-center justify-center">
              <CheckCircle2 className="w-12 h-12 text-gold" />
            </div>
          </motion.div>
          <h1 className="text-3xl md:text-4xl font-bold text-white mb-3" style={{ fontFamily: 'var(--font-heading)' }}>Thank You!</h1>
          <p className="text-lg text-stone mb-2">Your custom {pieceTypeLabel.toLowerCase() || 'jewelry'} inquiry has been received.</p>
          {inquiryRef && (
            <p className="text-sm text-gold mb-2">Reference: <span className="font-semibold">{inquiryRef}</span></p>
          )}

          {consultationBooked ? (
            <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} className="mt-8" data-testid="consultation-booked">
              <div className="inline-flex items-center gap-2 mb-4 rounded-full bg-gold/15 border border-gold/40 px-4 py-1.5">
                <CalendarCheck className="w-4 h-4 text-gold" />
                <span className="text-xs uppercase tracking-widest text-gold font-medium">Consultation Booked</span>
              </div>
              <h2 className="text-2xl md:text-3xl font-bold text-white mb-3" style={{ fontFamily: 'var(--font-heading)' }}>You&apos;re all set</h2>
              <p className="text-stone mb-10 max-w-xl mx-auto text-sm">A calendar invite is on its way to your email. We look forward to talking through your {pieceTypeLabel.toLowerCase() || 'jewelry'} project.</p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <button onClick={() => router.push('/')} className="btn-ghost-light">Return Home</button>
                <button onClick={() => router.push('/portfolio')} className="btn-gold">View Portfolio</button>
              </div>
            </motion.div>
          ) : (
            <div className="mt-8 text-left" data-testid="consultation-scheduler">
              <div className="text-center mb-5">
                <div className="inline-flex items-center gap-2 mb-3">
                  <Sparkles className="w-4 h-4 text-gold" />
                  <span className="text-xs uppercase tracking-widest text-gold font-medium">One Last Step</span>
                </div>
                <h2 className="text-2xl md:text-3xl font-bold text-white mb-2" style={{ fontFamily: 'var(--font-heading)' }}>Book Your Free Consultation</h2>
                <p className="text-stone text-sm max-w-xl mx-auto">Pick a time that works for you and we&apos;ll talk through your vision, budget, and timeline — virtually or in person.</p>
              </div>
              <CalendlyScheduler
                name={`${formData.firstName} ${formData.lastName}`.trim()}
                email={formData.email}
                utmContent={inquiryRef || undefined}
                onScheduled={() => setConsultationBooked(true)}
              />
              <p className="text-center text-xs text-stone mt-6 mb-4">Prefer not to book now? We&apos;ll still reach out within 24-48 hours.</p>
              <div className="flex flex-col sm:flex-row gap-3 justify-center">
                <button onClick={() => router.push('/')} className="bg-white/5 border border-white/15 text-white px-6 py-2.5 rounded-lg font-medium text-sm hover:bg-white/10 transition-all">Return Home</button>
                <button onClick={() => router.push('/portfolio')} className="bg-white/5 border border-white/15 text-white px-6 py-2.5 rounded-lg font-medium text-sm hover:bg-white/10 transition-all">View Portfolio</button>
              </div>
            </div>
          )}
        </motion.div>
      </div>
    )
  }

  // =========================================================================
  // PORTAL FORM
  // =========================================================================

  return (
    <div className="h-[calc(100dvh-68px)] surface-ink grain relative overflow-hidden flex flex-col" data-testid="custom-form-hero">
      <Suspense fallback={null}>
        <QueryReader onChange={onQuery} />
      </Suspense>
      <div aria-hidden="true" className="lattice pointer-events-none absolute inset-0 opacity-50 [mask-image:radial-gradient(70%_60%_at_50%_40%,black,transparent)]" />

      {/* Progress line */}
      <div className="relative z-20 w-full shrink-0">
        <div className="h-1 bg-charcoal">
          <motion.div className="h-full bg-gradient-to-r from-gold-deep to-gold-light" animate={{ width: `${progress}%` }} transition={{ duration: 0.4, ease: 'easeOut' }} />
        </div>
        <div className="mx-auto mt-2 flex max-w-2xl justify-end px-4 text-[11px] uppercase tracking-[0.18em] text-mist-400">
          Step {idx + 1} of {steps.length}
        </div>
      </div>

      {/* Compact header */}
      <div className="relative z-10 text-center pt-5 pb-3 px-4 shrink-0">
        <div className="inline-flex items-center gap-2">
          <Sparkles className="w-4 h-4 text-gold" />
          <h1 className="text-xs uppercase tracking-widest text-gold font-medium m-0">
            {config ? `Start Your ${config.title} Project` : 'Start Your Custom Jewelry Project'}
          </h1>
        </div>
      </div>

      {/* Step content — vertically centered */}
      <div className="relative z-10 flex-1 flex items-center justify-center px-4 min-h-0">
        <div className="w-full max-w-2xl">
          {/* initial={false}: the first step is visible in the server HTML instead of
              starting transparent and fading in once scripts load. */}
          <AnimatePresence mode="wait" custom={direction} initial={false}>

            {/* CONTACT */}
            {currentStep === 'contact' && (
              <motion.div key="contact" custom={direction} variants={slideVariants} initial="enter" animate="center" exit="exit" transition={{ duration: 0.3 }} className="space-y-4">
                <div className="text-center mb-5">
                  <h2 className="text-3xl md:text-4xl font-bold text-white mb-2" style={{ fontFamily: 'var(--font-heading)' }}>Let&apos;s Get Started</h2>
                  <p className="text-stone text-sm">Tell us a bit about yourself</p>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="f-first" className="block text-xs font-medium text-gold mb-1.5 uppercase tracking-wide">First Name *</label>
                    <input id="f-first" type="text" name="firstName" autoComplete="given-name" required aria-invalid={Boolean(contactErrors.firstName)} aria-describedby={contactErrors.firstName ? 'f-first-err' : undefined} value={formData.firstName} onChange={handleInputChange} className={inputClass} placeholder="John" />
                    {contactErrors.firstName && <p id="f-first-err" className="mt-1.5 text-xs text-[#F2A7A7]">{contactErrors.firstName}</p>}
                  </div>
                  <div>
                    <label htmlFor="f-last" className="block text-xs font-medium text-gold mb-1.5 uppercase tracking-wide">Last Name *</label>
                    <input id="f-last" type="text" name="lastName" autoComplete="family-name" required aria-invalid={Boolean(contactErrors.lastName)} aria-describedby={contactErrors.lastName ? 'f-last-err' : undefined} value={formData.lastName} onChange={handleInputChange} className={inputClass} placeholder="Doe" />
                    {contactErrors.lastName && <p id="f-last-err" className="mt-1.5 text-xs text-[#F2A7A7]">{contactErrors.lastName}</p>}
                  </div>
                </div>
                <div>
                  <label htmlFor="f-email" className="block text-xs font-medium text-gold mb-1.5 uppercase tracking-wide">Email *</label>
                  <input id="f-email" type="email" name="email" autoComplete="email" inputMode="email" required aria-invalid={Boolean(contactErrors.email)} aria-describedby={contactErrors.email ? 'f-email-err' : undefined} value={formData.email} onChange={handleInputChange} className={inputClass} placeholder="john@example.com" />
                  {contactErrors.email && <p id="f-email-err" className="mt-1.5 text-xs text-[#F2A7A7]">{contactErrors.email}</p>}
                </div>
                <div>
                  <label htmlFor="f-phone" className="block text-xs font-medium text-gold mb-1.5 uppercase tracking-wide">Phone</label>
                  <input id="f-phone" type="tel" name="phone" autoComplete="tel" inputMode="tel" value={formData.phone} onChange={handleInputChange} className={inputClass} placeholder="+1 (416) 555-1234" />
                </div>
              </motion.div>
            )}

            {/* BUDGET */}
            {currentStep === 'budget' && (
              <motion.div key="budget" custom={direction} variants={slideVariants} initial="enter" animate="center" exit="exit" transition={{ duration: 0.3 }}>
                <div className="text-center mb-8">
                  <h2 className="text-3xl md:text-4xl font-bold text-white mb-2" style={{ fontFamily: 'var(--font-heading)' }}>Your Budget</h2>
                  <p className="text-stone text-sm">Select the range that fits your vision</p>
                </div>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                  {budgetOptions.map(({ value, label, tier }) => (
                    <button key={value} type="button" onClick={() => { setFormData(prev => ({ ...prev, budget: value })); setTimeout(goNext, 300) }} className={`${cardBase} p-5 min-h-[100px] ${formData.budget === value ? cardSelected : cardUnselected}`}>
                      <div className="flex gap-0.5 mb-2">
                        {Array.from({ length: tier }).map((_, i) => (
                          <DollarSign key={i} className={`w-4 h-4 ${formData.budget === value ? 'text-gold' : 'text-gold/60'}`} />
                        ))}
                      </div>
                      <span className="text-white font-semibold text-sm">{label}</span>
                    </button>
                  ))}
                </div>
              </motion.div>
            )}

            {/* PIECE TYPE */}
            {currentStep === 'pieceType' && (
              <motion.div key="pieceType" custom={direction} variants={slideVariants} initial="enter" animate="center" exit="exit" transition={{ duration: 0.3 }}>
                <div className="text-center mb-8">
                  <h2 className="text-3xl md:text-4xl font-bold text-white mb-2" style={{ fontFamily: 'var(--font-heading)' }}>What Are You Looking For?</h2>
                  <p className="text-stone text-sm">Select the type of custom piece you&apos;d like us to create</p>
                </div>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                  {pieceTypeOptions.map(({ value, label, icon: PIcon, subtitle: sub }) => {
                    const selected = formData.pieceType === value
                    return (
                      <button key={value} type="button" onClick={() => selectPieceType(value)} className={`${cardBase} p-4 min-h-[120px] ${selected ? cardSelected : cardUnselected}`}>
                        <PIcon className={`w-8 h-8 mb-2 ${selected ? 'text-gold' : 'text-gold/60'}`} />
                        <span className="text-white font-semibold text-sm mb-0.5">{label}</span>
                        <span className="text-stone text-xs text-center leading-tight">{sub}</span>
                      </button>
                    )
                  })}
                </div>
              </motion.div>
            )}

            {/* STYLE */}
            {currentStep === 'style' && config && (
              <motion.div key="style" custom={direction} variants={slideVariants} initial="enter" animate="center" exit="exit" transition={{ duration: 0.3 }}>
                <div className="text-center mb-8">
                  <h2 className="text-3xl md:text-4xl font-bold text-white mb-2" style={{ fontFamily: 'var(--font-heading)' }}>Choose Your Style</h2>
                  <p className="text-stone text-sm">Select the style that speaks to you</p>
                </div>
                <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                  {config.styles.map((style: string) => {
                    const Icon = styleIcons[activeType]?.[style] || HelpCircle
                    const selected = formData.style === style
                    return (
                      <button key={style} type="button" onClick={() => { setFormData(prev => ({ ...prev, style })); setTimeout(goNext, 300) }} className={`${cardBase} p-5 min-h-[100px] ${selected ? cardSelected : cardUnselected}`}>
                        <Icon className={`w-8 h-8 mb-2 ${selected ? 'text-gold' : 'text-gold/60'}`} />
                        <span className="text-white font-medium text-sm text-center">{style}</span>
                      </button>
                    )
                  })}
                </div>
              </motion.div>
            )}

            {/* METAL */}
            {currentStep === 'metal' && config && (
              <motion.div key="metal" custom={direction} variants={slideVariants} initial="enter" animate="center" exit="exit" transition={{ duration: 0.3 }}>
                <div className="text-center mb-8">
                  <h2 className="text-3xl md:text-4xl font-bold text-white mb-2" style={{ fontFamily: 'var(--font-heading)' }}>Select Your Metal</h2>
                  <p className="text-stone text-sm">Choose your preferred metal type</p>
                </div>
                <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                  {config.metals.map((metal: string) => {
                    const selected = formData.metalType === metal
                    return (
                      <button key={metal} type="button" onClick={() => selectMetal(metal)} className={`${cardBase} p-5 min-h-[100px] ${selected ? cardSelected : cardUnselected}`}>
                        <div className="w-10 h-10 rounded-full mb-2 border border-white/20" style={{ background: metalSwatches[metal] || metalSwatches['Silver'], boxShadow: selected ? '0 0 14px rgba(200,170,80,0.3)' : 'none' }} />
                        <span className="text-white font-medium text-sm text-center">{metal}</span>
                      </button>
                    )
                  })}
                </div>
              </motion.div>
            )}

            {/* GOLD COLOUR */}
            {currentStep === 'goldColor' && (
              <motion.div key="goldColor" custom={direction} variants={slideVariants} initial="enter" animate="center" exit="exit" transition={{ duration: 0.3 }}>
                <div className="text-center mb-8">
                  <h2 className="text-3xl md:text-4xl font-bold text-white mb-2" style={{ fontFamily: 'var(--font-heading)' }}>Gold Colour</h2>
                  <p className="text-stone text-sm">Choose your preferred gold colour</p>
                </div>
                <div className="grid grid-cols-3 gap-4 max-w-lg mx-auto">
                  {goldColorOptions.map(({ label, gradient, shadow }) => {
                    const selected = formData.goldColor === label
                    return (
                      <button key={label} type="button" onClick={() => selectGoldColor(label)} className={`${cardBase} p-6 ${selected ? 'border-gold shadow-lg' : 'border-white/10 hover:border-gold/50'}`} style={{ background: selected ? 'rgba(201, 167, 94, 0.15)' : 'rgba(30, 30, 30, 0.5)', boxShadow: selected ? `0 0 24px ${shadow}` : 'none' }}>
                        <div className="w-16 h-16 rounded-full mb-3 border-2 border-white/20" style={{ background: gradient, boxShadow: `0 4px 14px ${shadow}` }} />
                        <span className="text-white font-medium text-sm">{label}</span>
                      </button>
                    )
                  })}
                </div>
              </motion.div>
            )}

            {/* STONES */}
            {currentStep === 'stones' && (
              <motion.div key="stones" custom={direction} variants={slideVariants} initial="enter" animate="center" exit="exit" transition={{ duration: 0.3 }}>
                <div className="text-center mb-8">
                  <h2 className="text-3xl md:text-4xl font-bold text-white mb-2" style={{ fontFamily: 'var(--font-heading)' }}>Stone Preferences</h2>
                  <p className="text-stone text-sm">Select one or more stones for your piece</p>
                </div>
                <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                  {stoneOptions.map(({ name, icon: StoneIcon, color }) => {
                    const selected = formData.stonePreferences.includes(name)
                    return (
                      <button key={name} type="button" onClick={() => toggleStone(name)} className={`${cardBase} p-5 min-h-[100px] ${selected ? cardSelected : cardUnselected}`}>
                        <StoneIcon className={`w-8 h-8 mb-2 ${selected ? color : 'text-gold/60'}`} />
                        <span className="text-white font-medium text-sm">{name}</span>
                      </button>
                    )
                  })}
                </div>
              </motion.div>
            )}

            {/* STONE SHAPE */}
            {currentStep === 'stoneShape' && (
              <motion.div key="stoneShape" custom={direction} variants={slideVariants} initial="enter" animate="center" exit="exit" transition={{ duration: 0.3 }}>
                <div className="text-center mb-8">
                  <h2 className="text-3xl md:text-4xl font-bold text-white mb-2" style={{ fontFamily: 'var(--font-heading)' }}>Stone Shape</h2>
                  <p className="text-stone text-sm">Choose your preferred stone shape</p>
                </div>
                <div className="grid grid-cols-3 md:grid-cols-4 gap-3">
                  {stoneShapeOptions.map(({ name, icon: ShapeIcon }) => {
                    const selected = formData.stoneShape === name
                    return (
                      <button key={name} type="button" onClick={() => { setFormData(prev => ({ ...prev, stoneShape: name })); setTimeout(goNext, 300) }} className={`${cardBase} p-4 min-h-[90px] ${selected ? cardSelected : cardUnselected}`}>
                        <ShapeIcon className={`w-7 h-7 mb-2 ${selected ? 'text-gold' : 'text-gold/60'}`} />
                        <span className="text-white font-medium text-xs">{name}</span>
                      </button>
                    )
                  })}
                </div>
              </motion.div>
            )}

            {/* DIAMOND TYPE */}
            {currentStep === 'diamondType' && (
              <motion.div key="diamondType" custom={direction} variants={slideVariants} initial="enter" animate="center" exit="exit" transition={{ duration: 0.3 }}>
                <div className="text-center mb-8">
                  <h2 className="text-3xl md:text-4xl font-bold text-white mb-2" style={{ fontFamily: 'var(--font-heading)' }}>Diamond Type</h2>
                  <p className="text-stone text-sm">Choose your preferred diamond origin</p>
                </div>
                <div className="grid grid-cols-2 gap-4 max-w-md mx-auto">
                  {([
                    { label: 'Natural', icon: Leaf, desc: 'Earth-mined diamonds' },
                    { label: 'Lab-Grown', icon: FlaskConical, desc: 'Laboratory-created diamonds' },
                  ] as const).map(({ label, icon: DIcon, desc }) => {
                    const selected = formData.diamondType === label
                    return (
                      <button key={label} type="button" onClick={() => { setFormData(prev => ({ ...prev, diamondType: label })); setTimeout(goNext, 300) }} className={`${cardBase} p-6 min-h-[130px] ${selected ? cardSelected : cardUnselected}`}>
                        <DIcon className={`w-10 h-10 mb-3 ${selected ? 'text-gold' : 'text-gold/60'}`} />
                        <span className="text-white font-semibold text-sm mb-1">{label}</span>
                        <span className="text-stone text-xs text-center">{desc}</span>
                      </button>
                    )
                  })}
                </div>
              </motion.div>
            )}

            {/* PHOTOS */}
            {currentStep === 'photos' && (
              <motion.div key="photos" custom={direction} variants={slideVariants} initial="enter" animate="center" exit="exit" transition={{ duration: 0.3 }}>
                <div className="text-center mb-8">
                  <h2 className="text-3xl md:text-4xl font-bold text-white mb-2" style={{ fontFamily: 'var(--font-heading)' }}>Share Your Inspiration</h2>
                  <p className="text-stone text-sm">Upload images that inspire you (optional)</p>
                </div>
                <div className="relative border-2 border-dashed border-white/15 rounded-xl p-10 text-center bg-white/5 hover:bg-white/10 transition-all">
                  <Upload className="w-12 h-12 text-gold mx-auto mb-3" />
                  <input type="file" multiple accept="image/*" onChange={handleFileUpload} className="hidden" id="file-upload" disabled={uploading} />
                  <label htmlFor="file-upload" className="btn-gold cursor-pointer !min-h-[44px]">
                    {uploading ? 'Uploading...' : 'Choose Images'}
                  </label>
                  <p className="text-xs text-stone mt-2">PNG, JPG up to 10MB each</p>
                </div>
                {formData.inspirationImages.length > 0 && (
                  <p className="text-white mt-4 text-center text-sm">{formData.inspirationImages.length} image(s) selected</p>
                )}
              </motion.div>
            )}

            {/* SIZE */}
            {currentStep === 'size' && (
              <motion.div key="size" custom={direction} variants={slideVariants} initial="enter" animate="center" exit="exit" transition={{ duration: 0.3 }} className="space-y-4">
                <div className="text-center mb-5">
                  <h2 className="text-3xl md:text-4xl font-bold text-white mb-2" style={{ fontFamily: 'var(--font-heading)' }}>Size &amp; Dimensions</h2>
                  <p className="text-stone text-sm">Tell us your measurements so we can craft a perfect fit</p>
                </div>
                <div>
                  <label className="block text-xs font-medium text-gold mb-1.5 uppercase tracking-wide">{activeSizeConfig.label}</label>
                  <input type="text" name="size" value={formData.size} onChange={handleInputChange} className={inputClass} placeholder={activeSizeConfig.placeholder} />
                </div>
                <div className="p-4 bg-white/5 rounded-xl border border-white/10">
                  <p className="text-stone text-sm">Not sure of your size? Don&apos;t worry, we can help during your consultation.</p>
                </div>
              </motion.div>
            )}

            {/* TIMELINE */}
            {currentStep === 'timeline' && (
              <motion.div key="timeline" custom={direction} variants={slideVariants} initial="enter" animate="center" exit="exit" transition={{ duration: 0.3 }}>
                <div className="text-center mb-8">
                  <h2 className="text-3xl md:text-4xl font-bold text-white mb-2" style={{ fontFamily: 'var(--font-heading)' }}>Your Timeline</h2>
                  <p className="text-stone text-sm">When do you need your piece?</p>
                </div>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                  {timelineOptions.map(({ value, label, icon: TIcon, desc }) => {
                    const selected = formData.timeline === value
                    return (
                      <button key={value} type="button" onClick={() => { setFormData(prev => ({ ...prev, timeline: value })); setTimeout(goNext, 300) }} className={`${cardBase} p-4 min-h-[100px] ${selected ? cardSelected : cardUnselected}`}>
                        <TIcon className={`w-7 h-7 mb-2 ${selected ? 'text-gold' : 'text-gold/60'}`} />
                        <span className="text-white font-semibold text-xs mb-0.5">{label}</span>
                        <span className="text-stone text-xs text-center">{desc}</span>
                      </button>
                    )
                  })}
                </div>
              </motion.div>
            )}

            {/* NOTES */}
            {currentStep === 'notes' && (
              <motion.div key="notes" custom={direction} variants={slideVariants} initial="enter" animate="center" exit="exit" transition={{ duration: 0.3 }} className="space-y-4">
                <div className="text-center mb-5">
                  <h2 className="text-3xl md:text-4xl font-bold text-white mb-2" style={{ fontFamily: 'var(--font-heading)' }}>Anything Else?</h2>
                  <p className="text-stone text-sm">Share any additional details or special requests</p>
                </div>
                <div>
                  <label className="block text-xs font-medium text-gold mb-1.5 uppercase tracking-wide">Additional Notes</label>
                  <textarea name="notes" value={formData.notes} onChange={handleInputChange} rows={4} className={inputClass} placeholder="Tell us more about your vision..." />
                </div>
              </motion.div>
            )}

            {/* REVIEW */}
            {currentStep === 'review' && (
              <motion.div key="review" custom={direction} variants={slideVariants} initial="enter" animate="center" exit="exit" transition={{ duration: 0.3 }}>
                <div className="text-center mb-6">
                  <h2 className="text-3xl md:text-4xl font-bold text-white mb-2" style={{ fontFamily: 'var(--font-heading)' }}>Review Your Request</h2>
                  <p className="text-stone text-sm">Make sure everything looks right</p>
                </div>
                <div className="space-y-2.5 bg-white/5 rounded-lg p-5 border border-white/10 max-h-[45vh] overflow-y-auto">
                  <ReviewRow label="Name" value={`${formData.firstName} ${formData.lastName}`} />
                  <ReviewRow label="Email" value={formData.email} />
                  {formData.phone && <ReviewRow label="Phone" value={formData.phone} />}
                  {formData.budget && <ReviewRow label="Budget" value={formData.budget} />}
                  {formData.pieceType && <ReviewRow label="Piece Type" value={pieceTypeLabel} />}
                  {formData.style && <ReviewRow label="Style" value={formData.style} />}
                  {formData.metalType && <ReviewRow label="Metal" value={formData.metalType} />}
                  {formData.goldColor && <ReviewRow label="Gold Colour" value={formData.goldColor} />}
                  {formData.stonePreferences.length > 0 && <ReviewRow label="Stones" value={formData.stonePreferences.join(', ')} />}
                  {formData.stoneShape && <ReviewRow label="Stone Shape" value={formData.stoneShape} />}
                  {formData.diamondType && <ReviewRow label="Diamond Type" value={formData.diamondType} />}
                  {formData.size && <ReviewRow label="Size" value={formData.size} />}
                  {formData.timeline && <ReviewRow label="Timeline" value={formData.timeline} />}
                  {formData.notes && (
                    <div className="border-b border-white/10 pb-2">
                      <span className="font-medium text-gold text-sm block mb-1">Notes:</span>
                      <span className="text-white text-sm">{formData.notes}</span>
                    </div>
                  )}
                  {formData.inspirationImages.length > 0 && <ReviewRow label="Inspiration" value={`${formData.inspirationImages.length} image(s)`} />}
                </div>
              </motion.div>
            )}

          </AnimatePresence>
        </div>
      </div>

      {/* Bottom nav */}
      <div className="relative z-10 shrink-0 px-4 pb-6 pt-3" data-testid="form-navigation">
        {submitError && (
          <p role="alert" className="mx-auto mb-3 max-w-2xl rounded-xl border border-[#F2A7A7]/40 bg-[#F2A7A7]/10 px-4 py-3 text-center text-sm text-[#F7D2D2]">{submitError}</p>
        )}
        <div className="max-w-2xl mx-auto flex justify-between items-center">
          {!isFirst ? (
            <button type="button" onClick={goBack} className="flex min-h-[46px] items-center gap-2 rounded-full border border-white/15 bg-white/5 px-6 text-sm font-medium text-white transition-all hover:bg-white/10">
              <ArrowLeft className="w-4 h-4" /> Back
            </button>
          ) : <div />}

          {currentStep === 'review' ? (
            <button type="button" onClick={handleSubmit} disabled={isSubmitting} className="btn-gold !min-h-[46px] disabled:cursor-not-allowed disabled:opacity-50">
              {isSubmitting ? 'Submitting...' : 'Submit Request'}
            </button>
          ) : needsManualNext || stepHasValue ? (
            <button type="button" onClick={goNext} className="btn-gold !min-h-[46px] !px-6">
              Next <ArrowRight className="w-4 h-4" />
            </button>
          ) : (
            <button type="button" onClick={goNext} className="flex min-h-[46px] items-center gap-2 rounded-full border border-white/15 bg-white/5 px-6 text-sm font-medium text-gold transition-all hover:bg-white/10">
              Skip <ArrowRight className="w-4 h-4" />
            </button>
          )}
        </div>
      </div>
    </div>
  )
}
