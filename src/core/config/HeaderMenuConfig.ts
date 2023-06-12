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
  {
    // pages: [
    //   {
    //     heading: "dashboard",
    //     route: "/dashboard",
    //     keenthemesIcon: "element-11",
    //     fontawesomeIcon: "bi-app-indicator",
    //   },
    // ],
  },
  {
    heading: "CMS",
    route: "/",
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
    ],
  },
];

export default HeaderMenuConfig;
