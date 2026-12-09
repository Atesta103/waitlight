import Link from "next/link"
import { ArrowRight, CheckCircle, Clock, BellRing, ChevronUp } from "lucide-react"

export function MerchantDashboardMockup({ businessName = "Le Bistrot du Coin" }: { businessName?: string } = {}) {
    return (
        <div className="w-[320px] sm:w-[380px] lg:w-[460px] rounded-[1.25rem] border border-border-default bg-white p-3 shadow-[0_24px_70px_-16px_rgba(17,24,39,0.35)]">
            <div className="rounded-[1rem] border border-border-default bg-surface-base p-3">
                <div className="flex items-center justify-between border-b border-border-default pb-3">
                    <div>
                        <p className="text-xs text-text-secondary">Aperçu marchand · Exemple</p>
                        <p className="text-sm font-bold text-text-primary">{businessName}</p>
                    </div>
                    <span className="rounded-full bg-[#DCFCE7] px-2 py-1 text-xs font-semibold text-[#15803D]">
                        Ouvert
                    </span>
                </div>

                <div className="mt-3 grid grid-cols-3 gap-2">
                    <div className="rounded-lg bg-white p-2.5 border border-border-default">
                        <p className="text-xs text-text-secondary">En attente</p>
                        <p className="mt-1 text-lg font-black text-text-primary">18</p>
                    </div>
                    <div className="rounded-lg bg-white p-2.5 border border-border-default">
                        <p className="text-xs text-text-secondary">Temps moyen</p>
                        <p className="mt-1 text-lg font-black text-text-primary">07m</p>
                    </div>
                    <div className="rounded-lg bg-white p-2.5 border border-border-default">
                        <p className="text-xs text-text-secondary">Tickets terminés</p>
                        <p className="mt-1 text-lg font-black text-text-primary">126</p>
                    </div>
                </div>

                <div className="mt-3 rounded-lg bg-white p-2.5 border border-border-default">
                    <div className="flex items-center justify-between">
                        <p className="text-xs font-semibold text-text-primary">Affluence par heure · données fictives</p>
                        <p className="text-xs text-brand-primary font-semibold">Pic: 12h-14h</p>
                    </div>
                    <div className="mt-3 flex items-end gap-1.5 h-16">
                        {[12, 26, 35, 52, 58, 46, 33, 20].map((value, index) => (
                            <div key={index} className="flex-1 rounded-t bg-brand-primary/85" style={{ height: `${value}%` }} aria-hidden="true" />
                        ))}
                    </div>
                    <div className="mt-1 flex justify-between text-xs text-text-secondary">
                        <span>10h</span>
                        <span>12h</span>
                        <span>14h</span>
                        <span>16h</span>
                    </div>
                </div>
            </div>
        </div>
    )
}

