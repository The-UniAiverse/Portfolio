import { office, officeDirectionsUrl, officeEmbedUrl } from '@/data/contact.data'

// Office location: the free Google Maps embed (no API key) plus Get Directions.
// The iframe loads lazily, so the map costs nothing until a visitor scrolls near it.
export default function OfficeMap() {
  return (
    <div className="mt-12 overflow-hidden rounded-2xl bg-secondary shadow-lg lg:grid lg:grid-cols-3">
      <div className="relative aspect-[4/3] bg-primary-dark/5 sm:aspect-[16/9] lg:col-span-2 lg:aspect-auto lg:min-h-[380px]">
        <iframe
          src={officeEmbedUrl}
          title={`Map: ${office.name} office, ${office.locality}, ${office.city}`}
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          allowFullScreen
          className="absolute inset-0 h-full w-full border-0"
        />
      </div>

      <div className="flex flex-col justify-center gap-6 p-8">
        <div>
          <p className="text-sm font-semibold uppercase tracking-wider text-primary">Visit us</p>
          <h3 className="mt-2 text-2xl font-bold text-primary-dark">{office.name}</h3>
          <address className="mt-3 not-italic leading-relaxed text-primary-dark/75">
            {office.street},<br />
            {office.locality}, {office.city}, {office.region} {office.postalCode}
          </address>
        </div>

        <div className="flex flex-col gap-3 sm:flex-row lg:flex-col xl:flex-row">
          <a
            href={officeDirectionsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 rounded-full bg-primary px-6 py-3 font-semibold text-secondary transition-all duration-300 hover:bg-primary-light hover:shadow-lg hover:shadow-primary/40"
          >
            <svg className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24" aria-hidden="true">
              <path strokeLinecap="round" strokeLinejoin="round" d="M3 11l18-8-8 18-2-8-8-2z" />
            </svg>
            Get directions
          </a>
          <a
            href={office.profileUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center rounded-full border border-primary/40 px-6 py-3 font-semibold text-primary-dark transition-colors duration-300 hover:border-primary hover:bg-primary/10"
          >
            Open in Google Maps
          </a>
        </div>
      </div>
    </div>
  )
}
