import { CLIENT_POSTS } from './posts/clients'

// The client reports give the start of the form count and the search check date.
// These are separate, overlapping windows. Never add a second snapshot for a site.
const rows = [
  ['freddys-auto-care', 'mechanic Craigieburn', '#1', '09-10', 12, '/book', 'Choose a service and a preferred date'],
  ['cornubia-auto-care', 'mechanic Loganholme', '#1', '10-19', 5, '/contact/', 'Send a drop-off request for a callback'],
  ['attention-detailing', 'car detailing Nerang', '#2', '09-24', 74],
  ['ceramic-coating-gold-coast', 'ceramic coating Gold Coast', '#2', '09-21', 16],
  ['granville-auto', 'mechanic Granville', '#2', '07-05', 9, '/#booking', 'Step through service, time and vehicle'],
  ['malaga-smash-repair', 'smash repairs Malaga', '#3', '07-20', 11],
  ['airborne-suspension-mechanical', '4WD suspension Malaga', '#4', '06-18', 21],
  ['superior-garage', 'mechanic Malaga', 'Outside 10', '08-03', 16, '/#book', 'Ask for a preferred day and time'],
  ['luis-mechanical-repairs', 'mechanic Hamilton Hill', 'Outside 10', '06-13', 12, '/#booking', 'Enquire about a repair'],
  ['gringo-motors', 'mechanic Southport', 'Outside 10', '10-26', 11, '/#book', 'Choose a workshop and drop-off time'],
  ['krakin-automotive', 'mechanic Gold Coast', 'Outside 10', '09-22', 10, '/book', 'Describe the vehicle and request a callback'],
  ['renz-auto-panel', 'panel beater Malaga', 'Outside 10', '07-20', 8],
  ['bluestar-mechanics', 'mechanic Coburg', 'Outside 10', '06-25', 6, '/#contact', 'Compare walk-in and booking options'],
  ['ae-ac-service-center', 'auto electrician Malaga', 'Outside 10', '06-13', 6],
  ['a-grade-tyre-auto', 'tyres Nerang', 'Outside 10', '09-13', 5],
]
function shortDate(date) {
  return new Date(date).toLocaleDateString('en-AU', {day:'numeric',month:'short',timeZone:'UTC'})
}
export const automotiveRecords = rows.map(([id,query,position,start,count,path,task]) => {
  const {client,slug,date} = CLIENT_POSTS.find(p => p.client.id === id)
  const from = '2026-' + start
  const period = shortDate(from) + ' – ' + shortDate(date)
  return {id, name:client.name, state:client.state, suburb:client.suburb, website:client.url,
    report:'/blog/' + slug, query, position, from, to:date, count, period,
    credit: ['cornubia-auto-care','attention-detailing','ceramic-coating-gold-coast'].includes(id) ? 'Powered by BluePeek'
      : id === 'a-grade-tyre-auto' ? 'Site by BluePeek' : 'Built by BluePeek',
    task, example:path ? new URL(path,client.url).href : client.url}
})
export const workshopRecords = automotiveRecords.filter(r => r.query.startsWith('mechanic '))
export const dataFile = '/data/automotive-enquiries-2026.csv'
