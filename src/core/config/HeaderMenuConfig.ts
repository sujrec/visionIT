export interface HeaderMenuConfig {
  heading?: string;
  sectionTitle?: string;
  route?: string;
  pages?: Array<HeaderMenuConfig>;
  keenthemesIcon?: string;
  bootstrapIcon?: string;
  sub?: Array<HeaderMenuConfig>;
}

const HeaderMenuConfig: Array<HeaderMenuConfig> = [
  {
    // pages: [
    //   {
    //     heading: "dashboard",
    //     route: "/dashboard",
    //     keenthemesIcon: "element-11",
    //     bootstrapIcon: "bi-app-indicator",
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
      },
      {
        heading: "Blog",
        route: "blog",
        keenthemesIcon: "element-11",
      },
    ],
  },
];

export default HeaderMenuConfig;
