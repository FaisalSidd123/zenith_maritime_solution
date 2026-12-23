import { useMemo, useState } from 'react'
import { useForm } from 'react-hook-form'
import { useSearchParams } from 'react-router-dom'
import { Check, CheckCircle2, ClipboardList, Copy, Mail, MapPin, Phone, ShieldAlert } from 'lucide-react'
import { Navbar } from '../components/layout/Navbar'
import { Footer } from '../components/layout/Footer'
import { PageMeta } from '../components/seo/PageMeta'
import { Section } from '../components/layout/Section'
import { Container } from '../components/layout/Container'
import { Grid } from '../components/layout/Grid'
import { Button } from '../components/ui/Button'
import { Card } from '../components/ui/Card'
import { Eyebrow } from '../components/ui/Eyebrow'
import { ALL_SERVICES, DIVISIONS } from '../content/divisions'
import { CONTACT_CONTENT } from '../content/contact'
import { isConfirmed, PLACEHOLDERS, SITE } from '../content/site'
import { submitEnquiry } from '../lib/enquiry'
import { PhotoSlot } from '../components/media/PhotoSlot'
import { hasPhoto } from '../lib/photos'

const CONTACT_PHOTO = ['d2-assurance', 'd1-surveying', 'h1-hero'].find((p) => hasPhoto(p)) || null

const HELPFUL_DETAILS = [
  'Vessel name or IMO number',
  'Port or location and the dates you need',
  'The service or scope of the assignment',
  'Any documents or deadlines we should know about',
]

const INPUT_CLASS =
  'h-[52px] w-full rounded-[var(--radius-input)] border border-[var(--line-light)] bg-[var(--white)] px-4 font-body text-[15px] text-[var(--ink)] placeholder:text-[var(--steel)]/65 focus:border-[var(--navy)] focus:outline-none'