/** Faithful phone mockup of the real /[slug]/wait/[ticketId] customer page */
export function PhoneMockup({ showNotification = true }: { showNotification?: boolean } = {}) {
    return (
        <div className="relative">
            {/* Phone frame */}
            <div className="relative w-[280px] sm:w-[300px]">
                <div className="bg-ink-panel rounded-[2.5rem] p-3 shadow-[0_32px_80px_-12px_rgba(0,0,0,0.28),0_0_0_1px_rgba(255,255,255,0.06)]">
                    {/* Notch */}
                    <div
                        className="absolute top-0 left-1/2 -translate-x-1/2 w-28 h-7 bg-ink-panel rounded-b-3xl z-10"
                        aria-hidden="true"
                    />
                    {/* Screen */}
                    <div className="rounded-[2rem] overflow-hidden bg-[#F9FAFB] aspect-[9/19.5]">
                        {/* Status bar */}
                        <div className="bg-white flex justify-between items-center px-5 pt-7 pb-2 text-xs font-semibold text-text-secondary">
                            <span>9:41</span>
                            <span className="flex gap-1 items-center">
                                <span className="w-4 h-2 border border-text-secondary rounded-sm relative">
                                    <span className="absolute inset-0.5 right-0.5 bg-[#10B981] rounded-sm" />
                                </span>
                            </span>
                        </div>

                        {/* App header */}
                        <div className="bg-white border-b border-border-default px-4 pb-3">
                            <div className="text-xs text-text-secondary text-center">Le Bistrot du Coin</div>
                        </div>

                        {/* Content area */}
                        <div className="flex flex-col gap-3 px-4 py-4 bg-[#F9FAFB]">
                            {/* Ticket header */}
                            <div className="bg-white rounded-2xl px-3 py-3 shadow-sm border border-border-default text-center">
                                <div className="text-xs text-text-secondary mb-1">Votre numéro</div>
                                <div className="text-3xl font-black text-text-primary leading-none">42</div>
                                <div className="text-xs text-text-secondary mt-1">Thomas D.</div>
                            </div>

                            {/* Queue position row — faithful to QueuePositionCard */}
                            <div className="bg-white rounded-2xl px-3 py-3 shadow-sm border border-border-default">
                                <div className="flex items-center gap-3">
                                    {/* Rail dots */}
                                    <div className="flex flex-col items-center gap-1">
                                        {/* dots ahead */}
                                        {[0, 1, 2].map((i) => (
                                            <span
                                                key={i}
                                                className="block w-2 h-2 rounded-full bg-[#D1D5DB]"
                                                aria-hidden="true"
                                            />
                                        ))}
                                        {/* your dot — pulsing */}
                                        <span className="relative block w-3.5 h-3.5 rounded-full bg-brand-primary" aria-hidden="true">
                                        </span>
                                        {/* dots behind */}
                                        {[0, 1].map((i) => (
                                            <span
                                                key={i}
                                                className="block w-1.5 h-1.5 rounded-full bg-border-default"
                                                aria-hidden="true"
                                            />
                                        ))}
                                    </div>

                                    {/* Info */}
                                    <div className="flex flex-col gap-0.5">
                                        <div className="text-xl font-black text-text-primary leading-none">3</div>
                                        <div className="text-xs text-text-secondary font-medium">3 personnes devant vous</div>
                                        {/* Time pill */}
                                        <div className="flex items-center gap-1 mt-1 bg-[#F3F4F6] rounded px-1.5 py-0.5 w-fit">
                                            <Clock size={8} className="text-text-secondary" aria-hidden="true" />
                                            <span className="text-xs text-text-secondary font-medium">~8 min</span>
                                        </div>
                                        {/* ETA pill */}
                                        <div className="flex items-center gap-1 bg-brand-tint rounded px-1.5 py-0.5 w-fit">
                                            <span className="text-xs text-brand-primary font-medium">Votre tour vers 14:32</span>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            {/* "Advance" badge */}
                            <div className="flex items-center gap-1 bg-[#D1FAE5] rounded-full px-2 py-1 w-fit self-center">
                                <ChevronUp size={9} className="text-[#10B981]" aria-hidden="true" />
                                <span className="text-xs font-semibold text-[#10B981]">vous avancez !</span>
                            </div>

                            {/* Mini games teaser */}
                            <div className="bg-white rounded-2xl px-3 py-2.5 shadow-sm border border-border-default">
                                <div className="text-xs font-bold text-text-primary mb-1.5 flex items-center gap-1">
                                    <span className="w-1.5 h-1.5 rounded-full bg-brand-primary" aria-hidden="true" />
                                    Patientez en jouant
                                </div>
                                <div className="flex gap-1.5">
                                    <div className="bg-brand-tint rounded-lg px-2 py-1 text-xs text-brand-primary font-semibold">Snake</div>
                                    <div className="bg-brand-tint rounded-lg px-2 py-1 text-xs text-brand-primary font-semibold">2048</div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Floating notification bubble — left side so it doesn't obscure the dashboard */}
                {showNotification && (
                    <div className="absolute -left-2 top-20 bg-white rounded-2xl shadow-lg border border-border-default px-2.5 py-1.5 flex items-start gap-1.5 w-36 z-10">
                        <div className="flex-shrink-0 w-5 h-5 rounded-md bg-brand-primary flex items-center justify-center mt-0.5">
                            <BellRing size={10} className="text-white" aria-hidden="true" />
                        </div>
                        <div>
                            <div className="text-xs font-bold text-text-primary">C&apos;est votre tour !</div>
                            <div className="text-xs text-text-secondary">Le Bistrot du Coin</div>
                        </div>
                    </div>
                )}
            </div>
        </div>
    )
}

