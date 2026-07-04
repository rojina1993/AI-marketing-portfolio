import { Camera, Mail, MapPin, Phone, Share2, Users } from "lucide-react";
import Link from "next/link";
import { services } from "@/content/services";
import { navLinks, site } from "@/lib/constants";
import { Container } from "./ui";

export function Footer() {
  const socials = [
    { href: site.socials.linkedin, label: "LinkedIn", icon: Users },
    { href: site.socials.instagram, label: "Instagram", icon: Camera },
    { href: site.socials.facebook, label: "Facebook", icon: Share2 },
  ];

  return (
    <footer className="border-t border-slate-200 bg-slate-950 text-white">
      <Container className="py-14">
        <div className="grid gap-10 lg:grid-cols-[1.4fr_1fr_1fr_1.1fr]">
          <div>
            <Link href="/" className="text-lg font-bold">
              {site.name}
            </Link>
            <p className="mt-4 max-w-sm text-sm leading-6 text-slate-300">
              AI-powered marketing strategy, automation, and consulting for businesses ready to grow with clarity.
            </p>
            <div className="mt-6 flex gap-3">
              {socials.map((social) => {
                const Icon = social.icon;
                return (
                  <a
                    key={social.label}
                    href={social.href}
                    aria-label={social.label}
                    className="focus-ring inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-white/5 text-slate-200 transition hover:bg-white/10"
                  >
                    <Icon size={18} />
                  </a>
                );
              })}
            </div>
          </div>
          <div>
            <h2 className="text-sm font-semibold uppercase tracking-wider text-slate-400">Quick Links</h2>
            <ul className="mt-4 space-y-3 text-sm text-slate-300">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="hover:text-white">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h2 className="text-sm font-semibold uppercase tracking-wider text-slate-400">Services</h2>
            <ul className="mt-4 space-y-3 text-sm text-slate-300">
              {services.slice(0, 6).map((service) => (
                <li key={service.slug}>
                  <Link href={`/services/${service.slug}`} className="hover:text-white">
                    {service.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h2 className="text-sm font-semibold uppercase tracking-wider text-slate-400">Contact</h2>
            <ul className="mt-4 space-y-4 text-sm text-slate-300">
              <li className="flex gap-3">
                <Mail size={18} className="mt-0.5 text-blue-300" />
                <a href={`mailto:${site.email}`} className="hover:text-white">
                  {site.email}
                </a>
              </li>
              <li className="flex gap-3">
                <Phone size={18} className="mt-0.5 text-blue-300" />
                <a href={`tel:${site.phone}`} className="hover:text-white">
                  {site.phone}
                </a>
              </li>
              <li className="flex gap-3">
                <MapPin size={18} className="mt-0.5 text-blue-300" />
                {site.location}
              </li>
            </ul>
          </div>
        </div>
        <div className="mt-12 flex flex-col gap-4 border-t border-white/10 pt-6 text-sm text-slate-400 sm:flex-row sm:items-center sm:justify-between">
          <p>Copyright {new Date().getFullYear()} {site.name}. All rights reserved.</p>
          <div className="flex gap-5">
            <Link href="/privacy" className="hover:text-white">
              Privacy Policy
            </Link>
            <Link href="/terms" className="hover:text-white">
              Terms
            </Link>
          </div>
        </div>
      </Container>
    </footer>
  );
}
