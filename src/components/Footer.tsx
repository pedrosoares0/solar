import {
  ArrowUpRight,
  EnvelopeSimple,
  LinkedinLogo,
  MapPin,
  Phone,
} from '@phosphor-icons/react';
import { COMPANY, NAV_LINKS } from '../data/geosolar';

export function Footer() {
  return (
    <footer className="relative border-t border-[#E5DDD2] bg-[#F5EFE7] text-[#0F1412]">
      {/* Clean Top Solid Brand Hairline */}
      <div className="grid grid-cols-12 h-[2px]">
        <div className="col-span-5 bg-[#D9F056]" />
        <div className="col-span-4 bg-[#008FD5]" />
        <div className="col-span-3 bg-[#FF7A00]" />
      </div>

      <div className="mx-auto max-w-6xl px-5 py-16 sm:px-6 lg:py-20">
        <div className="grid grid-cols-1 gap-12 md:grid-cols-12">
          {/* Brand Column (5 cols) */}
          <div className="md:col-span-5">
            <a
              href="#topo"
              className="inline-flex items-center py-1"
              aria-label="Voltar ao topo"
            >
              <img
                src="/images/logo-geo.png"
                alt="GeoSolar"
                className="h-8 w-auto object-contain"
              />
            </a>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-[#4E5E55]">
              {COMPANY.legalName} — Engenharia de energias renováveis,
              autoconsumo solar e climatização em Viseu desde{' '}
              {COMPANY.foundedYear}.
            </p>
            <div className="mt-5 flex flex-wrap items-center gap-2.5">
              <a
                href={COMPANY.mapsUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 rounded-full border border-[#DFD5C8] bg-white px-3.5 py-2 text-xs font-medium text-[#0F1412] transition-colors hover:border-[#0F1412]/30"
              >
                <MapPin weight="fill" className="h-3.5 w-3.5 text-[#4A5E12]" />
                <span>Google Maps</span>
                <ArrowUpRight weight="bold" className="h-3 w-3" />
              </a>
              <a
                href={COMPANY.linkedinUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 rounded-full border border-[#DFD5C8] bg-white px-3.5 py-2 text-xs font-medium text-[#0F1412] transition-colors hover:border-[#008FD5]/50"
              >
                <LinkedinLogo
                  weight="fill"
                  className="h-3.5 w-3.5 text-[#008FD5]"
                />
                <span>LinkedIn</span>
                <ArrowUpRight weight="bold" className="h-3 w-3" />
              </a>
            </div>
          </div>

          {/* Navigation Column (3 cols) */}
          <div className="md:col-span-3">
            <h4 className="text-xs font-semibold uppercase tracking-[0.14em] text-[#5B6B62]">
              Navegação
            </h4>
            <ul className="mt-4 space-y-2.5 text-sm text-[#35443C]">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="transition-colors hover:text-[#0F1412]"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
              <li>
                <a
                  href="#contacto"
                  className="transition-colors hover:text-[#0F1412]"
                >
                  Pedir Estudo
                </a>
              </li>
            </ul>
          </div>

          {/* Contact Details Column (4 cols) */}
          <div className="md:col-span-4">
            <h4 className="text-xs font-semibold uppercase tracking-[0.14em] text-[#5B6B62]">
              Sede &amp; Contactos
            </h4>
            <ul className="mt-4 space-y-3.5 text-sm text-[#35443C]">
              <li className="flex items-start gap-2.5">
                <MapPin
                  weight="fill"
                  className="mt-0.5 h-4 w-4 shrink-0 text-[#4A5E12]"
                />
                <span>
                  {COMPANY.address}
                  <br />
                  {COMPANY.postal}
                </span>
              </li>
              <li>
                <a
                  href={COMPANY.phoneHref}
                  className="flex items-center gap-2.5 transition-colors hover:text-[#0F1412]"
                >
                  <Phone
                    weight="fill"
                    className="h-4 w-4 shrink-0 text-[#4A5E12]"
                  />
                  <span className="font-mono tabular-nums">{COMPANY.phone}</span>
                </a>
              </li>
              <li>
                <a
                  href={COMPANY.emailHref}
                  className="flex items-center gap-2.5 transition-colors hover:text-[#0F1412]"
                >
                  <EnvelopeSimple
                    weight="fill"
                    className="h-4 w-4 shrink-0 text-[#FF7A00]"
                  />
                  <span>{COMPANY.email}</span>
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Legal Line */}
        <div className="mt-14 flex flex-col gap-3 border-t border-[#E5DDD2] pt-7 text-xs text-[#6B7A71] sm:flex-row sm:items-center sm:justify-between">
          <div>
            © {new Date().getFullYear()} {COMPANY.legalName} Todos os direitos
            reservados.
          </div>
          <div className="font-mono tabular-nums">
            NIF {COMPANY.nif} · CAE 43222 · Viseu, Portugal
          </div>
        </div>
      </div>
    </footer>
  );
}
