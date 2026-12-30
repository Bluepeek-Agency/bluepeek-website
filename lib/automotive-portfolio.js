import { CLIENT_POSTS } from './posts/clients'
import { CLIENT_SHOTS } from './hubs'
import { automotiveRecords } from './automotive-records'
import autoTrades from './pages/industries/auto-trades'
import { SITE } from './site'

export const portfolioPath = '/work/automotive'
export const checked = '2026-12-31'
const mechanics = 'Mechanics'
const panel = 'Smash repairs'
const detailing = 'Detailing & protection'
const offroad = 'Tyres & 4WD'
const specialist = 'Specialist workshops'
const booking = 'Booking requests'
const quote = 'Quote requests'
const areas = 'Locations & service areas'
const services = 'Service pages'
const range = 'Products & packages'
const gallery = 'Project galleries'

// Follow the customer action on each site. The original reporting windows
// belong to the individual stories and do not change on a portfolio update.
function project(category, features, path, title, detail) {
  return { category, features, path, title, detail }
}

const builds = {
  'auto-ace-garage': project(mechanics, [booking, services, areas], '/bookings',
    'Request a service by describing the symptoms',
    'We built 11 service pages and a guide to nearby suburbs. A driver who hears a knock can describe it on the booking form, add vehicle details and leave the date open. The mechanic can then decide how much time to allow.'),
  'freddys-auto-care': project(mechanics, [services, booking], '/roadworthy-certificate-craigieburn',
    'Find a roadworthy inspection in Craigieburn',
    'We gave roadworthy certificates their own page so a seller can check what the inspection involves before picking up the phone. The booking form also lets drivers choose a service and suggest a date.'),
  'superior-garage': project(mechanics, [booking], '/#book',
    'Choose a preferred day and time for a service',
    'We put the booking request on the main page. A customer can suggest a time while reading about the workshop, and the team in Malaga can check availability before confirming a slot.'),
  'granville-auto': project(mechanics, [booking, services], '/#booking',
    'Start with the job, then choose a time and vehicle',
    'We broke the request into short steps so a driver can choose the service before entering vehicle details. The site also explains pink and blue slips for NSW drivers who need an inspection.'),
  'luis-mechanical-repairs': project(mechanics, [booking, quote], '/#booking',
    'Ask the workshop about a repair',
    'We placed a repair enquiry on the same page as the service options. A Hamilton Hill driver can describe the job for a quote or call the mechanic directly if the car needs immediate attention.'),
  'krakin-automotive': project(mechanics, [booking, services], '/book',
    'Request a callback about a car or 4WD',
    'We connected the servicing pages to a booking page where a customer can describe the vehicle and the work needed. That gives the workshop a starting point for the return call.'),
  'gringo-motors': project(mechanics, [areas, booking], '/#book',
    'Choose between three Gold Coast workshops',
    'Two mechanical branches and a smash repair shop share one website. We separated accident assessments from servicing and gave Southport and Burleigh Heads their own contact details. A service customer chooses the workshop before requesting a drop-off time.'),
  'cornubia-auto-care': project(mechanics, [booking, services], '/contact/',
    'Suggest a drop-off day and get a callback',
    'We linked logbook servicing to a contact form that leaves the drop-off day optional. Someone coordinating a lift home can ask the workshop to call back before committing to a date.'),
  'bluestar-mechanics': project(mechanics, [booking], '/#contact',
    'Check whether to walk in or book ahead',
    'We put the Coburg workshop’s walk-in and booking options alongside its contact details. Drivers can check how to arrange a roadworthy or a service before making the trip.'),
  'gm-auto-mechanics': project(mechanics, [services, booking], '/diesel-mechanic-southport',
    'Find diesel and European car specialists',
    'We built separate Southport pages for diesel work, European cars and diagnostics. A diesel owner can read what the workshop handles and go straight to the booking page.'),
  'kartech-automotive': project(mechanics, [services, booking], '/car-hire',
    'Find hire cars for rideshare and delivery work',
    'We added car hire alongside servicing, diagnostics and repairs. Uber and delivery drivers can check short and long-term hire options and contact the Waitara team for availability.'),
  'union-road-mechanic': project(mechanics, [services], '/tractor-farm-machinery-repairs/',
    'Separate tractor repairs from car servicing',
    'We gave farm machinery, trucks and passenger vehicles their own pages. A farmer near Invergordon can check the machinery work on offer and phone the mechanic about a tractor.'),
  'smp-garage': project(mechanics, [services], '/services/brake-repairs/',
    'Go straight to brake repairs in Slacks Creek',
    'We split brake repairs, clutch work and logbook services into separate pages. Someone looking for a brake check can read about that job and use the workshop contact link from there.'),
  'mobile-mechanic-central-coast': project(mechanics, [areas, quote, services], '/service-areas',
    'Check whether the mechanic comes to your suburb',
    'We organised the site around call-outs from Somersby. Drivers can check the Central Coast coverage area, look up mobile pink slips and ask for a quote without needing to visit a workshop.'),
  'fastbraking-nerang': project(mechanics, [services], '/machining',
    'Distinguish rotor machining from a general brake job',
    'We gave brake rotor and flywheel machining separate pages under the machining menu. Trade customers can identify the part they need worked on while local drivers can go straight to brake servicing.'),
  'ae-ac-service-center': project(specialist, [services, booking], '/auto-electrician-malaga',
    'Choose between electrical work and air conditioning',
    'We built separate Malaga pages for electrical faults, vehicle diagnostics and air conditioning. Someone with a starting problem can look up an auto electrician and use the workshop booking section.'),
  'malaga-smash-repair': project(panel, [quote, services, gallery], '/contact/#quote',
    'Start a repair quote after an accident',
    'We separated insurance claims, smash repairs and custom paintwork. Drivers can review examples in the gallery and send a quote enquiry so the panel shop can assess the job before scheduling repairs.'),
  'renz-auto-panel': project(panel, [quote, gallery], '/#contact',
    'Send a close-up and a wider photo of the damage',
    'We added an email option with prompts for the make, model, repair and phone number. The photo instructions ask for both the damaged area and a wider view so the repairer can see which panels are involved.'),
  'triple-v-roadrunners': project(panel, [services, gallery], '/car-resprays-perth',
    'Compare resprays with smaller paint repairs',
    'We split full resprays from bumper work, dents and scratches. A Perth driver considering a colour change can look at the respray page and gallery before contacting the shop.'),
  'as-panel-repair': project(panel, [quote], '/#quote',
    'Describe the damage or get directions to the shop',
    'We paired the Southport quote form with a phone number and workshop directions. Drivers can describe their vehicle and the repair online, then find the shop if a closer inspection is needed.'),
  'auto-body-shop-currumbin': project(panel, [quote, gallery, services], '/repair-assessment/',
    'Review previous work and ask for an assessment',
    'We connected examples of completed bodywork with a repair assessment page. Drivers can choose accident or panel damage and attach optional photos. The Currumbin Waters team reviews the enquiry and decides whether the car needs an inspection before quoting.'),
  'alpha-collision': project(panel, [services], '/insurance-claim-assistance/',
    'Find insurance help separately from routine servicing',
    'We gave claim assistance its own page alongside smash repairs and paintwork. The same shop does tyres and inspections, so those customers have direct links to the mechanical side of the business.'),
  'attention-detailing': project(detailing, [range, areas, booking, gallery], '/car-detailing-packages/',
    'Compare detailing packages across two locations',
    'We brought packages, finished vehicles and location pages together. A customer can compare what is included, check Nerang or Molendinar and follow the booking link for the chosen service.'),
  'ceramic-coating-gold-coast': project(detailing, [quote, services, gallery], '/contact/',
    'Request a quote for the vehicle and its finish',
    'We gave paint correction and ceramic coating their own explanations and linked them to the quote form. A customer can look through the gallery and describe the vehicle before the studio prices the job.'),
  'a-grade-tyre-auto': project(offroad, [booking, services], '/book',
    'Request tyre fitting or mechanical work in one place',
    'We built separate pages for punctures, wheel balancing and replacement tyres. Each job has a route to the booking page, with a direct phone option for a driver who needs help urgently.'),
  'htw-offroad': project(offroad, [range, quote, gallery], '/wheels/',
    'Compare wheel finishes and check 4WD fitment',
    'We built a wheel catalogue with individual designs, dimensions and finishes. A buyer can compare a single wheel with a set of four, see fitted examples and ask the Slacks Creek team to check the vehicle before ordering.'),
  'airborne-suspension-mechanical': project(offroad, [services, booking, quote], '/lift-kits-perth',
    'Explore lift kits before discussing a suspension job',
    'We separated suspension upgrades from routine mechanical work. A 4WD owner can read the Perth lift kit page, then use the booking section or ask the team for a quote by WhatsApp.'),
  'jc-tuned': project(specialist, [services], '/contact/?type=tuning',
    'Send a diesel tuning enquiry separately from servicing',
    'We gave dyno tuning and 4WD repairs different contact links. The tuning link carries the job type through to the contact page so the driver starts with the right enquiry.'),
  'spr-performance': project(specialist, [services, gallery], '/build-enquiry',
    'Plan a Subaru engine build',
    'We gave builds their own gallery and enquiry page. The form asks about power targets, fuel, budget and how the car is driven. That gives the builder enough context to discuss the order of the work with the owner.'),
  'allcoast-power-steering': project(specialist, [services, booking], '/contact?customer=trade&service=steering-rack#booking',
    'Route trade steering work and driver enquiries separately',
    'A workshop may know it needs a rack rebuilt while a driver may only have spotted a leak. We built separate links that pass the customer type or symptom into the booking page.'),
  'westside-cycles': project(specialist, [services], '/harley-davidson-custom-builds-adelaide',
    'Explore a custom Harley-Davidson build in Adelaide',
    'We separated custom builds from servicing, repairs and diagnostics. A rider can look up the type of work they need and call the Royal Park workshop to discuss the bike.'),
}

export const portfolio = autoTrades.clientIds.map(id => {
  const { client, slug } = CLIENT_POSTS.find(p => p.client.id === id)
  const { path, ...build } = builds[id]
  const record = automotiveRecords.find(r => r.id === id)
  return {
    ...client, ...build, shot: CLIENT_SHOTS[id], report: '/blog/' + slug,
    action: new URL(path, client.url).href,
    results: record ? { count: record.count, period: record.period } : null,
  }
})

export function websiteSchema(p) {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    '@id': SITE.url + p.report + '#website',
    name: p.name + ' website',
    description: p.title + '. ' + p.detail,
    url: p.url,
    image: SITE.url + p.shot,
    inLanguage: 'en-AU',
    creator: { '@id': SITE.url + '/#organization' },
    about: { '@type': 'LocalBusiness', name: p.name, url: p.url,
      address: { '@type': 'PostalAddress', addressLocality: p.suburb, addressRegion: p.state, addressCountry: 'AU' } },
    subjectOf: { '@type': 'Article', url: SITE.url + p.report },
  }
}
