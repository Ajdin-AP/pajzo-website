import PolicyShell from './PolicyShell';
import { policyFor } from './policies';

const meta = policyFor('luniva')!;

const LunivaPolicy = () => (
  <PolicyShell meta={meta}>
    <p>
      Luniva is made by Ajdin Pajazetović (Pajzo). This policy explains what
      happens to your information when you use the app. It is written to be
      read, not to be survived.
    </p>

    <h2>The short version</h2>
    <p>
      Luniva has no accounts, no sign-up, no analytics, no advertising, and no
      tracking of any kind. There is no server that belongs to us. Everything
      you write (your prayers, tasks, Qur&rsquo;an reading, dhikr, journal and
      reflections) is stored on your own device, and we never see it. The one
      exception is a message you choose to send us from the app (Settings →
      Send feedback). That reaches us as an email, and it contains only what you
      write plus, if you leave the switch on, a line about your app and device.
    </p>

    <h2>What Luniva stores on your device</h2>
    <p>All of it stays on your iPhone, in the app&rsquo;s own private storage:</p>
    <ul>
      <li>
        Your prayer records, tasks, Qur&rsquo;an reading log, dhikr counts and
        streaks
      </li>
      <li>
        Your morning check-in and evening reflection, including anything you
        write
      </li>
      <li>
        Your settings: calculation method, madhab, language, appearance,
        reminders, widget and Lock Screen preferences
      </li>
      <li>
        Your chosen location for prayer times (city name, coordinates and time
        zone)
      </li>
    </ul>
    <p>
      You can export all of it as a JSON file at any time (Settings → Data), and
      you can delete any day&rsquo;s entries from inside the app. Deleting the
      app removes everything it stored on the device.
    </p>

    <h2>Location</h2>
    <p>
      Luniva uses your location for one purpose: calculating accurate prayer
      times and pointing the Qibla compass. Location is requested only while you
      are using the app, at approximate accuracy (to within about 100 metres,
      never continuous GPS tracking).
    </p>
    <p>
      Your coordinates are stored on your device only and are used to compute
      prayer times on your device. They are never sent to us, and we have no way
      to see them.
    </p>
    <p>
      When you pick a location, iOS&rsquo;s own geocoding service is used to
      turn the coordinates into a city name so the app can show it to you. That
      lookup is performed by Apple under Apple&rsquo;s privacy policy. You can
      also enter a city or coordinates by hand and skip this entirely. If you
      decline location access, the app keeps working; you simply set your
      location manually.
    </p>

    <h2>iCloud sync (optional)</h2>
    <p>
      If your device is signed in to iCloud, Sync with iCloud is on unless you
      switch it off (Settings → Data), and your Luniva data is copied to your own private iCloud storage so your devices stay in step.
      That data lives in your personal Apple account, governed by
      Apple&rsquo;s privacy policy. We cannot access it, and it is not shared
      with us or anyone else. Turning the setting off stops syncing; you can
      remove the stored file at any time through iOS Settings → your name →
      iCloud → Manage Storage.
    </p>

    <h2>Qur&rsquo;an text</h2>
    <p>
      The Qur&rsquo;an text and translations are fetched from
      QuranEnc.com (<code>quranenc.com</code>) and then cached on your device
      so the app works offline. These requests contain only which page and
      translation are being requested. No personal information, and nothing you
      have written, is included. As with any internet request, the service can
      see your device&rsquo;s IP address. QuranEnc.com&rsquo;s own privacy policy
      applies to that request. You can download the whole muṣḥaf once (Settings
      → Qur&rsquo;an) after which the app needs no network for reading at all.
    </p>

    <h2>AI features (optional)</h2>
    <p>
      Luniva 1.0 has two optional AI features: Ask, which answers questions
      about the religion from the app&rsquo;s own library of verified texts, and
      an understanding check for what you have read of the Qur&rsquo;an. They
      are only offered on iPhones that support Apple Intelligence, and you can
      switch them off at any time in Settings → Intelligence.
    </p>
    <p>
      Both run on Apple Intelligence, Apple&rsquo;s language model on your
      iPhone. Your questions, notes and answers are processed on the device and
      are not sent to us, to Apple or to anyone else. Luniva does not use any
      cloud AI provider.
    </p>
    <p>
      Earlier test versions of Luniva let you add your own key for a cloud AI
      provider. That option has been removed, and any key saved by an earlier
      version is erased from your device&rsquo;s Keychain when you open the app.
    </p>

    <h2>Notifications, alarms, widgets and Lock Screen</h2>
    <p>
      Prayer reminders, remembrance reminders and the Fajr and suḥūr alarms are
      local notifications and alarms scheduled by your device. There is no push
      server and no notification token is sent anywhere.
    </p>
    <p>
      If you use the Apple Watch app, your iPhone sends it what it needs to show
      today&rsquo;s prayer times (your coordinates, calculation settings and
      which prayers you have marked) over Apple&rsquo;s own connection between
      your paired devices. It is not sent to us or to anyone else.
    </p>
    <p>
      Widgets, the Lock Screen Live Activity and the Dynamic Island read a small
      summary of today&rsquo;s data &mdash; the coming prayer, its time, and
      which prayers you have marked &mdash; through a private app group on your
      device. That data never leaves the device, and nothing about it is sent to
      us or to anyone else.
    </p>

    <h2>Feedback you send</h2>
    <p>
      Settings → Send feedback (and a page in the welcome) lets you report a
      problem, a wrong translation or an idea. Nothing is sent unless you write
      a message and tap Send.
    </p>
    <p>
      What is sent: the kind of note you picked (problem, translation, idea,
      other), the message you wrote, and when you wrote it. If you leave
      &ldquo;Include app and device details&rdquo; on, it also includes the
      Luniva version, your device model (for example &ldquo;iPhone&rdquo;), its
      iOS version, the app language and the school (madhab) you chose. The exact
      line is shown to you on the form before you send it. No name, email
      address, location or anything else from the app is included, unless you
      type it into the message yourself.
    </p>
    <p>
      How it is sent: the message goes from your iPhone to Web3Forms
      (<code>web3forms.com</code>), a form-delivery service, which forwards it
      to us by email at info@pajzo.com. Web3Forms handles it under its own
      privacy policy, and like any internet service it can see your
      device&rsquo;s IP address. If you are offline, the message waits on your
      device and is sent automatically once you are back online.
    </p>
    <p>
      What we do with it: we read it, use it only to fix and improve Luniva, and
      never share or sell it. You can ask us to delete a message you sent by
      writing to info@pajzo.com.
    </p>

    <h2>Supporting Luniva</h2>
    <p>
      If you choose to support Luniva with a donation, the app opens
      Stripe&rsquo;s payment page in your browser. The payment is handled by
      Stripe under its own privacy policy. Luniva itself never sees or stores
      your card or payment details.
    </p>

    <h2>What we do not do</h2>
    <ul>
      <li>
        We do not operate any server, and we do not collect, transmit or store
        your personal data. The only thing we ever receive is feedback you
        choose to send, as described above.
      </li>
      <li>
        We do not use analytics, crash reporting SDKs, advertising, advertising
        identifiers, or any third-party tracking library. The app contains no
        third-party SDKs at all.
      </li>
      <li>
        We do not create user profiles, and we do not sell, rent or share
        personal data, and we receive none apart from feedback you send us.
      </li>
    </ul>

    <h2>Children</h2>
    <p>
      Luniva is suitable for general audiences and does not knowingly collect
      personal information from anyone, including children.
    </p>

    <h2>Your rights</h2>
    <p>
      Because your information stays on your device (and, if you choose, in your
      own iCloud account), you keep direct control of it: you can view, edit,
      export and delete everything from inside the app or by deleting the app.
    </p>
    <p>
      If you are in the European Economic Area or the United Kingdom, data
      protection law gives you rights of access, correction, erasure,
      restriction and portability. The only information we hold is
      feedback you have sent us. You can ask us to see, correct or delete it at
      any time by writing to info@pajzo.com. Everything else stays on your own
      device, and you are welcome to contact us with any question, and we will help you exercise
      those rights against the data you hold on your own device.
    </p>

    <h2>Beta (TestFlight)</h2>
    <p>
      If you are using Luniva through TestFlight, Apple collects information
      about your participation and app crashes and shares aggregate crash and
      usage data with the developer under Apple&rsquo;s own privacy policy. That
      is Apple&rsquo;s process, not ours, and it does not include the contents of
      your journal, reflections or any other data you enter in the app.
    </p>

    <h2>Changes to this policy</h2>
    <p>
      If this policy changes, the new version will be posted here with an
      updated date. Material changes will be noted in the app.
    </p>

    <h2>Contact</h2>
    <p>Questions about this policy or about privacy in Luniva:</p>
    <p>
      <a className="inline" href="mailto:info@pajzo.com">
        info@pajzo.com
      </a>
      <br />
      Ajdin Pajazetović (Pajzo)
    </p>
  </PolicyShell>
);

export default LunivaPolicy;
