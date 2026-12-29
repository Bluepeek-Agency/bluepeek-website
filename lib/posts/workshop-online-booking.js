export default {
  slug: 'workshop-online-booking',
  title: 'Should your workshop take online bookings or quote requests?',
  metaTitle: 'Online Booking for Mechanics and Car Detailers',
  description: 'Choose between instant booking, a preferred-day request and a photo quote. Test travel time, bay availability and confirmations before launch.',
  primaryService: 'auto-trades',
  date: '2026-12-29', readTime: '2 min read',
  intro: 'Offer an instant booking when the job has a predictable duration and the website can reserve the people, equipment and space required. Use a request when someone needs to inspect the vehicle, check parts or plan travel first. A workshop can use both on the same website.',
  sections: [
    {
      h2: 'Match the enquiry to the job',
      table: {
        headers: ['Job', 'Suggested action', 'What the customer receives'],
        rows: [
          ['Fixed maintenance detail at a studio', 'Book a time', 'Confirmed slot and arrival instructions once reserved'],
          ['Mobile detail with travel', 'Request a day', 'Acknowledgement pending a route check'],
          ['Diagnostic inspection', 'Request a call', 'A call about symptoms and the inspection window'],
          ['Panel damage', 'Send photos', 'Confirmation that images arrived and advice on assessment'],
          ['Wheels and tyres', 'Check fitment', 'A reply about stock and vehicle compatibility'],
        ],
      },
      after: ['Keep the button and confirmation consistent. “Request Tuesday” should lead to a message explaining who will confirm the time. Only send a booked confirmation once the diary holds the slot.'],
    },
    {
      h2: 'A two-hour mobile job can need three hours',
      paragraphs: ['Imagine a detailer finishing in Nerang at 10 am. Allow 30 minutes to pack up and drive, two hours for the next car and 30 minutes to return. The next studio appointment can start at 1 pm. A calendar that only deducts the cleaning time would offer noon. Test the travel rules on your [detailing website](/car-detailing-websites) with two suburbs at opposite ends of your area.'],
    },
    {
      h2: 'Run a test before letting customers book',
      steps: [
        { title: 'Block a bay in the workshop diary', text: 'Check the same time on your [mechanic website](/websites-for-mechanics). Try a second browser and check that both see the change.' },
        { title: 'Try a job that needs assessment', text: 'Submit a test photo with permission from the workshop. Check that the estimator gets it and the customer sees a clear next step.' },
        { title: 'Move and cancel a test job', text: 'Check the customer confirmation, staff diary and reminders. Verify that a cancelled appointment frees capacity and stops old reminders.' },
      ],
      after: ['Ask who pays the booking subscription and who handles a failed connection. Our [automotive website cost guide](/blog/automotive-website-cost-australia) covers what to include in the quote.'],
    },
  ],
}
