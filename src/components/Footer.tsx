import { Facebook, Instagram, Mail, Phone, MapPinHouse, ExternalLink } from 'lucide-react';
import React from 'react';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-[var(--color-secondary)] text-[var(--color-primary)] pt-20 pb-10 px-6 md:px-12 border-t border-white/5">
      {/* Container switched to Flexbox */}
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row flex-wrap justify-between gap-16 md:gap-8">

        {/* Brand Section - flex-1 allows it to grow/shrink comfortably */}
        <div className="flex flex-col gap-6 flex-1 max-w-[280px]">
          <h1 className="text-3xl font-black tracking-tighter uppercase italic">
            The English <span className="text-[var(--color-accent)]">Corners</span>
          </h1>
          <p className="text-sm leading-relaxed text-[var(--color-primary)]/70 max-w-xs font-medium">
            A modern institute offering English language and IT courses designed to build confidence, skills, and real-world readiness.
          </p>
          <div className="flex gap-4">
            {[
              { Icon: Instagram, href: "https://www.instagram.com/theenglishcorners" },
              { Icon: Facebook, href: "https://www.facebook.com/profile.php?id=100070382833163" },
            ].map((social, i) => (
              <a
                key={i}
                href={social.href}
                target='_blank'
                rel="noopener noreferrer"
                className="p-2.5 rounded-full border border-white/10 hover:bg-[var(--color-accent)] hover:text-[var(--color-secondary)] hover:border-transparent transition-all duration-300"
              >
                <social.Icon size={18} />
              </a>
            ))}
          </div>
        </div>

        {/* Contact Section - flex-1 or specific width for alignment */}
        <div className="flex flex-col gap-6 flex-1 max-w-[280px] ">
          <h3 className="text-xs font-black uppercase tracking-[0.3em] text-[var(--color-accent)]">
            Contact
          </h3>
          <ul className="flex flex-col gap-5">
            <li className="flex gap-4 items-start group">
              <Mail size={18} className="text-[var(--color-accent)] mt-0.5" />
              <a href="mailto:javaidhassan464@gmail.com" target='_blank' rel="noopener noreferrer" className="text-sm font-medium opacity-80 hover:opacity-100 transition-opacity border-b border-transparent hover:border-[var(--color-accent)]">
                abc@gmail.com
              </a>
            </li>
            <li className="flex gap-4 items-center group">
              <Phone size={18} className="text-[var(--color-accent)]" />
              <a href="https://wa.me/923128474124" target='_blank' rel="noopener noreferrer" className="text-sm font-medium opacity-80 hover:opacity-100 transition-opacity border-b border-transparent hover:border-[var(--color-accent)]">
                +92 312 345678
              </a>
            </li>
            <li className="flex gap-4 items-start group">
              <MapPinHouse size={18} className="text-[var(--color-accent)] mt-0.5" />
              <a href="https://maps.app.goo.gl/g6xuDsgMCwEFW4gN6" target='_blank' rel="noopener noreferrer" className="text-sm font-medium opacity-80 hover:opacity-100 transition-opacity border-b border-transparent hover:border-[var(--color-accent)]">
                Area 36C, opposite to civic center,<br />korangi no 5, Karachi, Pakistan
              </a>
            </li>
          </ul>
        </div>
      </div>

      {/* Bottom Copyright Bar */}
      <div className="max-w-7xl mx-auto mt-20 pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-4">
        <p className="text-[10px] uppercase font-bold tracking-widest opacity-40 text-center md:text-left">
          © {currentYear} THE ENGLISH CORNERS. ALL RIGHTS RESERVED.
        </p>
        <p className="text-[10px] uppercase font-bold tracking-widest opacity-40 flex items-center gap-2">
          Crafted by
          <a
            href="https://hassanjavaid.netlify.app"
            target="_blank"
            rel="noopener noreferrer"
            className="text-[var(--color-accent)] hover:underline flex items-center gap-1"
          >
            Hassan Javaid <ExternalLink size={10} />
          </a>
        </p>
      </div>
    </footer>
  );
};

export default Footer;