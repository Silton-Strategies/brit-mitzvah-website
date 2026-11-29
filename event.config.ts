/**
 * Everything about your event lives in this one file: names, dates, places and the look.
 * Change the words between the quotes. Your AI assistant can do it for you: try
 * "Update event.config.ts for my event. Here are the details: ..."
 *
 * Every name, place and date below is made up.
 */
export default {
  kind: 'brit-mitzvah',
  siteName: 'Avery’s Bat Mitzvah',
  siteNameLines: ['Avery’s', 'Bat Mitzvah'],
  hero: { before: 'Please join us as our daughter', name: 'Avery Rose Goldman', after: 'is called to the Torah as a bat mitzvah' },
  hosts: 'Dana and Chris',
  contact: 'Dana or Chris',
  placeLine: 'Riverbend',
  timeZone: 'America/Chicago',
  rsvpBy: '2027-04-17',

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
      note: 'A relaxed dinner with family and close friends to welcome Shabbat.',
    },
    {
      slug: 'service',
      title: 'Shabbat Morning Service',
      label: 'Saturday morning',
      date: '2027-05-15',
      time: '10:00',
      endTime: '12:30',
      place: 'Congregation Beit Lev',
      address: ['100 Willow Lane', 'Riverbend'],
      public: true,
      livestream: true,
      maps: false,
      note: 'A kiddush lunch follows in the social hall.',
    },
    {
      slug: 'party',
      title: 'Evening Celebration',
      label: 'Saturday night',
      date: '2027-05-15',
      time: '19:00',
      endTime: '23:00',
      place: 'The Lantern Room',
      address: ['250 Harbor Street', 'Riverbend'],
      maps: false,
      note: 'Dinner, dancing and dessert. Cocktail attire.',
    },
  ],

  rsvp: {
    noteLabel: 'A note for Avery (optional)',
    askChildren: true,
  },

  theme: 'art-deco',
  doorLabel: 'Welcome',
  guide: {
    page: 'what-to-expect',
    label: 'New to a bat mitzvah?',
    title: 'What to expect',
    text: 'A short guide to the service, what to wear, and the words you might hear.',
    button: 'Read the guide',
  },
};
