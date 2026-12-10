export const COMPANY_INFO = {
  name: 'Riders for Health Nigeria Limited',
  rcNumber: 'RC 943968',
  shortName: 'RFH Nigeria',
  appName: 'Riders',
  packageId: 'com.ridersscl.app',
  address: '54, 4th Avenue, Gwarinpa, Abuja, Nigeria',
  email: 'enquiries.ng@riders.org',
  effectiveDate: 'Dec 9, 2026',
};

export const LEGAL_TABS = [
  {
    key: 'privacy',
    label: 'Privacy Policy',
    shortLabel: 'Privacy',
    path: '/privacy-policy',
  },
  {
    key: 'terms',
    label: 'Terms of Service',
    shortLabel: 'Terms',
    path: '/terms-of-service',
  },
  {
    key: 'cookies',
    label: 'Cookie Policy',
    shortLabel: 'Cookies',
    path: '/cookie-policy',
  },
  {
    key: 'data-safety',
    label: 'Play Store Data Safety',
    shortLabel: 'Data Safety',
    path: '/data-safety',
  },
];

export const DATA_SAFETY_ROWS = [
  {
    category: 'Location',
    dataType: 'Precise location',
    collected: 'Yes (drivers/riders, on-duty)',
    shared: 'No (used in-app; Google Maps SDK processes it to render/route)',
    purpose: 'App functionality (dispatch, tracking)',
  },
  {
    category: 'Location',
    dataType: 'Approximate location',
    collected: 'Yes',
    shared: 'No',
    purpose: 'App functionality',
  },
  {
    category: 'Personal info',
    dataType: 'Name',
    collected: 'Yes',
    shared: 'Yes — with client/program partner, for delivery records',
    purpose: 'Account management, app functionality',
  },
  {
    category: 'Personal info',
    dataType: 'Phone number',
    collected: 'Yes',
    shared: 'No',
    purpose: 'Account management, communications',
  },
  {
    category: 'Personal info',
    dataType: 'Email address',
    collected: 'Yes',
    shared: 'No',
    purpose: 'Account management, communications',
  },
  {
    category: 'Personal info',
    dataType: 'User IDs / account credentials',
    collected: 'Yes',
    shared: 'No',
    purpose: 'Account management',
  },
  {
    category: 'Photos',
    dataType: 'Proof-of-delivery photos',
    collected: 'Yes',
    shared: 'Yes — with client/program partner',
    purpose: 'App functionality, analytics (none)',
  },
  {
    category: 'App activity',
    dataType: 'App interactions',
    collected: 'Yes',
    shared: 'No',
    purpose: 'Analytics, app functionality',
  },
  {
    category: 'App activity',
    dataType: 'In-app search/other actions',
    collected: 'Only if applicable',
    shared: 'No',
    purpose: 'App functionality',
  },
  {
    category: 'App info and performance',
    dataType: 'Crash logs, diagnostics',
    collected: 'Yes',
    shared: 'No',
    purpose: 'Analytics',
  },
  {
    category: 'Device or other IDs',
    dataType: 'Device identifiers',
    collected: 'Yes',
    shared: 'No',
    purpose: 'App functionality, analytics',
  },
];

export const COOKIE_TABLE_ROWS = [
  {
    type: 'Strictly necessary / session',
    purpose: 'Keep you signed in, maintain security, enable core dispatch/tracking features',
    example: 'Authentication token, session identifier',
  },
  {
    type: 'Preference',
    purpose: 'Remember in-app settings (e.g., language, default view)',
    example: 'Local storage of display preferences',
  },
  {
    type: 'Analytics / diagnostics',
    purpose: 'Understand app performance, crashes, and usage patterns to improve the App',
    example: 'Device/app activity logs (see Privacy Policy, Section 2)',
  },
];

