'use client'

import { useState, useCallback, useRef, useEffect } from 'react'

const MONTHS = ['January','February','March','April','May','June','July','August','September','October','November','December']
const DAYS_LABELS = ['Sun','Mon','Tue','Wed','Thu','Fri','Sat']
const TIME_SLOTS = ['8:00 AM','9:00 AM','10:00 AM','11:00 AM','12:00 PM','1:00 PM','2:00 PM','3:00 PM','4:00 PM']
const SERVICE_OPTIONS = [
  'Lawn Mowing & Maintenance',
  'Landscaping & Sod Installation',
  'Junk Removal & Hauling',
  'Yard Cleanup & Debris',
  'Bush & Hedge Trimming',
  'Mulching & Bed Care',
  'Dump Trailer Rental',
  'Power Washing',
  'Gutter Cleaning',
  'Other / Multiple Services',
]

function ServiceSelect({ value, onChange }: { value: string; onChange: (v: string) => void }) {
  const [open, setOpen] = useState(false)
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!open) return
    const onDown = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false)
    }
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') setOpen(false) }
    document.addEventListener('mousedown', onDown)
    document.addEventListener('keydown', onKey)
    return () => {
      document.removeEventListener('mousedown', onDown)
      document.removeEventListener('keydown', onKey)
    }
  }, [open])

  return (
    <div ref={ref} style={{ position: 'relative' }}>
      <button
        type="button"
        aria-haspopup="listbox"
        aria-expanded={open}
        onClick={() => setOpen((o) => !o)}
        style={{
          width: '100%',
          padding: '14px 16px',
          border: `2px solid ${open ? 'var(--green-bright)' : 'var(--gray-light)'}`,
          borderRadius: 'var(--radius-sm)',
          fontFamily: 'inherit',
          fontSize: '0.95rem',
          background: 'var(--white)',
          color: value ? 'var(--black)' : 'var(--gray-mid)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: 12,
          cursor: 'pointer',
          outline: 'none',
          textAlign: 'left',
          transition: 'border-color 0.2s ease',
        }}
      >
        <span>{value || 'Select a service...'}</span>
        <svg
          width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"
          style={{ flexShrink: 0, color: 'var(--gray-mid)', transform: open ? 'rotate(180deg)' : 'none', transition: 'transform 0.2s ease' }}
        >
          <polyline points="6 9 12 15 18 9" />
        </svg>
      </button>
      {open && (
        <div
          role="listbox"
          style={{
            position: 'absolute',
            top: 'calc(100% + 6px)',
            left: 0,
            right: 0,
            zIndex: 30,
            background: 'var(--white)',
            border: '2px solid var(--gray-light)',
            borderRadius: 'var(--radius-sm)',
            boxShadow: '0 12px 32px rgba(0,0,0,0.14)',
            padding: 6,
            maxHeight: 264,
            overflowY: 'auto',
          }}
        >
          {SERVICE_OPTIONS.map((s) => {
            const active = value === s
            return (
              <button
                key={s}
                type="button"
                role="option"
                aria-selected={active}
                onClick={() => { onChange(s); setOpen(false) }}
                onMouseEnter={(e) => { if (!active) (e.currentTarget as HTMLButtonElement).style.background = 'rgba(107,191,26,0.09)' }}
                onMouseLeave={(e) => { if (!active) (e.currentTarget as HTMLButtonElement).style.background = 'transparent' }}
                style={{
                  display: 'block',
                  width: '100%',
                  textAlign: 'left',
                  padding: '11px 12px',
                  border: 'none',
                  borderRadius: 8,
                  background: active ? 'rgba(107,191,26,0.14)' : 'transparent',
                  color: active ? 'var(--green-mid)' : 'var(--gray-dark)',
                  fontFamily: 'inherit',
                  fontSize: '0.92rem',
                  fontWeight: 600,
                  cursor: 'pointer',
                }}
              >
                {s}
              </button>
            )
          })}
        </div>
      )}
    </div>
  )
}

