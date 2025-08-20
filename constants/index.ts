export const NavbarData = [
    { title: "Home", href: "/" },
    { title: "About", href: "/about" },
    { title: "Services", href: "/services" },
    { 
    title: "Products", 
    href: "/products",
    children: [
      { title: "Product 1", href: "/products/1" },
      { title: "Product 2", href: "/products/2" },
      { title: "Product 3", href: "/products/3" },
    ]
  },
    { title: "Contact", href: "/contact" },
];
