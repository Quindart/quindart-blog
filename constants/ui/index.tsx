export const APP_NAVIGATION = [
  {
    name: "Trang chủ",
    key: "home",
    url: "/",
  },
  {
    name: "Dự án",
    key: "project",
    url: "/project",
  },
  {
    name: "Blog",
    key: "blog",
    url: "/blog",
  },
  {
    name: "Cộng đồng",
    key: "community",
    url: "/community",
  },
];

export const isActivePath = (pathname: string | null, url: string) =>
  url === "/" ? pathname === "/" : !!pathname?.startsWith(url);
