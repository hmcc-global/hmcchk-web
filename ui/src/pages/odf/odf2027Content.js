export const IMAGES = `${process.env.PUBLIC_URL}/images/odf-2027`;
export const GUIDE = `${process.env.PUBLIC_URL}/assets/odf-2027-fasting-guide.pdf`;

export const FIRST_DATE = 10;
export const FAST_DATES = Array.from(
  { length: 19 },
  (_, index) => FIRST_DATE + index
);

export const WHY_REASONS = [
  {
    photo: 'why-path',
    lit: 'lit-top',
    title: 'Turning back to God',
    gist: 'God loved us first. Fasting is a way to repent: to turn from our old mindset, habits, fears and sin, toward our heavenly Father.',
    verse: [
      '“Even now,” says the Lord, “Turn and come to Me with all your heart [in genuine repentance], With fasting and weeping and mourning [until every barrier is removed and the broken fellowship is restored].”',
    ],
    cite: 'Joel 2:12 AMP',
    booklet:
      'Since God has demonstrated love for us first, fasting is a way to restore our relationship with Him through repentance. To repent means to decide to turn away from our old mindset, habits, fears, sin, and turn toward our heavenly Father.',
  },
  {
    photo: 'why-secret',
    lit: 'lit-bottom',
    title: 'Thinking less of ourselves and more of God',
    gist: 'Fasting isn’t for others to see, and it doesn’t earn God’s acceptance. He already accepts us because Jesus died for us.',
    verse: [
      '“And when you fast, do not look gloomy like the hypocrites, for they disfigure their faces that their fasting may be seen by others. Truly, I say to you, they have received their reward. But when you fast, anoint your head and wash your face, that your fasting may not be seen by others but by your Father who is in secret. And your Father who sees in secret will reward you.”',
    ],
    cite: 'Matthew 6:16-18 ESV',
    booklet:
      'We want to shift our focus from ourselves to God. Matthew 6:16-18 reminds us that fasting isn’t for others to see, but an act of devotion to focus more on Him and less of ourselves. It isn’t about earning God’s acceptance, it’s setting aside time to dwell on the truth that He already accepts us because Jesus died for us.',
  },
  {
    photo: 'why-curtain',
    lit: 'lit-top',
    title: 'Seeking God’s will',
    gist: 'Fasting sets our priorities aside and puts God first. It blocks out the noise so we can listen to Him clearly.',
    verse: [
      '“While they were worshiping the Lord and fasting, the Holy Spirit said, “Set apart for me Barnabas and Saul for the work to which I have called them.” Then after fasting and praying they laid their hands on them and sent them off.”',
    ],
    cite: 'Acts 13:2-3 ESV',
    booklet:
      'Fasting is a process of setting aside our priorities and making God our first priority. God has an amazing plan for us to take part in His great work, but often the noise in the world makes it difficult to hear what it is that God is trying to say. Fasting blocks out the noise and allows us to listen to God clearly.',
  },
  {
    photo: 'why-wilderness',
    lit: 'lit-bottom',
    title: 'Overcoming temptations',
    gist: 'A spiritual war is happening around us. Prayer and fasting draw us closer to God and strengthen us to resist temptation.',
    verse: [
      '“I will give you the glory of these kingdoms and authority over them,” the devil said, “because they are mine to give to anyone I please. I will give it all to you if you will worship me.” Jesus replied, “The Scriptures say, ‘You must worship the Lord your God and serve only him.’”',
      'Jesus responded, “The Scriptures also say, ‘You must not test the Lord your God.’” When the devil had finished tempting Jesus, he left him until the next opportunity came.',
    ],
    cite: 'Luke 4:6-8,12-13 NLT',
    booklet:
      'Whether we realize it or not, a spiritual war is happening around us. Satan pulls us toward the easy, destructive path, while the Holy Spirit helps us obey God. Prayer and fasting draw us closer to Him and strengthen us to resist temptation.',
  },
];

export const FAST_LEVELS = [
  { id: 'first', label: 'First time' },
  { id: 'more', label: 'Second time/more' },
];

export const FAST_WEEKS = [
  {
    week: 'Week 1',
    dates: '10 to 16 Jan',
    first: 'No meat',
    more: '1 meal a day',
  },
  {
    week: 'Week 2',
    dates: '17 to 23 Jan',
    first: 'No meat',
    more: '1 meal a day',
  },
  {
    week: 'Week 3',
    dates: '24 to 28 Jan',
    first: '1 meal a day',
    more: 'Liquids only',
  },
];

export const FEAST_WAYS = [
  {
    title: 'Read the Bible',
    text: 'Learn about what God is trying to say by routinely reading His word.',
  },
  {
    title: 'Pray and meditate',
    text: 'Spend quiet time talking and listening to God.',
  },
  {
    title: 'Be in nature',
    text: 'Be in awe of God’s creation to internalize His greatness.',
  },
  {
    title: 'Reflect and journal',
    text: 'Write down what God is speaking to you about and share with others.',
  },
];

export const SHARE_TIPS = [
  {
    title: 'Explain the purposes of the fast',
    text: 'Share your conviction and what you’re praying for. It keeps the focus on God.',
  },
  {
    title: 'Let people know you’re logging off',
    text: 'Before you start, give them another way to reach you.',
  },
  {
    title: 'Find other ways to connect',
    text: 'Go for a walk, play board games, or run errands together.',
  },
];
