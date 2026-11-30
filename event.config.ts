/**
 * Everything about your event lives in this one file: names, dates, places and the look.
 * Change the words between the quotes. Your AI assistant can do it for you: try
 * "Update event.config.ts for my event. Here are the details: ..."
 *
 * Every name, place and date below is made up.
 */
export default {
  // This file is still the kit's sample. Every deploy stops while this line is here. Once every
  // detail below, the notes and the wording included, is yours, delete the line.
  sample: true,
  kind: 'brit-mitzvah',
  siteName: 'Avery’s Bat Mitzvah',
  siteNameLines: ['Avery’s', 'Bat Mitzvah'],
  // Sample wording. Every signed-in guest reads this line, so it welcomes households invited only to the party
  // too. It says "celebrate with us" because "join us as she becomes" reads as an invitation to the service
  // itself. If every household is invited to the service, "Please join us as our daughter" and "is called to the
  // Torah as a bat mitzvah" fit too. For a teen of any gender you might write "our child" and "becomes a
  // b'mitzvah" (also called a brit mitzvah or bet mitzvah). For an adult, "Please celebrate with us as" followed
  // by their name works. Ask your rabbi, tutor or community leader which words you'll use.
  hero: { before: 'Please celebrate with us as our daughter', name: 'Avery Rose Goldman', after: 'becomes a bat mitzvah' },
  hosts: 'Dana and Chris',
  contact: 'Dana or Chris',
  placeLine: 'Quillmere',
  timeZone: 'America/Chicago',
  // A Thursday, so the last day to reply doesn't fall on Shabbat or a festival, when guests who keep them stay offline.
  rsvpBy: '2027-04-15',

  events: [
    {
      slug: 'shabbat',
      title: 'Shabbat Dinner',
      label: 'Friday night',
      date: '2027-05-14',
      time: '18:30',
      endTime: '21:00',
      place: 'At our home',
      privateAddress: true,
      // Guests who keep Shabbat don't drive after candle lighting on Friday, shortly before sunset, or home
      // afterward. A Jewish calendar gives the time for your date and place. Start early enough for them to arrive.
      // Guests new to a Shabbat dinner may like to know it often opens with candles and blessings over wine and
      // challah. Say so here, or on a page with for: [shabbat].
      note: 'A relaxed dinner with family and close friends to welcome Shabbat, the Jewish day of rest.',
    },
    {
      slug: 'service',
      title: 'Shabbat Morning Service',
      label: 'Saturday morning',
      date: '2027-05-15',
      time: '10:00',
      endTime: '12:30',
      place: 'Quillmere Hebrew Congregation',
      address: ['100 Quillmere Avenue', 'Quillmere'],
      public: true,
      // Lets someone who has only the shared password say whether they’re coming to this one event.
      openRsvp: true,
      // Many synagogues don't stream on Shabbat, so the sample leaves this off. Set it to true only
      // once your synagogue says yes, and change the online answer in content/pages/what-to-expect.md to match.
      livestream: false,
      maps: false,
      note: 'A kiddush lunch follows in the social hall.',
    },
    {
      slug: 'party',
      title: 'Evening Celebration',
      label: 'Sunday evening',
      date: '2027-05-16',
      // A Saturday night party starts only after Shabbat ends at nightfall, not at sunset. In late spring
      // and summer that is often after 9 PM, and later still the further you live from the equator, which
      // is late for a party with children. So the sample holds it on Sunday. For a Saturday night party, ask your rabbi or
      // community leader, or look up the Havdalah time for your date and place on a Jewish calendar. Guests
      // who keep Shabbat leave home only after that time, so start late enough for them to get there, often
      // 45 minutes to an hour later. The sample date falls during the Omer, when some families and guests avoid music and
      // dancing. If yours does too, ask your rabbi or community leader (guide 6, "Your events").
      // The sample dates were checked against the Jewish calendar only. This one is the expected date of
      // Eid al-Adha, and it is Pentecost Sunday in Western churches. Check your dates against other faiths'
      // days too, on an interfaith calendar (guide 6, "Your events").
      time: '17:00',
      endTime: '21:00',
      place: 'The Quillmere Boathouse',
      address: ['250 Quillmere Wharf', 'Quillmere'],
      maps: false,
      // Sample dress code. Put yours here and on the page content/pages/evening.md.
      note: 'Dinner, dancing and dessert. Cocktail attire.',
    },
  ],

  rsvp: {
    noteLabel: 'A note for Avery (optional)',
    askChildren: true,
    // Guests count their own children on the shared-password form, so say who counts as one. Many families
    // count a 13-year-old as an adult at a b'mitzvah. Use the same age for adult or child on your guest list.
    childrenHint: 'Under 13',
  },

  theme: 'sea-glass',
  doorLabel: 'Welcome',
  guide: {
    page: 'what-to-expect',
    label: 'New to a bat mitzvah?',
    title: 'What to expect',
    text: 'A short guide to the service, what to wear, and the words you might hear.',
    button: 'Read the guide',
  },
};
