
const Footer = () => {
    const footerLinks = [
  { label: "Twitter", href: "#" },
  { label: "LinkedIn", href: "#" },
  { label: "Email", href: "#" },
  { label: "RSS feed", href: "#" },
  { label: "Add to Feedly", href: "#" },
];
  return (
    <footer className="mx-auto px-32 lg:px-112">
      <div className="flex flex-col items-center gap-14 md:flex-row md:justify-start">
          <span className="order-last md:order-first">© 2023</span>

          {footerLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className=""
            >
              {link.label}
            </a>
          ))}
        </div>
    </footer>
  )
}

export default Footer
