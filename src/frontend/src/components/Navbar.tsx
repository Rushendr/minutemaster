// ============================================================
// NAVBAR COMPONENT
// Sticky top navigation. Edit nav links in the `navLinks` array.
// Edit action buttons below if you want different export options.
// ============================================================

import { Copy, FileText, Printer, Share2 } from "lucide-react";
import { useMeetingStore } from "../hooks/useMeetingStore";
import {
  generateMarkdown,
  generateShareLink,
  triggerPrint,
} from "../utils/exportUtils";

// Nav links — edit href and label here
const navLinks = [
  { label: "Home", href: "https://hubcity.net" },
  { label: "Other Tools", href: "https://hubcity.net/businesstools.html" },
  { label: "Crypto Tools", href: "https://hubcity.net/cryptotools.html" },
  { label: "Contact Us", href: "https://hubcity.net/contacthubcity.html" },
];

export function Navbar() {
  const meeting = useMeetingStore();

  // Copy meeting as Markdown to clipboard
  function handleCopyMarkdown() {
    const md = generateMarkdown(meeting);
    navigator.clipboard.writeText(md).then(() => {
      alert("Markdown copied to clipboard!");
    });
  }

  // Copy shareable link to clipboard
  function handleCopyShareLink() {
    const link = generateShareLink(meeting);
    navigator.clipboard.writeText(link).then(() => {
      alert("Share link copied to clipboard!");
    });
  }

  return (
    <nav
      className="sticky top-0 z-50 bg-card border-b border-border shadow-sm print:hidden"
      data-ocid="navbar"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 flex items-center justify-between h-14 gap-4">
        {/* Logo */}
        <div className="flex items-center gap-2 flex-shrink-0">
          <div className="bg-indigo-600 text-white p-1.5 rounded-lg">
            <FileText className="w-4 h-4" />
          </div>
          <span className="text-lg font-black text-foreground tracking-tight">
            MinuteMaster
          </span>
        </div>

        {/* Nav links — hidden on small screens */}
        <div className="hidden md:flex items-center gap-1">
          {navLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              target="_blank"
              rel="noopener noreferrer"
              className="px-3 py-1.5 text-sm font-medium text-muted-foreground hover:text-foreground transition-colors duration-150 rounded-lg hover:bg-muted"
              data-ocid={`nav.${link.label.toLowerCase().replace(/\s+/g, "-")}.link`}
            >
              {link.label}
            </a>
          ))}
        </div>

        {/* Action buttons */}
        <div className="flex items-center gap-2 flex-shrink-0">
          <button
            type="button"
            onClick={handleCopyMarkdown}
            className="hidden sm:flex items-center gap-1.5 text-xs font-bold bg-foreground text-background px-3 py-2 rounded-lg hover:opacity-80 transition-opacity"
            data-ocid="navbar.copy_markdown_button"
          >
            <Copy className="w-3.5 h-3.5" />
            Copy Markdown
          </button>

          <button
            type="button"
            onClick={() => triggerPrint()}
            className="flex items-center gap-1.5 text-xs font-bold bg-indigo-600 text-white px-3 py-2 rounded-lg hover:bg-indigo-700 transition-colors"
            data-ocid="navbar.export_pdf_button"
          >
            <Printer className="w-3.5 h-3.5" />
            Export PDF
          </button>

          <button
            type="button"
            onClick={handleCopyShareLink}
            className="hidden sm:flex items-center gap-1.5 text-xs font-bold border border-border px-3 py-2 rounded-lg hover:bg-muted transition-colors"
            data-ocid="navbar.share_link_button"
          >
            <Share2 className="w-3.5 h-3.5" />
            Share
          </button>
        </div>
      </div>
    </nav>
  );
}