/** The raw UI of the customer view without the phone frame, for compact layout */
export function ClientWidgetMockup({ showNotification = true, businessName = "Le Bistrot du Coin" }: { showNotification?: boolean; businessName?: string } = {}) {
    return (
        <div className="relative w-[320px] sm:w-[380px] bg-white rounded-[1.25rem] shadow-[0_24px_70px_-16px_rgba(17,24,39,0.35)] border border-border-default overflow-hidden">
            {/* App header */}
            <div className="bg-white border-b border-border-default px-4 py-3">
                <div className="text-xs font-bold text-text-primary text-center">{businessName}</div>
            </div>

            {/* Content area */}
            <div className="flex flex-col gap-3 px-4 py-4 bg-surface-base">
                {/* Ticket header */}
                <div className="bg-white rounded-2xl px-3 py-3 shadow-sm border border-border-default text-center">
                    <div className="text-xs text-text-secondary mb-1">Votre numéro</div>
                    <div className="text-4xl font-black text-text-primary leading-none">42</div>
                    <div className="text-xs text-text-secondary mt-1 font-medium">Thomas D.</div>
                </div>

                {/* Queue position row */}
                <div className="bg-white rounded-2xl px-3 py-3 shadow-sm border border-border-default">
                    <div className="flex items-center gap-4">
                        {/* Rail dots */}
                        <div className="flex flex-col items-center gap-1.5">
                            {[0, 1, 2].map((i) => (
                                <span key={i} className="block w-2 h-2 rounded-full bg-[#D1D5DB]" aria-hidden="true" />
                            ))}
                            <span className="relative block w-4 h-4 rounded-full bg-brand-primary" aria-hidden="true">
                            </span>
                            {[0, 1].map((i) => (
                                <span key={i} className="block w-1.5 h-1.5 rounded-full bg-border-default" aria-hidden="true" />
                            ))}
                        </div>

                        {/* Info */}
                        <div className="flex flex-col gap-1">
                            <div className="text-3xl font-black text-text-primary leading-none">3</div>
                            <div className="text-xs text-text-secondary font-medium">3 personnes devant vous</div>

                            <div className="flex items-center gap-1.5 mt-1">
                                {/* Time pill */}
                                <div className="flex items-center gap-1 bg-[#F3F4F6] rounded-md px-2 py-1 w-fit">
                                    <Clock size={10} className="text-text-secondary" aria-hidden="true" />
                                    <span className="text-xs text-text-secondary font-bold">~8 min</span>
                                </div>
                                {/* ETA pill */}
                                <div className="flex items-center gap-1 bg-brand-tint rounded-md px-2 py-1 w-fit">
                                    <span className="text-xs text-brand-primary font-bold">Votre tour vers 14:32</span>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* "Advance" badge */}
                <div className="flex items-center gap-1.5 bg-[#D1FAE5] rounded-full px-3 py-1.5 w-fit self-center my-1 shadow-sm border border-[#A7F3D0]">
                    <ChevronUp size={12} className="text-[#10B981]" aria-hidden="true" />
                    <span className="text-xs font-bold text-[#10B981]">vous avancez !</span>
                </div>

                {/* Mini games teaser */}
                <div className="bg-white rounded-2xl px-3 py-3 shadow-sm border border-border-default">
                    <div className="text-xs font-bold text-text-primary mb-2 flex items-center gap-1.5">
                        <span className="w-2 h-2 rounded-full bg-brand-primary" aria-hidden="true" />
                        Patientez en jouant
                    </div>
                    <div className="flex gap-2">
                        <div className="bg-brand-tint rounded-lg px-3 py-1.5 text-xs text-brand-primary font-bold">Snake</div>
                        <div className="bg-brand-tint rounded-lg px-3 py-1.5 text-xs text-brand-primary font-bold">2048</div>
                    </div>
                </div>
            </div>

            {/* Notification overlay */}
            {showNotification && (
                <div className="absolute inset-0 bg-white/60 backdrop-blur-sm z-20 flex items-center justify-center p-4">
                    <div className="bg-white rounded-2xl p-5 shadow-[0_20px_50px_-12px_rgba(0,0,0,0.5)] border border-border-default text-center w-full max-w-[280px]">
                        <div className="w-14 h-14 bg-[#10B981] rounded-full flex items-center justify-center mx-auto mb-4 shadow-inner shadow-white/20">
                            <BellRing size={28} className="text-white" />
                        </div>
                        <h3 className="text-lg font-black text-text-primary mb-1">C&apos;est votre tour !</h3>
                        <p className="text-xs text-text-secondary mb-5">{businessName} vous attend.</p>
                        <span className="block w-full rounded-xl bg-ink-panel py-2.5 text-center text-xs font-bold text-white">
                            J&apos;arrive
                        </span>
                    </div>
                </div>
            )}
        </div>
    )
}

