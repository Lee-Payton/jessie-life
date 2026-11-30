// Local RMR + VO2 pages. Each entry feeds the shared template,
// the footer "Service areas" list, and the sitemap.

export type ServiceAreaPlace = {
  type: 'City' | 'AdministrativeArea';
  name: string;
};

export type ServiceAreaFaq = {
  question: string;
  answer: string;
};

export type ServiceAreaImage = {
  src: string;
  alt: string;
};

/** City-only copy. Shared testing science stays in the page template. */
export type ServiceAreaLocal = {
  intro: string[];
  whereHeading: string;
  where: string[];
  travelHeading: string;
  travel: string[];
  groupsHeading: string;
  groups: string[];
  image?: ServiceAreaImage;
  imageTodo: string;
};

export type ServiceArea = {
  /** Lowercase hyphenated city segment, e.g. "south-padre-island". */
  slug: string;
  /** Public path. One page covers both RMR and VO2. */
  path: string;
  /** Link text in the footer Service areas list. */
  footerLabel: string;
  name: string;
  h1: string;
  title: string;
  description: string;
  servingLine: string;
  faqHeading: string;
  areaServed: ServiceAreaPlace[];
  faqs: ServiceAreaFaq[];
  local: ServiceAreaLocal;
  /**
   * Direct booking URL for this city. Omitted when the city has no booking
   * link yet; the page then keeps the /locations path.
   */
  bookingUrl?: string;
  /**
   * TODO(jessie): the site does not publish a phone number. Set this if you
   * want telephone in the city JSON-LD.
   */
  telephone?: string;
};

export const serviceAreas: ServiceArea[] = [
  {
    slug: 'south-padre-island',
    path: '/south-padre-island/rmr-vo2-testing',
    footerLabel: 'South Padre Island',
    name: 'South Padre Island',
    h1: 'RMR and VO₂ testing in South Padre Island',
    title: 'RMR and VO₂ Testing in South Padre Island: Jessie.Life',
    description:
      'RMR and VO₂ testing in South Padre Island and the Rio Grande Valley, including Port Isabel, Brownsville, and Harlingen. Fitness and wellness assessments.',
    servingLine: 'Serving South Padre Island and the Rio Grande Valley',
    faqHeading: 'Questions about testing in South Padre Island',
    bookingUrl:
      'https://dotlifeoptimalhealth.practicebetter.io/#/61475f3a398033134419f352/bookings?r=6ab592a976690fd7c82cd881&step=services',
    local: {
      intro: [
        'Metabolic and VO₂ Max testing is currently available in the South Padre Island area, with additional mobile testing opportunities by request.',
        'Public appointments are at Island Fitness in South Padre Island, Texas, through January 12, 2027.',
        'In-home testing is available by request in South Padre Island, Port Isabel, and nearby areas. An additional $75 in-home service fee applies per visit.',
      ],
      whereHeading: 'Where testing happens in South Padre Island',
      where: [
        'Island Fitness in South Padre Island, Texas is open to the public for standalone RMR or VO₂ Max testing, both tests, or the Midlife Metabolism & Hormone Audit.',
        'Prefer to test at home? RMR and VO₂ Max testing are available by request in South Padre Island, Port Isabel, and nearby areas, subject to availability and equipment requirements. Availability and equipment requirements are confirmed before scheduling.',
        'Group testing days are available by request on the host page.',
      ],
      travelHeading: 'Getting to testing in South Padre Island',
      travel: [
        'TODO(jessie): Add the Island Fitness street address, parking, and arrival notes, including how people reach the island from Port Isabel, Brownsville, and Harlingen.',
      ],
      groupsHeading: 'Who this South Padre Island visit is for',
      groups: [
        'Island Fitness members and other people booking a public appointment',
        'People in South Padre Island, Port Isabel, Brownsville, and Harlingen',
        'In-home visits in South Padre Island, Port Isabel, and nearby areas',
      ],
      imageTodo:
        'TODO(jessie): Add a real photo of Island Fitness or testing on South Padre Island. Do not use a stock photo.',
    },
    areaServed: [
      { type: 'City', name: 'South Padre Island' },
      { type: 'AdministrativeArea', name: 'Rio Grande Valley' },
      { type: 'City', name: 'Port Isabel' },
      { type: 'City', name: 'Brownsville' },
      { type: 'City', name: 'Harlingen' },
    ],
    faqs: [
      {
        question: 'Is testing available in South Padre Island right now?',
        answer:
          'Jessie is testing in South Padre Island through January 12, 2027. Testing is mobile and on-site, and Jessie comes to you. Group testing days are available by request on the host page.',
      },
      {
        question: 'Which communities does this page cover?',
        answer:
          'This page covers South Padre Island and the Rio Grande Valley, including Port Isabel, Brownsville, and Harlingen.',
      },
      {
        question: 'Can RMR and VO₂ be done on the same day?',
        answer:
          'RMR is done first, in the morning, after an overnight fast. VO₂ is scheduled at least 4 hours later. Each test is about 30 minutes. The two tests are never done back-to-back.',
      },
      {
        question: 'Is this a diagnostic medical test?',
        answer:
          'No. RMR and VO₂ testing are fitness and wellness assessments, not diagnostic tests.',
      },
    ],
  },
  {
    slug: 'austin',
    path: '/austin/rmr-vo2-testing',
    footerLabel: 'Austin',
    name: 'Austin',
    h1: 'RMR and VO₂ testing in Austin',
    title: 'RMR and VO₂ Testing in Austin: Jessie.Life',
    description:
      'RMR and VO₂ testing in Austin, including Round Rock, Cedar Park, Georgetown, and Pflugerville. Fitness and wellness assessments.',
    servingLine: 'Serving Austin, Round Rock, Cedar Park, Georgetown, and Pflugerville',
    faqHeading: 'Questions about testing in Austin',
    local: {
      intro: [
        'Metabolic and VO₂ Max testing is in the Austin area from mid-January through mid-April 2027.',
        'Testing days start the week of January 18, 2027, with appointments offered through scheduled partner locations, mobile testing days, and private or group events.',
        'Hosting is available for Austin-area gyms, studios, clinics, employers, and wellness communities.',
      ],
      whereHeading: 'Where testing happens in Austin',
      where: [
        'Appointments are offered through scheduled partner locations, mobile testing days, and private or group events.',
        'TODO(jessie): Name the Austin partner location, or confirm that this visit is mobile only.',
        'Group testing days are available by request on the host page.',
      ],
      travelHeading: 'Getting to testing in Austin',
      travel: [
        'TODO(jessie): Add the Austin testing address, parking, and travel notes for Round Rock, Cedar Park, Georgetown, and Pflugerville.',
      ],
      groupsHeading: 'Who this Austin visit is for',
      groups: [
        'People in Austin, Round Rock, Cedar Park, Georgetown, and Pflugerville',
        'Austin-area gyms, studios, clinics, employers, and wellness communities hosting a testing day',
      ],
      imageTodo:
        'TODO(jessie): Add a real photo of the Austin testing visit. Do not use a stock photo.',
    },
    areaServed: [
      { type: 'City', name: 'Austin' },
      { type: 'City', name: 'Round Rock' },
      { type: 'City', name: 'Cedar Park' },
      { type: 'City', name: 'Georgetown' },
      { type: 'City', name: 'Pflugerville' },
    ],
    faqs: [
      {
        question: 'Is testing available in Austin right now?',
        answer:
          'Jessie is testing in Austin from mid-January through mid-April 2027. Testing days start the week of January 18, 2027. Testing is mobile and on-site, and Jessie comes to you. Group testing days are available by request on the host page.',
      },
      {
        question: 'Which communities does this page cover?',
        answer:
          'This page covers Austin, Round Rock, Cedar Park, Georgetown, and Pflugerville.',
      },
      {
        question: 'Can RMR and VO₂ be done on the same day?',
        answer:
          'RMR is done first, in the morning, after an overnight fast. VO₂ is scheduled at least 4 hours later. Each test is about 30 minutes. The two tests are never done back-to-back.',
      },
      {
        question: 'Is this a diagnostic medical test?',
        answer:
          'No. RMR and VO₂ testing are fitness and wellness assessments, not diagnostic tests.',
      },
    ],
  },
];

