// Demonstration figures only. No live availability, rates or customer data.
export const cars = ['Hatch or sedan', 'SUV or ute', 'Large 4WD']
export const jobs = {
  detailing: ['Maintenance detail', 'Full detail', 'Paint correction'],
  workshop: ['Logbook service', 'Roadworthy inspection', 'Diagnostic check'],
}

export function previewJob(type, vehicle, job, extra) {
  const service = jobs[type][job]
  const vehicleName = cars[vehicle]
  if (type === 'workshop') {
    const fields = [
      'Model year, kilometres and service interval',
      'Model year, registration and certificate deadline',
      'Model year, symptoms and when they started',
    ][job] + (extra && job !== 2 ? ' and when the noise occurs' : '')
    const call = job === 2 || extra
    return {
      service, vehicleName, fields, label: call ? 'Callback first' : 'Request a time',
      note: call ? 'The workshop needs to discuss the fault before allocating a bay. No time is reserved.'
        : 'Send a preferred day. The workshop checks the job length and confirms availability.',
    }
  }
  if (job === 2) return {
    service, vehicleName, label: 'Inspection first',
    fields: 'Vehicle model, photos of the paint in daylight and the finish required',
    note: 'A detailer needs to assess the paint before setting a price or reserving the studio.',
  }
  const base = [120, 240][job]
  const size = [0, 30, 60][vehicle]
  const hair = extra ? 45 : 0
  return {
    service, vehicleName, label: 'A$' + (base + size + hair),
    fields: 'Model, suburb and preferred day' + (extra ? ', plus interior photos' : ''),
    note: 'A$' + base + ' package' + (size ? ' + A$' + size + ' for size' : '') + (hair ? ' + A$45 for pet hair' : '') + '. Confirm condition and availability before booking.',
  }
}
