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
        heading: "Dashboard",
        route: "/dashboard",
        keenthemesIcon: "element-11",
        fontawesomeIcon: "fas fa-gauge",
      },
      {
        heading: "Admin User",
        route: "/admin-users",
        keenthemesIcon: "element-11",
        fontawesomeIcon: "fas fa-users",
      },
    ],
  },
];

export default MainMenuConfig;
