export interface MenuItem {
  heading?: string;
  sectionTitle?: string;
  route?: string;
  pages?: Array<MenuItem>;
  keenthemesIcon?: string;
  fontawesomeIcon?: string;
  sub?: Array<MenuItem>;
}

const MainMenuConfig: Array<MenuItem> = [
  {
    pages: [
      {
        heading: "dashboard",
        route: "/dashboard",
        keenthemesIcon: "element-11",
        fontawesomeIcon: "fas fa-gauge",
      },
      {
        heading: "Admin user",
        route: "/admin-users",
        keenthemesIcon: "element-11",
        fontawesomeIcon: "fas fa-users",
      },
      {
        heading: "Club",
        route: "/club",
        keenthemesIcon: "element-11",
        fontawesomeIcon: "fas fa-users",
      },
      {
        heading: "Printing",
        route: "/printing",
        keenthemesIcon: "element-11",
        fontawesomeIcon: "fas fa-print",
      },
    ],
  },
];

export default MainMenuConfig;
