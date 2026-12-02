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
    <footer className="relative overflow-hidden border-t border-[#E5DDD2] text-[#0F1412]">
      {/* Full-Bleed Sky Backdrop (user-selected sky image) + subtle film grain */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-0">
        <img
          src="/images/footer-bg.jpg"
          alt=""
          className="h-full w-full object-cover object-center"
        />
        <div className="sky-grain absolute inset-0 opacity-[0.22] mix-blend-overlay" />
        {/* Light airy veil to keep text and monumental logo razor-sharp */}
        <div className="absolute inset-0 bg-[#FCF7F2]/30" />
      </div>

      <div className="relative z-10 mx-auto max-w-[1440px] px-6 pt-16 pb-10 sm:px-10 lg:px-12 lg:pt-20 lg:pb-12">
        {/* Top Frosted Glass Info Grid */}
        <div className="grid grid-cols-1 gap-6 rounded-[28px] border border-white/75 bg-white/62 p-7 shadow-[0_24px_60px_-28px_rgba(15,20,18,0.18),inset_0_1px_0_rgba(255,255,255,0.9)] backdrop-blur-2xl md:grid-cols-12 sm:p-10">
          {/* Company Summary (5 cols) */}
          <div className="md:col-span-5">
            <div className="text-xs font-semibold uppercase tracking-[0.14em] text-[#4A5E12]">
              Desde {COMPANY.foundedYear} · Viseu
            </div>
            <p className="mt-3 max-w-md text-[15px] leading-relaxed text-[#1E2B24]">
              {COMPANY.legalName} — Engenharia de energias renováveis,
              autoconsumo solar e climatização desenhada para durar.
            </p>
            <div className="mt-5 flex flex-wrap items-center gap-2.5">
              <a
                href={COMPANY.mapsUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 rounded-full border border-white/85 bg-white/80 px-4 py-2 text-xs font-medium text-[#0F1412] shadow-[inset_0_1px_0_rgba(255,255,255,1),0_4px_12px_-6px_rgba(15,20,18,0.16)] transition-colors hover:bg-white"
              >
                <MapPin weight="fill" className="h-3.5 w-3.5 text-[#4A5E12]" />
                <span>Google Maps</span>
                <ArrowUpRight weight="bold" className="h-3 w-3" />
              </a>
              <a
                href={COMPANY.linkedinUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 rounded-full border border-white/85 bg-white/80 px-4 py-2 text-xs font-medium text-[#0F1412] shadow-[inset_0_1px_0_rgba(255,255,255,1),0_4px_12px_-6px_rgba(15,20,18,0.16)] transition-colors hover:bg-white"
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
            <h4 className="text-xs font-semibold uppercase tracking-[0.14em] text-[#4C5B53]">
              Navegação
            </h4>
            <ul className="mt-4 space-y-2.5 text-sm font-medium text-[#1E2B24]">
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
                  href="#faq"
                  className="transition-colors hover:text-[#0F1412]"
                >
                  Perguntas Frequentes
                </a>
              </li>
            </ul>
          </div>

          {/* Headquarters & Direct Contact (4 cols) */}
          <div className="md:col-span-4">
            <h4 className="text-xs font-semibold uppercase tracking-[0.14em] text-[#4C5B53]">
              Sede &amp; Contactos
            </h4>
            <ul className="mt-4 space-y-3 text-sm text-[#1E2B24]">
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
                  className="flex items-center gap-2.5 font-medium transition-colors hover:text-[#0F1412]"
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
                  className="flex items-center gap-2.5 font-medium transition-colors hover:text-[#0F1412]"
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

        {/* Monumental Large GeoSolar Logo anchored at bottom of the Sky Footer */}
        <div className="mt-14 flex flex-col items-center sm:mt-20">
          <a
            href="#topo"
            aria-label="Voltar ao topo — GeoSolar"
            className="block w-full max-w-[980px] transition-transform duration-300 ease-[cubic-bezier(0.23,1,0.32,1)] hover:scale-[1.01]"
          >
            <img
              src="/images/logo-geo.png"
              alt="GeoSolar"
              className="mx-auto w-full object-contain drop-shadow-[0_14px_34px_rgba(15,20,18,0.14)]"
            />
          </a>

          <div className="mt-10 flex w-full flex-col gap-2 rounded-full border border-white/65 bg-white/55 px-5 py-2.5 text-center text-xs font-medium text-[#1E2B24] backdrop-blur-md sm:flex-row sm:items-center sm:justify-between sm:text-left">
            <span>
              © {new Date().getFullYear()} {COMPANY.legalName}
            </span>
            <span className="font-mono tabular-nums">
              NIF {COMPANY.nif} · CAE 43222 · Viseu, Portugal
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}
