import { automotiveRecords } from '../../../lib/automotive-records'
import { SITE } from '../../../lib/site'

export const dynamic = 'force-static'

export function GET() {
  const header = ['Business','Suburb','State','Live site','Site credit checked 2026-12-30','Query checked on end date','Organic position','Start','End','Form enquiries (all sources, excludes calls)','BluePeek Forms project report']
  const rows = automotiveRecords.map(r => [r.name,r.suburb,r.state,r.website,r.credit,r.query,r.position,r.from,r.to,r.count,SITE.url + r.report])
  const csv = [header,...rows].map(row => row.map(value => '"' + String(value).replaceAll('"','""') + '"').join(',')).join('\r\n')
  return new Response('\uFEFF' + csv + '\r\n', { headers:{
    'Content-Type':'text/csv; charset=utf-8',
    'Content-Disposition':'attachment; filename="bluepeek-automotive-enquiries-2026.csv"',
  }})
}