const TRUST_ITEMS = [
    "Essai gratuit 14 jours",
    "Carte bancaire requise",

]

/**
 * Hero section — split layout: text left, phone right.
 */
export function HeroSection({ id }: { id?: string }) {
    return (
        <section
            id={id}
            className="relative pt-28 pb-20 md:pt-36 md:pb-28 overflow-hidden bg-surface-base"
            aria-labelledby="hero-heading"
        >
            <div className="relative max-w-6xl mx-auto px-6">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
                    {/* ── Left: text content ── */}
                    <div className="flex flex-col gap-7">
                        <h1 id="hero-heading" className="max-w-xl text-4xl font-bold leading-tight tracking-tight text-text-primary md:text-5xl lg:text-6xl">
                            Gérez votre file d&apos;attente par QR code
                        </h1>

                        {/* Sub-headline */}
                        <p className="text-base md:text-lg text-text-body leading-relaxed max-w-md">
                            Vos clients scannent un QR code, suivent leur place dans le navigateur et peuvent s&apos;éloigner du comptoir.
                            <br />
                            <strong className="text-text-primary">Aucune application à installer pour vos clients.</strong>
                        </p>

                        {/* CTAs */}
                        <div className="flex flex-col sm:flex-row items-start gap-3">
                            <Link
                                href="/register"
                                id="hero-cta-primary"
                                className="
                                    inline-flex items-center justify-center gap-2
                                    px-7 py-3.5 rounded-xl
                                    bg-brand-primary text-white font-semibold text-sm


                                    hover:bg-brand-primary-hover
                                    transition-all duration-200
                                "
                            >
                                Démarrer l&apos;essai gratuit
                                <ArrowRight size={16} aria-hidden="true" />
                            </Link>
                            <a
                                href="#demo"
                                id="hero-cta-secondary"
                                className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-xl border border-[#D1D5DB] text-text-primary font-semibold text-sm bg-white hover:border-brand-primary hover:text-brand-primary transition-all duration-150"
                            >
                                Voir comment ça marche
                            </a>
                        </div>

                        {/* Trust badges */}
                        <ul className="flex flex-col sm:flex-row items-start sm:items-center gap-2 sm:gap-5">
                            {TRUST_ITEMS.map((item) => (
                                <li key={item} className="flex items-center gap-1.5 text-sm text-text-body">
                                    <CheckCircle size={15} className="text-[#10B981] flex-shrink-0" aria-hidden="true" />
                                    {item}
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* ── Right: phone + dashboard mockups ── */}
                    {/* Mobile: compact centered phone mockup */}
                    <div className="flex justify-center lg:hidden">
                        <div className="relative w-full max-w-[300px]"><p className="mb-2 text-center text-xs text-text-secondary">Exemple côté client</p>
                            <div className="scale-[0.85] origin-top">
                                <PhoneMockup showNotification={false} />
                            </div>
                        </div>
                    </div>

                    {/* Desktop: full side-by-side layout */}
                    <div className="hidden lg:flex lg:justify-end">
                        <div className="relative w-full max-w-[500px] min-h-[480px] sm:min-h-[560px]">
                            <div className="hidden sm:block absolute right-0 top-8 z-0">
                                <MerchantDashboardMockup />
                            </div>
                            <div className="absolute left-1/2 -translate-x-1/2 sm:translate-x-0 sm:left-0 bottom-0 sm:left-2 z-10 scale-90 sm:scale-100 origin-bottom">
                                <PhoneMockup />
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    )
}