export function getServiceArea(slug: string): ServiceArea | undefined {
  return serviceAreas.find((area) => area.slug === slug);
}

export function serviceAreaJsonLd(area: ServiceArea, siteUrl: string) {
  const pageUrl = `${siteUrl}${area.path}`;
  const businessId = `${siteUrl}/#business`;
  const areaServed = area.areaServed.map((place) => ({
    '@type': place.type,
    name: place.name,
  }));
  const cityBusiness: Record<string, unknown> = {
    '@type': ['HealthAndBeautyBusiness', 'LocalBusiness'],
    '@id': `${pageUrl}#business`,
    name: 'Jessie.Life',
    url: pageUrl,
    email: 'contact@jessie.life',
    image: `${siteUrl}/images/PNOE.png`,
    description: area.description,
    parentOrganization: { '@id': businessId },
    areaServed,
  };
  if (area.telephone) cityBusiness.telephone = area.telephone;

  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': ['HealthAndBeautyBusiness', 'LocalBusiness'],
        '@id': businessId,
        name: 'Jessie.Life',
        url: siteUrl,
        email: 'contact@jessie.life',
        image: `${siteUrl}/images/PNOE.png`,
      },
      cityBusiness,
      {
        '@type': 'Service',
        '@id': `${pageUrl}#rmr`,
        name: 'Resting metabolic rate (RMR) testing',
        serviceType: 'RMR testing',
        description:
          'RMR testing measures energy use and fuel utilization while you rest.',
        provider: { '@id': businessId },
        areaServed,
        url: pageUrl,
      },
      {
        '@type': 'Service',
        '@id': `${pageUrl}#vo2`,
        name: 'VO₂ max testing',
        serviceType: 'VO2 max testing',
        description:
          'VO₂ max testing measures how much oxygen your body can use during progressively harder exercise and provides information about cardiorespiratory fitness and training intensity.',
        provider: { '@id': businessId },
        areaServed,
        url: pageUrl,
      },
      {
        '@type': 'BreadcrumbList',
        '@id': `${pageUrl}#breadcrumb`,
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: siteUrl },
          {
            '@type': 'ListItem',
            position: 2,
            name: 'Locations',
            item: `${siteUrl}/locations`,
          },
          { '@type': 'ListItem', position: 3, name: area.name, item: pageUrl },
        ],
      },
      {
        '@type': 'FAQPage',
        '@id': `${pageUrl}#faq`,
        url: pageUrl,
        mainEntity: area.faqs.map((faq) => ({
          '@type': 'Question',
          name: faq.question,
          acceptedAnswer: {
            '@type': 'Answer',
            text: faq.answer,
          },
        })),
      },
    ],
  };
}
