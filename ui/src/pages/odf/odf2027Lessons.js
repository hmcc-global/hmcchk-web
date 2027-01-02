import InviteNote from './InviteNote';

const LESSONS = [
  {
    id: 'why',
    number: '02',
    label: 'The purpose',
    title: (
      <>
        Why do we <em>fast?</em>
      </>
    ),
    intro:
      'Fasting is a spiritual discipline where we abstain from things we usually hunger and crave for to express our desire to be filled with God’s love and receive what He prepared and promised for us.',
    pages: [
      {
        title: 'Turning back to God',
        body: (
          <p>
            God loved us first. Through repentance we turn away from old habits,
            fears and sin and return to our heavenly Father with all our heart.
          </p>
        ),
        cite: 'Joel 2:12',
      },
      {
        title: 'Thinking less of ourselves and more of God',
        body: (
          <p>
            Fast quietly, away from the eyes of others. We can spend that time
            dwelling on the truth that God already accepts us because Jesus died
            for us.
          </p>
        ),
        cite: 'Matthew 6:16–18',
      },
      {
        title: 'Seeking God’s will',
        body: (
          <p>
            As the church worshipped and fasted, the Holy Spirit called Barnabas
            and Saul to His work. Setting aside our priorities quiets the noise
            so we can hear God clearly.
          </p>
        ),
        cite: 'Acts 13:2–3',
      },
      {
        title: 'Overcoming temptations',
        body: (
          <p>
            Jesus answered temptation with Scripture. When the easy path pulls
            us away from God, prayer and fasting draw us closer to Him. The Holy
            Spirit helps us obey.
          </p>
        ),
        cite: 'Luke 4:6–8, 12–13',
      },
    ],
  },
  {
    id: 'fast',
    number: '03',
    label: 'Making room',
    title: (
      <>
        How do <br />
        we <em>fast?</em>
      </>
    ),
    illustration: {
      viewBox: '0 0 320 130',
      ink: 'M10 116H310 M56 58Q160 69 264 58Q244 109 189 110V116H131V110Q76 109 56 58ZM56 58Q160 45 264 58 M122 42L104 23M198 42L216 23M160 31V3',
      star: { x: 160, y: 55 },
    },
    pages: [
      {
        title: 'Make room for God',
        body: (
          <>
            <p>
              The purpose of fasting is to build our relationship with God. Pray
              and discern a realistic plan that challenges you and requires a
              step of faith.
            </p>
            <p>
              Consider a <strong>non-food fast</strong> from video games or
              social media. Revisit your plan each week. What are you learning
              to depend on God for?
            </p>
          </>
        ),
      },
      {
        title: 'A suggested plan',
        body: (
          <p>
            Adapt the booklet’s examples to your health and circumstances. You
            can choose a non-food fast for all 19 days. If you have health
            concerns, speak with a healthcare professional before changing your
            diet.
          </p>
        ),
      },
      {
        title: 'First time',
        body: (
          <>
            <p>
              <b>10–16 and 17–23 January</b>
              <br />
              No meat, no social media.
            </p>
            <p>
              <b>24–28 January</b>
              <br />
              One meal a day, no social media.
            </p>
          </>
        ),
      },
      {
        title: 'Second time or more',
        body: (
          <>
            <p>
              <b>10–16 and 17–23 January</b>
              <br />
              One meal a day, no social media.
            </p>
            <p>
              <b>24–28 January</b>
              <br />
              The booklet lists liquids only and no social media. Food
              restriction is optional.
            </p>
          </>
        ),
      },
    ],
  },
  {
    id: 'feast',
    number: '04',
    label: 'Time with God',
    title: (
      <>
        How do <br />
        we <em>feast?</em>
      </>
    ),
    illustration: {
      viewBox: '0 0 320 140',
      ink: 'M8 132Q90 108 160 135Q230 108 312 132L284 58Q213 41 160 70Q107 41 36 58L8 132M160 70V135 M18 118Q81 97 151 123 M302 118Q239 97 169 123 M160 57Q161 15 201 10Q201 44 160 47Q117 49 116 13Q155 17 160 47',
    },
    pages: [
      {
        title: 'Choose a practice',
        body: (
          <>
            <p>
              While we fast from the things we easily depend on, we also feast
              on things that enrich us spiritually.
            </p>
            <p>
              Think about the next time you’d reach for your phone. How might
              you use those minutes to connect with God?
            </p>
          </>
        ),
      },
      {
        title: 'Read the Bible',
        body: (
          <p>
            Open today’s passage. Try SOAP each morning. Write out Scripture,
            note an Observation, consider an Application and respond in Prayer.
          </p>
        ),
      },
      {
        title: 'Pray and meditate',
        body: (
          <p>
            Sit in silence. Listen to God, then pray for someone by name. Record
            your praises, requests and answered prayers in your prayer journal.
          </p>
        ),
      },
      {
        title: 'Be in nature',
        body: (
          <p>
            Take a walk without headphones. Pause to notice one detail of God’s
            creation and thank Him for what it reveals about His greatness.
          </p>
        ),
      },
      {
        title: 'Reflect and journal',
        body: (
          <p>
            Before bed, write down what God is speaking to you about. Share one
            reflection with a friend this week.
          </p>
        ),
      },
    ],
  },
  {
    id: 'connect',
    number: '05',
    label: 'Community',
    title: (
      <>
        Sharing <em>with others</em>
      </>
    ),
    illustration: {
      viewBox: '0 0 320 150',
      ink: 'M74 62L160 4L246 62V146H74V62L160 116L246 62M74 146L141 104M179 104L246 146M100 78V37H220V78',
      star: { x: 160, y: 71 },
    },
    pages: [
      {
        title: 'Share your fast',
        body: (
          <p>
            Fasting isn’t an isolating experience. Share why you’re fasting and
            what you’re praying for with friends and family, including those who
            don’t yet know Jesus.
          </p>
        ),
      },
      {
        title: 'Stay in touch',
        body: (
          <p>
            Before logging off, tell people how to reach you. Beyond meals, go
            for a walk, play board games or run errands together.
          </p>
        ),
      },
      {
        title: 'Invite a LIFE Group friend',
        body: <InviteNote />,
      },
    ],
  },
];

export default LESSONS;