export function Contact() {
  const [searchParams] = useSearchParams()
  const preselectedService = useMemo(() => {
    const param = (searchParams.get('service') || '').trim()
    if (!param) return ''
    const byId = ALL_SERVICES.find((s) => s.id === param || s.slug === param)
    if (byId) return byId.name
    const byDiv = DIVISIONS.find((d) => d.id === param)
    return byDiv?.services[0]?.name || ''
  }, [searchParams])

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm({
    defaultValues: {
      name: '',
      company: '',
      email: '',
      phone: '',
      service: preselectedService,
      vessel: '',
      port: '',
      requiredDate: '',
      details: '',
      consent: false,
      website: '',
    },
  })

  const [submission, setSubmission] = useState(null)
  const [copiedEmail, setCopiedEmail] = useState(false)

  const hasEmail = isConfirmed(PLACEHOLDERS.email)
  const hasPhone = isConfirmed(PLACEHOLDERS.phone)
  const hasWhatsapp = isConfirmed(PLACEHOLDERS.whatsapp)
  const hasEmergency = isConfirmed(PLACEHOLDERS.emergencyPhone)
  const hasAddress = isConfirmed(PLACEHOLDERS.headquartersAddress)
  const hasHours = isConfirmed(PLACEHOLDERS.responseHours)

  const copyEnquiryEmail = async () => {
    if (!hasEmail) return
    try {
      await navigator.clipboard.writeText(PLACEHOLDERS.email)
      setCopiedEmail(true)
      window.setTimeout(() => setCopiedEmail(false), 2000)
    } catch {
      // ignore
    }
  }

  const onSubmit = async (data) => {
    const result = await submitEnquiry(data)
    setSubmission({ ...result, data })
    if (result.mode === 'mailto' && result.mailtoUrl && hasEmail) {
      window.location.assign(result.mailtoUrl)
    }
  }

  return (
    <div className="min-h-screen bg-[var(--abyss)]">
      <PageMeta
        title="Request a Surveyor | Contact Zenith Maritime Solutions (ZEMS)"
        description="Request an onboard marine surveyor, remote marine assurance review, or voyage performance assessment from Zenith Maritime Solutions."
      />
      <Navbar solidAlways />

      <main className="pt-[68px]">
        <Section tone="navy" compact aria-labelledby="contact-hero-heading">
          <Container>
            <Grid className="items-center gap-y-10">
              <div className="col-span-12 lg:col-span-6">
                <Eyebrow tone="dark">{CONTACT_CONTENT.eyebrow}</Eyebrow>
                <h1 id="contact-hero-heading" className="mt-4 text-white" style={{ fontSize: 'var(--text-h1-inner)', lineHeight: 1.08 }}>
                  {CONTACT_CONTENT.title}
                </h1>
                <p className="mt-5 mb-0 max-w-[48ch] text-[var(--text-on-navy)]" style={{ fontSize: 'var(--text-lead)', lineHeight: 1.6 }}>
                  {CONTACT_CONTENT.intro}
                </p>
              </div>
              {CONTACT_PHOTO ? (
                <div className="col-span-12 lg:col-span-5 lg:col-start-8">
                  <div className="relative aspect-[16/10] overflow-hidden rounded-[20px] border border-white/[0.14] bg-[var(--abyss)] shadow-[0_30px_60px_-30px_rgba(0,0,0,0.55)]">
                    <PhotoSlot prefix={CONTACT_PHOTO} width={1280} height={800} sizes="(max-width: 1023px) 100vw, 42vw" loading="eager" />
                  </div>
                </div>
              ) : null}
            </Grid>
          </Container>
        </Section>

        <Section tone="chart" aria-label="Survey enquiry form">
          <Container>
            <Grid className="items-start">
              <div className="col-span-12 lg:col-span-7">
                <Card tone="white" className="p-6 sm:p-8 xl:p-10">
                  {submission ? (
                    <div className="py-4" role="status">
                      <div className="flex items-center gap-3 text-[var(--navy)]">
                        <CheckCircle2 className="h-6 w-6 text-[var(--teal-ink)]" strokeWidth={1.75} />
                        <h2 className="m-0 font-display text-[26px] font-semibold">
                          Enquiry draft prepared
                        </h2>
                      </div>
                      <p className="mt-4 text-[16px] leading-[1.6] text-[var(--text-on-light-muted)]">
                        {hasEmail
                          ? `Your email app should open with your enquiry. If it didn't, email us at ${PLACEHOLDERS.email}.`
                          : 'Your email app should open with your enquiry. No data has been sent automatically.'}
                      </p>

                      <dl className="mt-6 space-y-2 rounded-[var(--radius-frame)] border border-[var(--line-light)] bg-[var(--chart)] p-5 text-[15px]">
                        <div>
                          <dt className="inline font-semibold text-[var(--navy)]">Service: </dt>
                          <dd className="m-0 inline text-[var(--ink)]">{submission.data.service}</dd>
                        </div>
                        <div>
                          <dt className="inline font-semibold text-[var(--navy)]">Port or location: </dt>
                          <dd className="m-0 inline text-[var(--ink)]">{submission.data.port}</dd>
                        </div>
                        {submission.data.vessel ? (
                          <div>
                            <dt className="inline font-semibold text-[var(--navy)]">Vessel / IMO: </dt>
                            <dd className="m-0 inline text-[var(--ink)]">{submission.data.vessel}</dd>
                          </div>
                        ) : null}
                      </dl>

                      <div className="mt-6 flex flex-wrap gap-3">
                        {submission.mailtoUrl ? (
                          <Button variant="primary" href={submission.mailtoUrl} icon>
                            Open email draft
                          </Button>
                        ) : null}
                        <Button variant="secondary-light" onClick={() => setSubmission(null)}>
                          Edit enquiry
                        </Button>
                      </div>
                    </div>
                  ) : (
                    <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-6">
                      <div className="hidden" aria-hidden="true">
                        <label htmlFor="website">Website</label>
                        <input id="website" type="text" tabIndex={-1} autoComplete="off" {...register('website')} />
                      </div>

                      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                        <div>
                          <label htmlFor="name" className="mb-2 block font-body text-[14px] font-semibold text-[var(--navy)]">
                            Full name *
                          </label>
                          <input
                            id="name"
                            type="text"
                            aria-invalid={Boolean(errors.name)}
                            aria-describedby={errors.name ? 'name-error' : undefined}
                            className={INPUT_CLASS}
                            {...register('name', { required: 'Please enter your full name.' })}
                          />
                          {errors.name ? <p id="name-error" className="mt-1.5 mb-0 text-[13px] text-[#9E2A2B]">{errors.name.message}</p> : null}
                        </div>

                        <div>
                          <label htmlFor="company" className="mb-2 block font-body text-[14px] font-semibold text-[var(--navy)]">
                            Company *
                          </label>
                          <input
                            id="company"
                            type="text"
                            aria-invalid={Boolean(errors.company)}
                            aria-describedby={errors.company ? 'company-error' : undefined}
                            className={INPUT_CLASS}
                            {...register('company', { required: 'Please enter your company name.' })}
                          />
                          {errors.company ? <p id="company-error" className="mt-1.5 mb-0 text-[13px] text-[#9E2A2B]">{errors.company.message}</p> : null}
                        </div>
                      </div>

                      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                        <div>
                          <label htmlFor="email" className="mb-2 block font-body text-[14px] font-semibold text-[var(--navy)]">
                            Email address *
                          </label>
                          <input
                            id="email"
                            type="email"
                            aria-invalid={Boolean(errors.email)}
                            aria-describedby={errors.email ? 'email-error' : undefined}
                            className={INPUT_CLASS}
                            {...register('email', {
                              required: 'Please enter your email address.',
                              pattern: { value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/, message: 'Please enter a valid email address.' },
                            })}
                          />
                          {errors.email ? <p id="email-error" className="mt-1.5 mb-0 text-[13px] text-[#9E2A2B]">{errors.email.message}</p> : null}
                        </div>

                        <div>
                          <label htmlFor="phone" className="mb-2 block font-body text-[14px] font-semibold text-[var(--navy)]">
                            Phone or WhatsApp
                          </label>
                          <input id="phone" type="tel" className={INPUT_CLASS} {...register('phone')} />
                        </div>
                      </div>

                      <div>
                        <label htmlFor="service" className="mb-2 block font-body text-[14px] font-semibold text-[var(--navy)]">
                          Service required *
                        </label>
                        <select
                          id="service"
                          aria-invalid={Boolean(errors.service)}
                          aria-describedby={errors.service ? 'service-error' : undefined}
                          className={INPUT_CLASS}
                          {...register('service', { required: 'Please select a service.' })}
                        >
                          <option value="">Select a service…</option>
                          {DIVISIONS.map((div) => (
                            <optgroup key={div.id} label={`Division ${div.number} — ${div.name}`}>
                              {div.services.map((svc) => (
                                <option key={svc.id} value={svc.name}>{svc.name}</option>
                              ))}
                            </optgroup>
                          ))}
                        </select>
                        {errors.service ? <p id="service-error" className="mt-1.5 mb-0 text-[13px] text-[#9E2A2B]">{errors.service.message}</p> : null}
                      </div>

                      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-3">
                        <div>
                          <label htmlFor="vessel" className="mb-2 block font-body text-[14px] font-semibold text-[var(--navy)]">
                            Vessel / IMO
                          </label>
                          <input id="vessel" type="text" className={INPUT_CLASS} {...register('vessel')} />
                        </div>
                        <div>
                          <label htmlFor="port" className="mb-2 block font-body text-[14px] font-semibold text-[var(--navy)]">
                            Port or location *
                          </label>
                          <input
                            id="port"
                            type="text"
                            aria-invalid={Boolean(errors.port)}
                            aria-describedby={errors.port ? 'port-error' : undefined}
                            className={INPUT_CLASS}
                            {...register('port', { required: 'Please enter the port or remote remit.' })}
                          />
                          {errors.port ? <p id="port-error" className="mt-1.5 mb-0 text-[13px] text-[#9E2A2B]">{errors.port.message}</p> : null}
                        </div>
                        <div>
                          <label htmlFor="requiredDate" className="mb-2 block font-body text-[14px] font-semibold text-[var(--navy)]">
                            Required date
                          </label>
                          <input id="requiredDate" type="date" className={INPUT_CLASS} {...register('requiredDate')} />
                        </div>
                      </div>

                      <div>
                        <label htmlFor="details" className="mb-2 block font-body text-[14px] font-semibold text-[var(--navy)]">
                          Assignment details *
                        </label>
                        <textarea
                          id="details"
                          rows={5}
                          aria-invalid={Boolean(errors.details)}
                          aria-describedby={errors.details ? 'details-error' : undefined}
                          className="w-full rounded-[var(--radius-input)] border border-[var(--line-light)] bg-[var(--white)] p-4 font-body text-[15px] text-[var(--ink)] placeholder:text-[var(--steel)]/65 focus:border-[var(--navy)] focus:outline-none"
                          placeholder="Outline the scope, vessel particulars, documentation status or timing requirements."
                          {...register('details', { required: 'Please share brief assignment details.' })}
                        />
                        {errors.details ? <p id="details-error" className="mt-1.5 mb-0 text-[13px] text-[#9E2A2B]">{errors.details.message}</p> : null}
                      </div>

                      <div>
                        <label className="flex cursor-pointer items-start gap-3 text-[15px] leading-snug text-[var(--ink)]">
                          <input
                            type="checkbox"
                            aria-invalid={Boolean(errors.consent)}
                            aria-describedby={errors.consent ? 'consent-error' : undefined}
                            className="mt-1 h-4 w-4 accent-[var(--navy)]"
                            {...register('consent', { required: 'Please confirm consent to handle this enquiry.' })}
                          />
                          <span>
                            I agree to ZEMS processing these details solely to respond to this
                            enquiry under the{' '}
                            <a href="#privacy" className="font-medium text-[var(--navy)] underline">
                              privacy notice (UK GDPR)
                            </a>.
                          </span>
                        </label>
                        {errors.consent ? <p id="consent-error" className="mt-1.5 mb-0 text-[13px] text-[#9E2A2B]">{errors.consent.message}</p> : null}
                      </div>

                      <div className="pt-2">
                        <div className="flex flex-wrap items-center gap-4">
                          <Button type="submit" variant="primary" icon disabled={isSubmitting}>
                            Prepare enquiry email
                          </Button>
                          {hasEmail ? (
                            <div className="inline-flex items-center gap-2 rounded-[var(--radius-btn)] border border-[var(--line-light)] bg-[var(--chart)] px-3 py-2 text-[14px] text-[var(--navy)]">
                              <span>{PLACEHOLDERS.email}</span>
                              <button
                                type="button"
                                onClick={copyEnquiryEmail}
                                aria-label="Copy enquiry email address"
                                className="inline-flex cursor-pointer items-center gap-1 rounded-[6px] border border-[var(--line-light)] bg-white px-2.5 py-1 font-body text-[12px] font-semibold text-[var(--navy)] hover:border-[var(--navy)]"
                              >
                                {copiedEmail ? <><Check className="h-3.5 w-3.5" aria-hidden="true" />Copied</> : <><Copy className="h-3.5 w-3.5" aria-hidden="true" />Copy</>}
                              </button>
                            </div>
                          ) : null}
                        </div>
                        <p className="mt-3 mb-0 text-[14px] text-[var(--text-on-light-muted)]">
                          Form submissions transmit no data automatically until a mail endpoint is configured.
                        </p>
                      </div>
                    </form>
                  )}
                </Card>
              </div>

              <div className="col-span-12 space-y-6 lg:sticky lg:top-28 lg:col-span-5 lg:col-start-8">
                <Card tone="navy" className="space-y-5">
                  <h2 className="m-0 font-display text-[13px] font-semibold tracking-[0.08em] text-[var(--gold-light)] uppercase">
                    Direct contact
                  </h2>
                  <div className="space-y-4 text-[15px] text-[var(--text-on-navy)]">
                    <div className="flex items-start gap-3">
                      <MapPin className="mt-1 h-4 w-4 shrink-0 text-[var(--gold-light)]" strokeWidth={1.75} aria-hidden="true" />
                      <div>
                        <div className="text-[13px] text-[var(--text-on-navy-muted)]">Headquarters</div>
                        <div className="mt-0.5 text-white">{hasAddress ? PLACEHOLDERS.headquartersAddress : SITE.country}</div>
                      </div>
                    </div>
                    {hasEmail ? (
                      <div className="flex items-start gap-3">
                        <Mail className="mt-1 h-4 w-4 shrink-0 text-[var(--gold-light)]" strokeWidth={1.75} aria-hidden="true" />
                        <a href={`mailto:${PLACEHOLDERS.email}`} className="text-white no-underline hover:text-[var(--gold-light)]">
                          {PLACEHOLDERS.email}
                        </a>
                      </div>
                    ) : null}
                    {hasPhone ? (
                      <div className="flex items-start gap-3">
                        <Phone className="mt-1 h-4 w-4 shrink-0 text-[var(--gold-light)]" strokeWidth={1.75} aria-hidden="true" />
                        <div>
                          <div className="text-white">{PLACEHOLDERS.phone}</div>
                          {hasWhatsapp ? <div className="text-[14px] text-[var(--text-on-navy-muted)]">WhatsApp: {PLACEHOLDERS.whatsapp}</div> : null}
                        </div>
                      </div>
                    ) : null}
                    {!hasEmail && !hasPhone ? (
                      <p className="m-0 border-t border-[var(--line-dark)] pt-4 text-[14px] text-[var(--text-on-navy-muted)]">
                        Direct email and telephone lines will be published here once confirmed. Please use the enquiry form alongside this panel.
                      </p>
                    ) : null}
                  </div>
                  {hasHours ? (
                    <div className="border-t border-[var(--line-dark)] pt-4 text-[14px] font-medium text-[var(--gold-light)]">
                      Enquiries answered within {PLACEHOLDERS.responseHours} hours
                    </div>
                  ) : null}
                </Card>

                {hasEmergency ? (
                  <div className="rounded-[var(--radius-card)] border-2 border-[var(--gold)] bg-[var(--abyss)] p-6 text-white">
                    <div className="flex items-center gap-2 text-[var(--gold-light)]">
                      <ShieldAlert className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
                      <span className="font-body text-[13px] font-semibold uppercase">{CONTACT_CONTENT.urgentBox.label}</span>
                    </div>
                    <p className="mt-3 mb-0 font-display text-[22px] font-bold">Call {PLACEHOLDERS.emergencyPhone}</p>
                  </div>
                ) : null}

                <Card tone="white">
                  <div className="flex items-center gap-2.5 text-[var(--navy)]">
                    <ClipboardList className="h-4 w-4 text-[var(--teal-ink)]" strokeWidth={1.75} aria-hidden="true" />
                    <h2 className="m-0 font-display text-[13px] font-semibold tracking-[0.08em] uppercase">
                      Helpful details to include
                    </h2>
                  </div>
                  <ul className="m-0 mt-4 list-none space-y-2.5 p-0">
                    {HELPFUL_DETAILS.map((item) => (
                      <li key={item} className="flex items-start gap-3 text-[15px] leading-[1.5] text-[var(--text-on-light-muted)]">
                        <span aria-hidden="true" className="mt-[9px] h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--gold)]" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </Card>

                <Card id="privacy" tone="white" className="scroll-mt-28">
                  <h2 className="m-0 font-display text-[13px] font-semibold tracking-[0.08em] text-[var(--navy)] uppercase">
                    Privacy notice (UK GDPR)
                  </h2>
                  <p className="mt-3 mb-0 text-[14px] leading-[1.6] text-[var(--text-on-light-muted)]">
                    {CONTACT_CONTENT.privacyNote}
                  </p>
                </Card>
              </div>
            </Grid>
          </Container>
        </Section>
      </main>

      <Footer />
    </div>
  )
}
