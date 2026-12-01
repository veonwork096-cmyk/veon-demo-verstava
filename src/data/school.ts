// Facts from veon/client.json (company.contacts, products_services, socials, C-011, C-013, C-015).
// Nothing here is invented: no prices, start dates, discounts or counts.

export interface Phone { display: string; href: string; }
export interface ClassAddress { street: string; schemaStreet: string; mapUrl: string; }
export interface District { name: string; classes: ClassAddress[]; }

const mapUrl = (query: string): string =>
  `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(query)}`;

const address = (street: string): ClassAddress => ({
  street,
  schemaStreet: street,
  mapUrl: mapUrl(`Львів, ${street}`),
});

export const school = {
  name: "Автошкола «Верстава»",
  city: "Львів",
  phones: [
    { display: "+38 068 222 00 17", href: "tel:+380682220017" },
    { display: "+38 050 585 57 31", href: "tel:+380505855731" },
  ] satisfies Phone[],
  viber: "viber://chat?number=%2B380682220017",
  email: "verstava.office@gmail.com",
  hours: [
    { days: "Пн–пт", time: "09:00–18:00", schema: { days: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"], opens: "09:00", closes: "18:00" } },
    { days: "Сб", time: "10:00–14:00", schema: { days: ["Saturday"], opens: "10:00", closes: "14:00" } },
  ],
  districts: [
    { name: "Сихів", classes: [address("вул. Зелена, 238"), address("вул. Угорська, 14")] },
    { name: "Центр", classes: [address("вул. Федорова, 9")] },
    { name: "р-н Чорновола", classes: [address("вул. Плужника, 6")] },
  ] satisfies District[],
  fleet: ["Renault Megane", "Skoda Octavia A5", "Ford Fiesta", "Hyundai Accent", "Hyundai Elantra"],
  documents: ["Паспорт", "Ідентифікаційний код", "2 фото 3×4", "Медична довідка"],
  socials: [
    { name: "Instagram", url: "https://www.instagram.com/verstava.lviv/" },
    { name: "Facebook", url: "https://www.facebook.com/verstava.lviv/" },
    { name: "TikTok", url: "https://www.tiktok.com/@verstavalviv" },
    { name: "YouTube", url: "https://www.youtube.com/@verstava" },
  ],
} as const;

export const nav = [
  { href: "#formats", label: "Формати" },
  { href: "#locations", label: "Де навчаємось" },
  { href: "#route", label: "Як навчаємось" },
  { href: "#fleet", label: "Автопарк" },
  { href: "#faq", label: "Питання" },
  { href: "#contacts", label: "Контакти" },
] as const;

export const FUTURE_NOTE = "Розділ у розробці";

export const schemaOrg = {
  "@context": "https://schema.org",
  "@type": "DrivingSchool",
  name: school.name,
  description: "Курс водіння категорії B у Львові: теорія в 4 класах або онлайн у ZOOM, практика на механіці чи автоматі, супровід на іспит у ТСЦ МВС.",
  telephone: school.phones.map((p) => p.display),
  email: school.email,
  areaServed: { "@type": "City", name: "Львів" },
  address: school.districts.flatMap((d) =>
    d.classes.map((c) => ({
      "@type": "PostalAddress",
      streetAddress: c.schemaStreet,
      addressLocality: "Львів",
      addressCountry: "UA",
    })),
  ),
  openingHoursSpecification: school.hours.map((h) => ({
    "@type": "OpeningHoursSpecification",
    dayOfWeek: h.schema.days,
    opens: h.schema.opens,
    closes: h.schema.closes,
  })),
  sameAs: school.socials.map((s) => s.url),
};
