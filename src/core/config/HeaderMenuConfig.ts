export interface HeaderMenuConfig {
  heading?: string;
  sectionTitle?: string;
  route?: string;
  pages?: Array<HeaderMenuConfig>;
  keenthemesIcon?: string;
  fontawesomeIcon?: string;
  sub?: Array<HeaderMenuConfig>;
}

const HeaderMenuConfig: Array<HeaderMenuConfig> = [
  // Single route
  {
    pages: [
      {
        heading: "Donation",
        route: "donation",
      },
    ],
  },

  {
    heading: "CMS",
    route: "/CMS",
    pages: [
      {
        heading: "Faq",
        route: "faq",
        keenthemesIcon: "element-11",
        fontawesomeIcon: "fas fa-question",
      },
      {
        heading: "Blog",
        route: "blog",
        keenthemesIcon: "element-11",
        fontawesomeIcon: "fas fa-blog",
      },
      {
        heading: "Event",
        route: "event",
        keenthemesIcon: "element-11",
        fontawesomeIcon: "fas fa-calendar",
      },
      {
        heading: "Team",
        route: "team",
        keenthemesIcon: "element-11",
        fontawesomeIcon: "fas fa-users",
      },
      {
        heading: "Popup",
        route: "popup",
        keenthemesIcon: "element-11",
        fontawesomeIcon: "fas fa-arrow-up-right-from-square",
      },
      {
        heading: "Slider",
        route: "slider",
        keenthemesIcon: "element-11",
        fontawesomeIcon: "fas fa-image",
      },
      {
        heading: "News and updates",
        route: "news-and-updates",
        keenthemesIcon: "element-11",
        fontawesomeIcon: "fas fa-newspaper",
      },
      {
        heading: "Email response",
        route: "email-response",
        keenthemesIcon: "element-11",
        fontawesomeIcon: "fas fa-envelope",
      },
    ],
  },

  {
    heading: "Setting",
    route: "/setting",
    pages: [
      {
        heading: "Country",
        route: "country",
        keenthemesIcon: "element-11",
        fontawesomeIcon: "fas fa-globe",
      },
      {
        heading: "Site Setting",
        route: "site-setting",
        keenthemesIcon: "element-11",
        fontawesomeIcon: "fas fa-gear",
      },
      {
        heading: "Id card template",
        route: "template-id-card",
        keenthemesIcon: "element-11",
        fontawesomeIcon: "fas fa-id-card",
      },
      {
        heading: "Printer",
        route: "printer",
        keenthemesIcon: "element-11",
        fontawesomeIcon: "fas fa-print",
      },
      {
        heading: "Email Template",
        route: "email-template",
        keenthemesIcon: "element-11",
        fontawesomeIcon: "fas fa-envelope",
      },
    ],
  },
];

export default HeaderMenuConfig;