export default function BookingModal({ open, onClose, presetService = '' }: { open: boolean; onClose: () => void; presetService?: string }) {
  const now = new Date()
  const [calMonth, setCalMonth] = useState(now.getMonth())
  const [calYear, setCalYear] = useState(now.getFullYear())
  const [selectedDate, setSelectedDate] = useState<Date | null>(null)
  const [selectedTime, setSelectedTime] = useState<string | null>(null)
  const [submitting, setSubmitting] = useState(false)
  const [submitted, setSubmitted] = useState(false)

  const [fname, setFname] = useState('')
  const [lname, setLname] = useState('')
  const [phone, setPhone] = useState('')
  const [email, setEmail] = useState('')
  const [service, setService] = useState('')
  const [customService, setCustomService] = useState('')
  const [address, setAddress] = useState('')
  const [details, setDetails] = useState('')

  const isOther = service === 'Other / Multiple Services'

  // Opened from a specific service's button: start with that service picked
  useEffect(() => {
    if (open && presetService && SERVICE_OPTIONS.includes(presetService)) setService(presetService)
  }, [open, presetService])
  const effectiveService = isOther ? (customService || 'Other / Multiple Services') : service

  const canGoPrev = (() => {
    const fresh = new Date()
    return calYear > fresh.getFullYear() || (calYear === fresh.getFullYear() && calMonth > fresh.getMonth())
  })()

  const changeMonth = (dir: number) => {
    if (dir === -1 && !canGoPrev) return
    let m = calMonth + dir
    let y = calYear
    if (m > 11) { m = 0; y++ }
    if (m < 0) { m = 11; y-- }
    setCalMonth(m)
    setCalYear(y)
  }

  const renderCalendar = useCallback(() => {
    const firstDay = new Date(calYear, calMonth, 1).getDay()
    const daysInMonth = new Date(calYear, calMonth + 1, 0).getDate()
    const fresh = new Date()
    const todayYear = fresh.getFullYear()
    const todayMonth = fresh.getMonth()
    const todayDate = fresh.getDate()
    const minDate = new Date(fresh)
    minDate.setDate(minDate.getDate() + 1)
    const minYear = minDate.getFullYear()
    const minMonth = minDate.getMonth()
    const minDay = minDate.getDate()
    const cells: React.ReactNode[] = []

    DAYS_LABELS.forEach((d) => {
      cells.push(<div key={`label-${d}`} className="calendar-day-label">{d}</div>)
    })
    for (let i = 0; i < firstDay; i++) {
      cells.push(<div key={`empty-${i}`} className="calendar-day disabled" />)
    }
    for (let d = 1; d <= daysInMonth; d++) {
      const date = new Date(calYear, calMonth, d)
      const isTooSoon = calYear < minYear ||
        (calYear === minYear && calMonth < minMonth) ||
        (calYear === minYear && calMonth === minMonth && d < minDay)
      const isSunday = date.getDay() === 0
      const isToday = calYear === todayYear && calMonth === todayMonth && d === todayDate
      const isSelected = selectedDate
        ? selectedDate.getFullYear() === calYear && selectedDate.getMonth() === calMonth && selectedDate.getDate() === d
        : false
      let cls = 'calendar-day'
      if (isTooSoon || isSunday) cls += ' disabled'
      if (isToday) cls += ' today'
      if (isSelected) cls += ' selected'
      cells.push(
        <button key={`day-${d}`} className={cls} onClick={() => !isTooSoon && !isSunday && setSelectedDate(new Date(calYear, calMonth, d))} type="button">{d}</button>
      )
    }
    return cells
  }, [calYear, calMonth, selectedDate])

  const resetForm = () => {
    setFname(''); setLname(''); setPhone(''); setEmail('')
    setService(''); setCustomService(''); setAddress(''); setDetails('')
    setSelectedDate(null); setSelectedTime(null)
    setSubmitted(false)
  }

  const handleClose = () => {
    onClose()
    if (submitted) resetForm()
  }

  const handleSubmit = async () => {
    if (!fname || !phone || !effectiveService || !address || !selectedDate || !selectedTime) {
      alert('Please fill out all required fields, select a date and time.')
      return
    }

    setSubmitting(true)

    try {
      const res = await fetch('/api/booking', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          first_name: fname,
          last_name: lname || null,
          phone,
          email: email || null,
          service_requested: effectiveService,
          address,
          preferred_date: `${selectedDate.getFullYear()}-${String(selectedDate.getMonth() + 1).padStart(2, '0')}-${String(selectedDate.getDate()).padStart(2, '0')}`,
          preferred_time: selectedTime,
          details: details || null,
        }),
      })

      const data = await res.json()
      setSubmitted(true)

      // Delayed customer SMS — 60 seconds after submission
      if (data.smsData) {
        setTimeout(() => {
          fetch('/api/booking/sms', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(data.smsData),
          }).catch(() => {})
        }, 60000)
      }
    } catch (err) {
      console.error('Booking submission error:', err)
      setSubmitted(true)
    } finally {
      setSubmitting(false)
    }
  }

  if (!open) return null

  return (
    <div className="modal-overlay active" onClick={(e) => { if (e.target === e.currentTarget) handleClose() }}>
      <div className="modal">
        <div className="modal-header">
          <div>
            <h2>{submitted ? 'Request Submitted!' : 'Book Your Free Estimate'}</h2>
            {!submitted && <p>Pick a date and time — we&apos;ll confirm within the hour.</p>}
          </div>
          <button className="modal-close" onClick={handleClose}>&times;</button>
        </div>
        <div className="modal-body">
          {submitted ? (
            <div style={{ textAlign: 'center', padding: '24px 0' }}>
              <div style={{ width: 64, height: 64, background: 'var(--green-bright)', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 20px' }}>
                <svg width="32" height="32" fill="none" stroke="white" strokeWidth="3" viewBox="0 0 24 24"><polyline points="20 6 9 17 4 12"/></svg>
              </div>
              <h3 style={{ fontSize: '1.2rem', marginBottom: 8 }}>Thanks, {fname}!</h3>
              <p style={{ color: 'var(--gray-mid)', lineHeight: 1.6, marginBottom: 24 }}>
                Your request for <strong>{effectiveService}</strong> has been received.<br />
                We&apos;ll call you at <strong>{phone}</strong> to confirm — usually within the hour.
              </p>
              <button className="form-submit" onClick={handleClose} style={{ maxWidth: 240, margin: '0 auto' }}>Done</button>
            </div>
          ) : (
            <>
              <div className="form-row">
                <div className="form-group"><label>First Name *</label><input type="text" placeholder="John" value={fname} onChange={(e) => setFname(e.target.value)} /></div>
                <div className="form-group"><label>Last Name</label><input type="text" placeholder="Smith" value={lname} onChange={(e) => setLname(e.target.value)} /></div>
              </div>
              <div className="form-row">
                <div className="form-group"><label>Phone *</label><input type="tel" placeholder="(555) 123-4567" value={phone} onChange={(e) => setPhone(e.target.value)} /></div>
                <div className="form-group"><label>Email</label><input type="email" placeholder="john@email.com" value={email} onChange={(e) => setEmail(e.target.value)} /></div>
              </div>
              <div className="form-group">
                <label>Service Needed *</label>
                <ServiceSelect value={service} onChange={setService} />
              </div>
              {isOther && (
                <div className="form-group">
                  <label>Please describe what you need *</label>
                  <input type="text" placeholder="e.g. Lawn mowing + junk removal, fence removal, etc." value={customService} onChange={(e) => setCustomService(e.target.value)} />
                </div>
              )}
              <div className="form-group"><label>Property Address *</label><input type="text" placeholder="123 Main St, Oakland, CA" value={address} onChange={(e) => setAddress(e.target.value)} /></div>
              <div className="calendar-picker">
                <label style={{ display: 'block', fontWeight: 700, fontSize: '0.88rem', marginBottom: 12, color: 'var(--gray-dark)' }}>Preferred Date *</label>
                <div className="calendar-header">
                  <button className="calendar-nav" onClick={() => changeMonth(-1)} type="button" style={{ opacity: canGoPrev ? 1 : 0.3, cursor: canGoPrev ? 'pointer' : 'default' }}>‹</button>
                  <h4>{MONTHS[calMonth]} {calYear}</h4>
                  <button className="calendar-nav" onClick={() => changeMonth(1)} type="button">›</button>
                </div>
                <div className="calendar-grid-days">{renderCalendar()}</div>
              </div>
              <div className="form-group">
                <label>Preferred Time *</label>
                <div className="time-slots">
                  {TIME_SLOTS.map((t) => (
                    <button key={t} type="button" className={`time-slot${selectedTime === t ? ' selected' : ''}`} onClick={() => setSelectedTime(t)}>{t}</button>
                  ))}
                </div>
              </div>
              <div className="form-group"><label>Additional Details</label><textarea placeholder="Tell us about the job — lot size, what needs to be hauled, any access issues, etc." value={details} onChange={(e) => setDetails(e.target.value)} /></div>
              <button className="form-submit" onClick={handleSubmit} type="button" disabled={submitting}>{submitting ? 'Submitting...' : 'Submit Request →'}</button>
              <p style={{ textAlign: 'center', fontSize: '0.8rem', color: 'var(--gray-mid)', marginTop: 12 }}>Appointments available starting tomorrow. We typically confirm within 1 hour.</p>
            </>
          )}
        </div>
      </div>
    </div>
  )
}
