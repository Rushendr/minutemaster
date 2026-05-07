// ============================================================
// FOOTER COMPONENT
// Pinned at the bottom of the page.
// Edit nav links in the `footerLinks` array.
// Edit the copyright text in the paragraph below.
// ============================================================

// Footer nav links — same as navbar but repeated for accessibility
const footerLinks = [
  { label: "Home", href: "https://hubcity.net" },
  { label: "Other Tools", href: "https://hubcity.net/businesstools.html" },
  { label: "Crypto Tools", href: "https://hubcity.net/cryptotools.html" },
  { label: "Contact Us", href: "https://hubcity.net/contacthubcity.html" },
];

export function Footer() {
  return (
    <footer
      className="bg-slate-800 text-slate-300 py-4 px-6 print:hidden"
      data-ocid="footer"
    >
      <div className="max-w-7xl mx-auto flex flex-col items-center gap-2">
        {/* Nav links row */}
        <div className="flex flex-wrap justify-center gap-x-6 gap-y-1">
          {footerLinks.map((link, i) => (
            <span key={link.label} className="flex items-center gap-6">
              <a
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                className="text-xs font-medium text-slate-300 hover:text-white transition-colors"
                data-ocid={`footer.${link.label.toLowerCase().replace(/\s+/g, "-")}.link`}
              >
                {link.label}
              </a>
              {/* Divider between links except the last */}
              {i < footerLinks.length - 1 && (
                <span className="text-slate-600 select-none">|</span>
              )}
            </span>
          ))}
        </div>

        {/* Copyright */}
        <p className="text-xs text-slate-500">
          © 2025 TIGOY.com | Hubcity.com. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