export const DATA_SAFETY_CHECKLIST = [
  {
    id: 'host-privacy-url',
    text: 'Host the Privacy Policy at a public, stable URL (required field in Play Console — cannot be a doc link or PDF behind a login)',
  },
  {
    id: 'confirm-sdks',
    text: 'Confirm whether any additional SDKs are integrated (push notifications, crash/analytics, cloud hosting) and update the Privacy Policy, Cookie Policy, and this Data Safety table to name them',
  },
  {
    id: 'confirm-deletion-flow',
    text: 'Confirm the in-app account-deletion flow, or commit to the email-based process, and reflect it in Play Console',
  },
  {
    id: 'confirm-encryption',
    text: "Have engineering confirm encryption-in-transit and at-rest practices match what's declared here",
  },
  {
    id: 'privacy-contact-email',
    text: 'Add a direct privacy/data-protection contact email if different from enquiries.ng@riders.org',
  },
  {
    id: 'legal-review',
    text: 'Have RFH Nigeria management/legal review all four documents (Privacy Policy, Terms of Service, Cookie Policy, this Data Safety reference) before publishing',
  },
];

export const LEGAL_DOCUMENTS = {
  privacy: {
    key: 'privacy',
    title: 'Riders App — Privacy Policy',
    subtitle:
      'How Riders for Health Nigeria Limited collects, uses, discloses, and protects information through the Riders mobile application.',
    badge: 'Effective Dec 9, 2026',
    sections: [
      {
        id: 'introduction',
        title: '1. Introduction and Scope',
        blocks: [
          {
            type: 'p',
            text: 'This Privacy Policy explains how Riders for Health Nigeria Limited (RC 943968), a company incorporated in Abuja, Nigeria ("RFH Nigeria," "we," "us," or "our"), collects, uses, discloses, and protects information through the Riders mobile application (package ID com.ridersscl.app) (the "App"). The App supports last-mile logistics operations, including delivery dispatch, route tracking, and proof-of-delivery for healthcare commodity distribution.',
          },
          {
            type: 'p',
            text: 'This Policy applies to all users of the App, including RFH Nigeria staff, drivers/riders, dispatch personnel, and any authorized partner or client users granted access (collectively, "Users"). By creating an account or using the App, you agree to the collection and use of information as described here. If you do not agree, please do not use the App.',
          },
          {
            type: 'p',
            text: 'This Policy is written to meet the requirements of Google Play\'s Developer Program Policies (including the Data Safety section) and the Nigeria Data Protection Act, 2023 ("NDPA") and its implementing regulations.',
          },
        ],
      },
      {
        id: 'information-collected',
        title: '2. Information We Collect',
        blocks: [
          {
            type: 'p',
            text: 'The App requires a user account (sign-in) for both staff/driver Users and client Users. We collect:',
          },
          { type: 'h4', text: 'Account and personal information' },
          {
            type: 'ul',
            items: [
              'Full name, phone number, email address',
              'Role/designation (e.g., driver, dispatcher, client contact) and employer or organization',
              'Password (stored in hashed/encrypted form) or sign-in credentials',
            ],
          },
          { type: 'h4', text: 'Location data' },
          {
            type: 'ul',
            items: [
              'Precise (GPS) and approximate location of the device while the App is in active use, and, for driver/rider accounts, during active delivery runs, to support route tracking, dispatch, and fleet visibility',
            ],
          },
          { type: 'h4', text: 'Delivery and shipment data' },
          {
            type: 'ul',
            items: [
              'Consignment and waybill details, pickup/delivery addresses, delivery status and timestamps',
              'Proof-of-delivery records: photos, electronic signatures, recipient name',
            ],
          },
          { type: 'h4', text: 'Device and app activity data' },
          {
            type: 'ul',
            items: [
              'Device identifiers, device model, operating system version, app version',
              'Crash logs, diagnostic and performance data',
              'In-app usage events (e.g., screens visited, actions taken) for troubleshooting and service improvement',
            ],
          },
          {
            type: 'p',
            text: "We do not knowingly collect more information than is necessary to operate the App's logistics functions.",
          },
        ],
      },
      {
        id: 'how-we-use',
        title: '3. How We Use Information',
        blocks: [
          { type: 'p', text: 'We use the information collected to:' },
          {
            type: 'ul',
            items: [
              'Create and manage User accounts and authenticate sign-in',
              'Assign, dispatch, route, and track deliveries in real time',
              'Generate proof-of-delivery records and resolve delivery disputes',
              'Communicate with Users about deliveries, account issues, or service updates',
              "Monitor, maintain, and improve the App's performance, reliability, and security",
              'Produce operational and client reporting (e.g., delivery status reports to clients such as program partners)',
              "Comply with legal, regulatory, and contractual obligations (including program/donor reporting requirements under RFH Nigeria's logistics contracts)",
            ],
          },
          {
            type: 'p',
            text: 'We do not use User information for unrelated advertising or sell personal information to third parties.',
          },
        ],
      },
      {
        id: 'location-data',
        title: '4. Location Data',
        blocks: [
          { type: 'p', text: "Location data is core to the App's logistics function. We collect:" },
          {
            type: 'ul',
            items: [
              {
                lead: 'Driver/rider accounts:',
                text: 'continuous or periodic GPS location while on an active delivery run or clocked in for dispatch, for fleet tracking, route optimization, and delivery verification',
              },
              {
                lead: 'Client accounts:',
                text: 'location may be used to display delivery/consignment status on a map, and, where provided, to set pickup/delivery addresses',
              },
            ],
          },
          {
            type: 'p',
            text: 'Location collection for drivers/riders may continue while the App runs in the background during an active shift, so that dispatch and safety monitoring remain accurate; it stops when the shift or delivery run ends. Users can disable location permissions through their device settings, but this will prevent core dispatch, tracking, and proof-of-delivery features from working.',
          },
          {
            type: 'p',
            text: "We use a third-party mapping service, Google Maps, to render maps, calculate routes, and geocode addresses. Google processes location and address data submitted through the Maps SDK/APIs in accordance with Google's own privacy policy.",
          },
        ],
      },
      {
        id: 'sharing-disclosure',
        title: '5. Sharing and Disclosure',
        blocks: [
          {
            type: 'p',
            text: 'We do not sell User information. We may share information in the following circumstances:',
          },
          {
            type: 'ul',
            items: [
              {
                lead: 'Within RFH Nigeria:',
                text: 'with authorized staff (e.g., dispatch, operations, finance) who need it to run logistics operations',
              },
              {
                lead: 'With client/program partners:',
                text: "delivery status, proof-of-delivery records, and related reporting may be shared with the client or program for whom a delivery is performed (e.g., under RFH Nigeria's 3PL subcontracts), limited to what is needed for that engagement",
              },
              {
                lead: 'With service providers:',
                text: 'third parties that process data on our behalf, currently including Google (Google Maps, for mapping and routing); we may add providers for push notifications, crash reporting, analytics, or cloud hosting as the App evolves, and will update this Policy accordingly',
              },
              {
                lead: 'For legal reasons:',
                text: 'where required by law, regulation, court order, or to protect the rights, safety, or property of RFH Nigeria, our Users, or the public',
              },
              {
                lead: 'Business transfers:',
                text: 'in connection with a merger, acquisition, or sale of assets, subject to continued protection of personal information',
              },
            ],
          },
          {
            type: 'p',
            text: 'Any third party we share information with is required to protect it consistently with this Policy and applicable law.',
          },
        ],
      },
      {
        id: 'storage-security',
        title: '6. Data Storage and Security',
        blocks: [
          {
            type: 'p',
            text: 'Account, delivery, and location data are transmitted over encrypted connections (HTTPS/TLS) and stored on secured servers. Access to User data is restricted to personnel and systems that need it to operate the App, and administrative access is logged.',
          },
          {
            type: 'p',
            text: 'While we take reasonable technical and organizational measures to protect information, no method of transmission or storage is 100% secure, and we cannot guarantee absolute security. Users should protect their own sign-in credentials and report any suspected unauthorized account access to us immediately.',
          },
        ],
      },
      {
        id: 'data-retention',
        title: '7. Data Retention',
        blocks: [
          { type: 'p', text: 'We retain:' },
          {
            type: 'ul',
            items: [
              {
                lead: 'Account information:',
                text: 'for as long as the account is active, and for a reasonable period after deactivation to handle disputes, audits, or legal obligations',
              },
              {
                lead: 'Delivery and proof-of-delivery records:',
                text: 'for the period required by our client/program contracts and applicable record-keeping obligations (often several years, consistent with donor/program audit requirements)',
              },
              {
                lead: 'Precise location history:',
                text: 'for a limited operational window (e.g., the current and recent delivery runs), after which it is aggregated or deleted, except where needed for an active dispute or investigation',
              },
              {
                lead: 'Device/crash/diagnostic logs:',
                text: 'for a limited period sufficient for troubleshooting, then deleted or anonymized',
              },
            ],
          },
          {
            type: 'p',
            text: 'When information is no longer needed for these purposes, we delete it or render it anonymous.',
          },
        ],
      },
      {
        id: 'your-rights',
        title: '8. Your Rights',
        blocks: [
          {
            type: 'p',
            text: 'Under the Nigeria Data Protection Act, 2023 and its regulations, you have the right to:',
          },
          {
            type: 'ul',
            items: [
              'Be informed about how your personal data is processed',
              'Access the personal data we hold about you',
              'Request correction of inaccurate or incomplete data',
              'Request deletion of your personal data, subject to our legal and contractual retention obligations (e.g., program/donor audit records)',
              'Object to or request restriction of certain processing',
              'Withdraw consent where processing is based on consent, without affecting processing already carried out',
              'Lodge a complaint with the Nigeria Data Protection Commission (NDPC)',
            ],
          },
          {
            type: 'p',
            text: 'To exercise any of these rights, contact us using the details in Section 11. We will respond within the timeframe required by applicable law.',
          },
        ],
      },
      {
        id: 'childrens-privacy',
        title: "9. Children's Privacy",
        blocks: [
          {
            type: 'p',
            text: 'The App is a business logistics tool intended for use by adult staff, drivers/riders, and authorized client representatives. It is not directed at children, and we do not knowingly collect personal information from anyone under 18. If we learn that we have inadvertently collected such information, we will delete it promptly.',
          },
        ],
      },
      {
        id: 'changes',
        title: '10. Changes to This Policy',
        blocks: [
          {
            type: 'p',
            text: 'We may update this Privacy Policy from time to time to reflect changes in the App, our practices, or legal requirements. We will post the revised Policy in the App and/or on our website with an updated effective date. Continued use of the App after changes take effect constitutes acceptance of the revised Policy.',
          },
        ],
      },
      {
        id: 'contact',
        title: '11. Contact Us',
        blocks: [
          {
            type: 'contact',
          },
          {
            type: 'deletion-cta',
          },
        ],
      },
    ],
  },

  terms: {
    key: 'terms',
    title: 'Riders App — Terms of Service',
    subtitle:
      'Terms governing access to and use of the Riders mobile application provided by Riders for Health Nigeria Limited.',
    badge: 'Effective Dec 9, 2026',
    sections: [
      {
        id: 'acceptance',
        title: '1. Acceptance of Terms and Eligibility',
        blocks: [
          {
            type: 'p',
            text: 'These Terms of Service ("Terms") govern your access to and use of the Riders mobile application (package ID com.ridersscl.app) (the "App"), provided by Riders for Health Nigeria Limited (RC 943968), a company incorporated in Abuja, Nigeria ("RFH Nigeria," "we," "us," or "our").',
          },
          {
            type: 'p',
            text: 'The App is provided for use by RFH Nigeria staff and drivers/riders, and by authorized client organizations and their representatives (collectively, "Users," "you"). You must be at least 18 years old and have the legal capacity to enter into these Terms. By creating an account or otherwise using the App, you accept these Terms. If you do not accept them, do not use the App.',
          },
          {
            type: 'p',
            text: 'If you are accessing the App on behalf of an organization (e.g., a client), you represent that you are authorized to bind that organization to these Terms.',
          },
        ],
      },
      {
        id: 'description',
        title: '2. Description of Service',
        blocks: [
          { type: 'p', text: 'The App is a logistics management tool that enables:' },
          {
            type: 'ul',
            items: [
              'Dispatch, routing, and real-time tracking of deliveries',
              'Recording of proof-of-delivery (photos, signatures, timestamps)',
              'Visibility of delivery/consignment status to client Users',
              'Communication and reporting between RFH Nigeria, its drivers/riders, and clients',
            ],
          },
          {
            type: 'p',
            text: "The App is intended for business/operational use in connection with RFH Nigeria's third-party logistics (3PL) services, including distribution of pharmaceutical, health commodity, and other cargo. We may add, change, or remove features at any time.",
          },
        ],
      },
      {
        id: 'accounts',
        title: '3. Accounts and Sign-In',
        blocks: [
          {
            type: 'p',
            text: "The App requires a registered account to sign in. Accounts may be issued to RFH Nigeria staff/drivers or to client organizations' authorized representatives, typically provisioned or approved by RFH Nigeria.",
          },
          { type: 'p', text: 'You agree to:' },
          {
            type: 'ul',
            items: [
              'Provide accurate, current information when creating your account',
              'Keep your sign-in credentials confidential and not share your account with others',
              'Notify us promptly of any unauthorized use of your account or suspected security breach',
              'Use only the account(s) assigned to you for your role',
            ],
          },
          {
            type: 'p',
            text: 'You are responsible for all activity that occurs under your account, except activity you can show resulted from our failure to secure the App.',
          },
        ],
      },
      {
        id: 'responsibilities',
        title: '4. User Responsibilities and Acceptable Use',
        blocks: [
          { type: 'p', text: 'You agree not to:' },
          {
            type: 'ul',
            items: [
              'Use the App for any unlawful purpose or in breach of any applicable law or regulation',
              'Falsify delivery, location, or proof-of-delivery records',
              'Attempt to access accounts, data, or systems you are not authorized to access',
              'Reverse engineer, decompile, or tamper with the App or interfere with its normal operation',
              'Upload content that is defamatory, harassing, or infringes the rights of others',
            ],
          },
          {
            type: 'p',
            text: "Drivers/riders must comply with applicable road traffic laws at all times; the App's navigation and tracking features do not relieve you of responsibility for safe operation of any vehicle. Do not interact with the App while driving in a manner that is unsafe or unlawful.",
          },
        ],
      },
      {
        id: 'location-services',
        title: '5. Location Services',
        blocks: [
          {
            type: 'p',
            text: 'Core App functions (dispatch, route tracking, delivery verification) depend on location access. By using the App, driver/rider Users consent to the App collecting GPS location while on duty or on an active delivery run, as described in our Privacy Policy. Disabling location permissions will limit or disable these core features.',
          },
        ],
      },
      {
        id: 'third-party',
        title: '6. Third-Party Services',
        blocks: [
          {
            type: 'p',
            text: "The App uses Google Maps for mapping, routing, and geocoding. Your use of mapping features is also subject to Google's applicable terms of service. We are not responsible for the availability, accuracy, or performance of third-party services we do not control. We may integrate additional third-party services (e.g., push notification, crash reporting, or cloud hosting providers) in the future and will update our Privacy Policy accordingly.",
          },
        ],
      },
      {
        id: 'intellectual-property',
        title: '7. Intellectual Property',
        blocks: [
          {
            type: 'p',
            text: 'The App, including its software, design, logos, and content (excluding User-submitted data), is owned by or licensed to RFH Nigeria and is protected by applicable intellectual property laws. We grant you a limited, non-exclusive, non-transferable, revocable license to use the App for its intended business purpose. You may not copy, modify, distribute, sell, or lease any part of the App, or reverse engineer it, except as permitted by law.',
          },
        ],
      },
      {
        id: 'disclaimers',
        title: '8. Disclaimers and Limitation of Liability',
        blocks: [
          {
            type: 'p',
            text: 'The App is provided "as is" and "as available." To the fullest extent permitted by law, RFH Nigeria disclaims all warranties, express or implied, including fitness for a particular purpose, non-infringement, and uninterrupted or error-free operation. We do not guarantee the accuracy of mapping, routing, or location data, which may be affected by network connectivity, GPS signal, or third-party service outages.',
          },
          {
            type: 'p',
            text: 'To the fullest extent permitted by law, RFH Nigeria shall not be liable for any indirect, incidental, special, or consequential damages arising from use of, or inability to use, the App. Nothing in these Terms limits liability that cannot be limited under applicable Nigerian law.',
          },
        ],
      },
      {
        id: 'termination',
        title: '9. Termination',
        blocks: [
          {
            type: 'p',
            text: 'We may suspend or terminate your account or access to the App at any time, with or without notice, if we reasonably believe you have violated these Terms, misused the App, or if your employment/client relationship with RFH Nigeria ends. You may stop using the App and request account deletion at any time by contacting us (Section 12). Provisions that by their nature should survive termination (e.g., intellectual property, disclaimers, limitation of liability) will survive.',
          },
        ],
      },
      {
        id: 'governing-law',
        title: '10. Governing Law',
        blocks: [
          {
            type: 'p',
            text: 'These Terms are governed by and construed in accordance with the laws of the Federal Republic of Nigeria, without regard to conflict-of-law principles. Any dispute arising from these Terms or use of the App shall be subject to the exclusive jurisdiction of the courts of the Federal Capital Territory, Abuja, Nigeria.',
          },
        ],
      },
      {
        id: 'changes',
        title: '11. Changes to These Terms',
        blocks: [
          {
            type: 'p',
            text: 'We may revise these Terms from time to time. We will notify Users of material changes through the App or other reasonable means, with an updated effective date. Continued use of the App after changes take effect constitutes acceptance of the revised Terms.',
          },
        ],
      },
      {
        id: 'contact',
        title: '12. Contact',
        blocks: [{ type: 'contact' }],
      },
    ],
  },

  cookies: {
    key: 'cookies',
    title: 'Riders App — Cookie Policy',
    subtitle:
      'How Riders for Health Nigeria Limited uses cookies and comparable mobile tracking technologies.',
    badge: 'Effective Dec 9, 2026',
    sections: [
      {
        id: 'what-this-covers',
        title: '1. What This Policy Covers',
        blocks: [
          {
            type: 'p',
            text: 'This Cookie Policy explains how Riders for Health Nigeria Limited (RC 943968) ("we," "us," "our") uses cookies and similar tracking technologies in connection with the Riders mobile application (package ID com.ridersscl.app) and any associated website (e.g., a web portal or landing page linked from the App).',
          },
          {
            type: 'p',
            text: 'Mobile apps do not use browser cookies in the traditional sense; instead, the App may use comparable technologies such as local storage, mobile advertising/device identifiers, and SDK-based identifiers (e.g., from Google Maps) to support sign-in sessions, preferences, and core functionality. Where we refer to "cookies" below, this includes these app-equivalent technologies as well as any cookies used on our website.',
          },
        ],
      },
      {
        id: 'types-we-use',
        title: '2. Types We Use',
        blocks: [
          { type: 'cookie-table' },
          {
            type: 'p',
            text: 'We do not currently use cookies or similar technologies for third-party advertising or cross-app tracking.',
          },
        ],
      },
      {
        id: 'third-party-tech',
        title: '3. Third-Party Technologies',
        blocks: [
          {
            type: 'p',
            text: "The App integrates Google Maps for mapping, routing, and geocoding. Google may set its own identifiers or use similar technologies as part of this service, governed by Google's own privacy and cookie practices, which we do not control. If we add further third-party SDKs (e.g., for push notifications, crash reporting, or analytics), we will update this Policy to name them.",
          },
        ],
      },
      {
        id: 'managing-preferences',
        title: '4. Managing Your Preferences',
        blocks: [
          {
            type: 'p',
            text: 'You can control app-level data through your device settings (e.g., disabling location, clearing app storage/cache, or revoking permissions), though doing so may disable core features such as dispatch, tracking, and proof-of-delivery. If the App links to a website that uses browser cookies, that site will provide its own cookie consent/management controls.',
          },
        ],
      },
      {
        id: 'changes',
        title: '5. Changes to This Policy',
        blocks: [
          {
            type: 'p',
            text: "We may update this Cookie Policy as the App's technology changes. We will post the revised Policy with an updated effective date.",
          },
        ],
      },
      {
        id: 'contact',
        title: '6. Contact',
        blocks: [{ type: 'contact' }],
      },
    ],
  },

  'data-safety': {
    key: 'data-safety',
    title: 'Riders App — Play Store Data Safety Form',
    subtitle:
      'Working reference for completing the Google Play Console Data Safety questionnaire for com.ridersscl.app.',
    badge: 'Updated Dec 9, 2026',
    sections: [
      {
        id: 'purpose',
        title: '1. Purpose of This Document',
        blocks: [
          {
            type: 'p',
            text: "Google Play requires every app to complete a Data Safety declaration in Play Console (App content > Data safety) describing what user data the app collects and shares, and how it is handled. Google does not accept this as an uploaded document — it must be filled in directly in the Play Console questionnaire. This document is a working reference your team can use to answer that questionnaire accurately and consistently for the Riders app (com.ridersscl.app), and should be reviewed against the actual, current behavior of the app's code before submission.",
          },
        ],
      },
      {
        id: 'collection-sharing',
        title: '2. Data Collection and Sharing Summary',
        blocks: [
          { type: 'data-safety-table' },
          {
            type: 'p',
            text: 'In the Play Console form, answer "Is all of the user data collected by your app encrypted in transit?" Yes (HTTPS/TLS), and "Do you provide a way for users to request that their data is deleted?" Yes, per Section 4 below. Mark data as "optional" only where a user can decline it and still use the app meaningfully — for this logistics app, location and account data are generally required, not optional.',
          },
        ],
      },
      {
        id: 'security-practices',
        title: '3. Security Practices',
        blocks: [
          {
            type: 'ul',
            items: [
              'Data is transmitted using encryption in transit (HTTPS/TLS)',
              'Passwords are stored hashed, not in plain text',
              'Access to backend systems is restricted to authorized personnel',
              "We commit to following the Play Families Policy's data handling expectations where applicable (not applicable here, as the app is not directed at children)",
              'We have not committed, as of this draft, to a specific independent security review — confirm with your engineering team whether one has been done, since Play Console asks this directly',
            ],
          },
        ],
      },
      {
        id: 'data-deletion',
        title: '4. Data Deletion',
        blocks: [
          {
            type: 'p',
            text: "Google Play requires an in-app or web-based way for users to request deletion of their account and associated data, even if they can't fully self-serve it. For Riders:",
          },
          {
            type: 'ul',
            items: [
              'Users may request account and data deletion by emailing enquiries.ng@riders.org',
              'We will delete or anonymize personal data within a reasonable period of a verified request, except information we must retain for legal, contractual, or program/donor audit obligations (see Privacy Policy, Section 7)',
            ],
          },
          {
            type: 'p',
            text: 'This deletion process, and its web/in-app entry point, must be reflected in the Play Console "Data deletion" fields before submission.',
          },
          { type: 'deletion-cta' },
        ],
      },
      {
        id: 'before-submit',
        title: '5. Before You Submit — Open Items',
        blocks: [{ type: 'checklist' }],
      },
    ],
  },
};
