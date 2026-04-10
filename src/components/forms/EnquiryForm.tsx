import { useState, type FormEvent } from 'react'
import { SITE } from '../../content/site'

type FormStatus = 'idle' | 'submitting' | 'success' | 'error'

const WEB3FORMS_URL = 'https://api.web3forms.com/submit'

export function EnquiryForm() {
  const [status, setStatus] = useState<FormStatus>('idle')
  const [errorMessage, setErrorMessage] = useState('')

  const accessKey = import.meta.env.VITE_WEB3FORMS_ACCESS_KEY?.trim() ?? ''

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    setErrorMessage('')

    if (!accessKey) {
      setStatus('error')
      setErrorMessage(
        'Add your Web3Forms access key to a `.env` file as VITE_WEB3FORMS_ACCESS_KEY, then restart the dev server.',
      )
      return
    }

    const form = e.currentTarget
    const formData = new FormData(form)
    const name = String(formData.get('name') ?? '').trim()
    const email = String(formData.get('email') ?? '').trim()
    const phone = String(formData.get('phone') ?? '').trim()
    const message = String(formData.get('message') ?? '').trim()
    const botcheck = String(formData.get('botcheck') ?? '')

    if (botcheck) {
      return
    }

    if (!name || !email || !message) {
      setStatus('error')
      setErrorMessage('Please fill in your name, email, and message.')
      return
    }

    setStatus('submitting')

    try {
      const res = await fetch(WEB3FORMS_URL, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          access_key: accessKey,
          subject: `Website enquiry — ${SITE.name}`,
          from_name: name,
          name,
          email,
          phone: phone || '—',
          message,
        }),
      })

      const data = (await res.json()) as { success?: boolean; message?: string }

      if (!res.ok || !data.success) {
        throw new Error(data.message || 'Something went wrong. Try again or call us.')
      }

      setStatus('success')
      form.reset()
    } catch (err) {
      setStatus('error')
      setErrorMessage(
        err instanceof Error ? err.message : 'Could not send. Try again or use the phone number below.',
      )
    }
  }

  const inputClass =
    'mt-1.5 w-full border border-neutral-300 bg-white px-3 py-2.5 text-sm text-neutral-900 placeholder:text-neutral-400 focus:border-neutral-950 focus:outline-none focus:ring-1 focus:ring-neutral-950 dark:border-neutral-600 dark:bg-neutral-950 dark:text-neutral-100 dark:placeholder:text-neutral-500 dark:focus:border-white dark:focus:ring-white'

  const labelClass =
    'block text-xs font-semibold uppercase tracking-[0.12em] text-neutral-600 dark:text-neutral-500'

  return (
    <div>
      <h3 className="font-display text-xs font-semibold uppercase tracking-[0.3em] text-red-600">
        Send an enquiry
      </h3>
      <p className="mt-3 text-sm leading-relaxed text-neutral-600 dark:text-neutral-500">
        Messages go straight to our inbox. We reply during desk hours.
      </p>

      {!accessKey ? (
        <p className="mt-4 border border-amber-200 bg-amber-50 px-3 py-3 text-xs leading-relaxed text-amber-950 dark:border-amber-900/50 dark:bg-amber-950/30 dark:text-amber-100">
          <strong>Setup:</strong> create <code className="text-neutral-800 dark:text-neutral-200">.env</code> with{' '}
          <code className="text-neutral-800 dark:text-neutral-200">VITE_WEB3FORMS_ACCESS_KEY</code> from{' '}
          <a
            href="https://web3forms.com"
            className="underline hover:text-neutral-950 dark:hover:text-white"
            target="_blank"
            rel="noopener noreferrer"
          >
            web3forms.com
          </a>
          , then restart <code className="text-neutral-800 dark:text-neutral-200">npm run dev</code>.
        </p>
      ) : null}

      {status === 'success' ? (
        <p
          className="mt-6 border border-neutral-200 bg-neutral-50 px-4 py-4 text-sm text-neutral-800 dark:border-neutral-700 dark:bg-neutral-900 dark:text-neutral-200"
          role="status"
        >
          Thanks — we got your message. We will get back to you shortly.
        </p>
      ) : (
        <form onSubmit={handleSubmit} className="mt-6 space-y-5" noValidate>
          <input type="text" name="botcheck" className="hidden" tabIndex={-1} autoComplete="off" aria-hidden />

          <div>
            <label htmlFor="enquiry-name" className={labelClass}>
              Name
            </label>
            <input
              id="enquiry-name"
              name="name"
              type="text"
              required
              autoComplete="name"
              className={inputClass}
              placeholder="Your full name"
            />
          </div>

          <div>
            <label htmlFor="enquiry-email" className={labelClass}>
              Email
            </label>
            <input
              id="enquiry-email"
              name="email"
              type="email"
              required
              autoComplete="email"
              className={inputClass}
              placeholder="you@example.com"
            />
          </div>

          <div>
            <label htmlFor="enquiry-phone" className={labelClass}>
              Phone <span className="font-normal text-neutral-500">(optional)</span>
            </label>
            <input
              id="enquiry-phone"
              name="phone"
              type="tel"
              autoComplete="tel"
              className={inputClass}
              placeholder="+234 …"
            />
          </div>

          <div>
            <label htmlFor="enquiry-message" className={labelClass}>
              What are you looking for?
            </label>
            <textarea
              id="enquiry-message"
              name="message"
              required
              rows={4}
              className={`${inputClass} min-h-[7rem] resize-y`}
              placeholder="e.g. Monthly membership, personal coaching, visiting Lagos for two weeks…"
            />
          </div>

          {status === 'error' && errorMessage ? (
            <p className="text-sm text-red-600 dark:text-red-400" role="alert">
              {errorMessage}
            </p>
          ) : null}

          <button
            type="submit"
            disabled={status === 'submitting'}
            className="w-full border border-red-700 bg-red-700 px-6 py-3.5 text-sm font-semibold uppercase tracking-[0.12em] text-white transition-colors hover:border-red-600 hover:bg-red-600 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-neutral-900 disabled:cursor-not-allowed disabled:opacity-60 dark:focus-visible:outline-white sm:w-auto"
          >
            {status === 'submitting' ? 'Sending…' : 'Send enquiry'}
          </button>
        </form>
      )}

      {status === 'success' ? (
        <button
          type="button"
          onClick={() => setStatus('idle')}
          className="mt-4 text-sm font-medium text-neutral-600 underline hover:text-neutral-950 dark:text-neutral-400 dark:hover:text-white"
        >
          Send another message
        </button>
      ) : null}
    </div>
  )
}
