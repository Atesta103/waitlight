import Image from "next/image"
import { Smartphone, BellRing, Users, Clock } from "lucide-react"
import { cn } from "@/lib/utils/cn"

type BentoCardProps = {
    className?: string
    children: React.ReactNode
}

export function BentoCard({ className, children }: BentoCardProps) {
    return (
        <div
            className={cn(
                "relative overflow-hidden rounded-3xl",
                "bg-white",
                "border border-border-default",
                "shadow-[0_2px_16px_rgba(0,0,0,0.05)]",

                "p-6",
                className
            )}
        >
            {children}
        </div>
    )
}

/** QR Code SVG illustration — larger, centered */
function QrIllustration() {
    return (
        <svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true">
            <rect width="100" height="100" rx="14" fill="var(--color-brand-primary)" fillOpacity="0.08" />
            <rect x="10" y="10" width="34" height="34" rx="5" fill="var(--color-brand-primary)" fillOpacity="0.2" />
            <rect x="15" y="15" width="24" height="24" rx="3" fill="var(--color-brand-primary)" />
            <rect x="56" y="10" width="34" height="34" rx="5" fill="var(--color-brand-primary)" fillOpacity="0.2" />
            <rect x="61" y="15" width="24" height="24" rx="3" fill="var(--color-brand-primary)" />
            <rect x="10" y="56" width="34" height="34" rx="5" fill="var(--color-brand-primary)" fillOpacity="0.2" />
            <rect x="15" y="61" width="24" height="24" rx="3" fill="var(--color-brand-primary)" />
            <rect x="56" y="56" width="12" height="12" rx="2" fill="var(--color-brand-primary)" />
            <rect x="72" y="56" width="18" height="12" rx="2" fill="var(--color-brand-primary)" />
            <rect x="56" y="72" width="18" height="18" rx="2" fill="var(--color-brand-primary)" />
            <rect x="78" y="78" width="12" height="12" rx="2" fill="var(--color-brand-primary)" />
        </svg>
    )
}

function NotificationIcon() {
    return (
        <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-brand-tint" aria-hidden="true">
            <Smartphone size={24} className="text-brand-ink" />
        </div>
    )
}

/** Algo card — simplified, no confusing percentages */
function AlgoSignals() {
    return (
        <div className="space-y-2.5">
            <div className="rounded-xl border border-border-default bg-white px-3 py-2.5 flex items-center gap-3">
                <div className="w-8 h-8 rounded-lg bg-brand-tint flex items-center justify-center flex-shrink-0">
                    <Clock size={16} className="text-brand-primary-hover" aria-hidden="true" />
                </div>
                <div>
                    <p className="text-xs font-medium text-text-secondary">Cadence observée</p>
                    <p className="text-sm font-semibold text-text-primary">2 min 10 s par client</p>
                </div>
            </div>

            <div className="rounded-xl border border-border-default bg-white px-3 py-2.5 flex items-center gap-3">
                <div className="w-8 h-8 rounded-lg bg-brand-tint flex items-center justify-center flex-shrink-0">
                    <Users size={16} className="text-brand-primary-hover" aria-hidden="true" />
                </div>
                <div>
                    <p className="text-xs font-medium text-text-secondary">En file maintenant</p>
                    <p className="text-sm font-semibold text-text-primary">18 clients · environ 39 min</p>
                </div>
            </div>

            <p className="text-xs text-brand-primary-hover font-medium pt-0.5">
                Estimation recalculée en continu selon votre file active.
            </p>
        </div>
    )
}

/** Live stats — richer dashboard with hourly + daily data */
export function LiveStatsBoard() {
    // Hourly data: 9h → 18h
    const hourly = [
        { h: "9h", pct: 18 },
        { h: "10h", pct: 35 },
        { h: "11h", pct: 55 },
        { h: "12h", pct: 88 },
        { h: "13h", pct: 100 },
        { h: "14h", pct: 78 },
        { h: "15h", pct: 52 },
        { h: "16h", pct: 40 },
        { h: "17h", pct: 30 },
        { h: "18h", pct: 15 },
    ]

    const weekly = [
        { day: "Lun", v: 247 },
        { day: "Mar", v: 312 },
        { day: "Mer", v: 289 },
        { day: "Jeu", v: 356 },
        { day: "Ven", v: 401 },
    ]

    return (
        <div className="rounded-2xl border border-border-default bg-white p-3 space-y-3">
            {/* KPI row */}
            <div className="grid grid-cols-3 gap-2">
                <div className="rounded-lg bg-brand-tint px-2 py-1.5 text-center">
                    <p className="text-xs text-text-secondary">Servis</p>
                    <p className="text-sm font-black text-text-primary">186</p>
                </div>
                <div className="rounded-lg bg-brand-tint px-2 py-1.5 text-center">
                    <p className="text-xs text-text-secondary">Moy.</p>
                    <p className="text-sm font-black text-text-primary">6m40</p>
                </div>
                <div className="rounded-lg bg-[#DCFCE7] px-2 py-1.5 text-center">
                    <p className="text-xs text-[#15803D]">Pic</p>
                    <p className="text-sm font-black text-text-primary">13h</p>
                </div>
            </div>

            {/* Hourly chart */}
            <div>
                <p className="text-xs text-text-secondary mb-1.5">Trafic horaire (aujourd&apos;hui)</p>
                <div className="flex items-end gap-1 h-14">
                    {hourly.map((item) => (
                        <div key={item.h} className="flex-1 flex flex-col items-center justify-end h-full gap-0.5">
                            <div
                                className={cn(
                                    "w-full rounded-t transition-all",
                                    item.pct === 100
                                        ? "bg-brand-primary"
                                        : item.pct >= 70
                                            ? "bg-brand-primary/70"
                                            : "bg-brand-primary/40"
                                )}
                                style={{ height: `${item.pct}%` }}
                                aria-hidden="true"
                            />
                        </div>
                    ))}
                </div>
                <div className="flex justify-between text-xs text-text-secondary mt-1">
                    <span>9h</span>
                    <span>11h</span>
                    <span>13h</span>
                    <span>15h</span>
                    <span>18h</span>
                </div>
            </div>

            {/* Weekly mini-table */}
            <div>
                <p className="text-xs text-text-secondary mb-1.5">Semaine en cours</p>
                <div className="grid grid-cols-5 gap-1">
                    {weekly.map((item) => (
                        <div key={item.day} className="rounded-lg bg-surface-base border border-border-default px-1 py-1.5 text-center">
                            <p className="text-xs text-text-secondary">{item.day}</p>
                            <p className="text-xs font-bold text-text-primary">{item.v}</p>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    )
}

/** Visual logos for white-label card — real PNG images */
function BrandLogos() {
    const brands = [
        { name: "Bistrot Auguste",   subtitle: "Restauration",                  imageSrc: "/marketing/brand-bistro.png",    color: "#D97706", colorLight: "#FFFBEB" },
        { name: "Clinique Bellevue", subtitle: "Santé",                          imageSrc: "/marketing/brand-clinic.png",    color: "#059669", colorLight: "#ECFDF5" },
        { name: "Nova SAV",          subtitle: "Retail & SAV",                   imageSrc: "/marketing/brand-sav.png",       color: "#4F46E5", colorLight: "#EEF2FF" },
        { name: "Magic Park",        subtitle: "Parcs d'attractions & festivals", imageSrc: "/marketing/brand-magicpark.svg", color: "#DB2777", colorLight: "#FDF2F8" },
    ]

    return (
        <div className="flex flex-col gap-2">
            {brands.map((brand) => (
                <div key={brand.name} className="flex items-center gap-3 p-2.5 bg-white rounded-xl border border-border-default overflow-hidden relative">
                    <div className="absolute left-0 inset-y-0 w-1 rounded-l-xl" style={{ backgroundColor: brand.color }} />
                    <div className="w-9 h-9 rounded-lg overflow-hidden border border-border-default flex-shrink-0 ml-2">
                        <Image
                            src={brand.imageSrc}
                            alt={`Logo ${brand.name}`}
                            width={36}
                            height={36}
                            className="h-full w-full object-cover"
                        />
                    </div>
                    <div>
                        <div className="text-sm font-semibold text-text-primary">{brand.name}</div>
                        <div className="text-xs font-medium" style={{ color: brand.color }}>{brand.subtitle}</div>
                    </div>
                </div>
            ))}
        </div>
    )
}

/** Large phone mockup for main bento card — faithful to the real customer UI */
function LargePhoneMockup() {
    return (
        <div className="flex justify-center items-end h-full pt-4">
            <div className="relative w-[200px]">
                {/* Phone body */}
                <div className="bg-ink-panel rounded-[2rem] p-2.5 shadow-[0_20px_60px_-8px_rgba(0,0,0,0.3)]">
                    <div className="absolute top-0 left-1/2 -translate-x-1/2 w-20 h-5 bg-ink-panel rounded-b-2xl z-10" aria-hidden="true" />
                    <div className="rounded-[1.5rem] overflow-hidden bg-[#F9FAFB] aspect-[9/19.5]">
                        {/* Header */}
                        <div className="bg-white border-b border-border-default px-3 pt-6 pb-2 text-center">
                            <div className="text-xs text-text-secondary">Le Bistrot du Coin</div>
                        </div>
                        {/* Content */}
                        <div className="flex flex-col gap-2 px-3 py-3 bg-[#F9FAFB]">
                            {/* Ticket number */}
                            <div className="bg-white rounded-xl px-2 py-2 border border-border-default text-center">
                                <div className="text-xs text-text-secondary">Votre numéro</div>
                                <div className="text-2xl font-black text-text-primary leading-none">42</div>
                            </div>
                            {/* Queue position */}
                            <div className="bg-white rounded-xl px-2 py-2 border border-border-default">
                                <div className="flex items-center gap-2">
                                    {/* Dot rail */}
                                    <div className="flex flex-col items-center gap-0.5">
                                        {[0,1,2].map(i => <span key={i} className="block w-1.5 h-1.5 rounded-full bg-[#D1D5DB]" aria-hidden="true" />)}
                                        <span className="relative block w-2.5 h-2.5 rounded-full bg-brand-primary" aria-hidden="true">
                                            <span className="absolute inset-0 rounded-full bg-brand-primary/40" />
                                        </span>
                                        {[0,1].map(i => <span key={i} className="block w-1 h-1 rounded-full bg-border-default" aria-hidden="true" />)}
                                    </div>
                                    {/* Info */}
                                    <div className="flex flex-col gap-0.5">
                                        <div className="text-lg font-black text-text-primary leading-none">3</div>
                                        <div className="text-xs text-text-secondary font-medium">3 personnes devant vous</div>
                                        <div className="flex items-center gap-0.5 bg-[#F3F4F6] rounded px-1 py-0.5 w-fit">
                                            <Clock size={7} className="text-text-secondary" aria-hidden="true" />
                                            <span className="text-[6px] text-text-secondary font-medium">~8 min</span>
                                        </div>
                                        <div className="flex items-center gap-0.5 bg-brand-tint rounded px-1 py-0.5 w-fit">
                                            <span className="text-[6px] text-brand-primary-hover font-medium">Vers 14:32</span>
                                        </div>
                                    </div>
                                </div>
                            </div>
                            {/* Games */}
                            <div className="bg-white rounded-xl px-2 py-2 border border-border-default">
                                <div className="text-xs font-bold text-text-primary mb-1">Patientez en jouant</div>
                                <div className="flex gap-1">
                                    <div className="bg-brand-tint rounded px-1.5 py-0.5 text-[6px] text-brand-primary-hover font-semibold">Snake</div>
                                    <div className="bg-brand-tint rounded px-1.5 py-0.5 text-[6px] text-brand-primary-hover font-semibold">2048</div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}


export function BentoFeaturesGrid({ id }: { id?: string }) {
    return (
        <section
            id={id}
            className="py-24 md:py-32 bg-surface-base"
            aria-labelledby="features-heading"
        >
            <div className="max-w-6xl mx-auto px-6">
                {/* Section header */}
                <div
                    className="text-center mb-16"
                >
                    <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-brand-tint text-brand-ink text-xs font-semibold mb-5">
                        Fonctionnalités
                    </span>
                    <h2
                        id="features-heading"
                        className="text-4xl md:text-5xl lg:text-6xl font-black tracking-tight text-text-primary mt-1"
                    >
                        Suivre la file côté client
                        <br />
                        <span className="text-brand-primary">et côté établissement</span>
                    </h2>
                    <p className="mt-4 text-base md:text-lg text-text-body max-w-lg mx-auto">
                        Du premier scan au passage au comptoir.
                    </p>
                </div>

                {/* Bento grid */}
                <div className="grid grid-cols-1 md:grid-cols-12 gap-4 auto-rows-auto">
                    {/* Card 1 — Large: Phone mockup (col-span-7) */}
                    <BentoCard className="md:col-span-7 md:row-span-2 md:min-h-[420px] flex flex-col">
                        <div className="flex-1 flex flex-col">
                            <div className="mb-2">
                                <span className="text-xs font-semibold text-brand-primary-hover">Interface client</span>
                                <h3 className="text-2xl font-black text-text-primary mt-1 tracking-tight">
                                    Votre file d&apos;attente,
                                    <br />dans leur poche.
                                </h3>
                                <p className="text-sm text-text-body mt-2 leading-relaxed">
                                    Le client suit sa position dans le navigateur et peut jouer en attendant.
                                </p>
                            </div>
                            {/* Phone mockup hidden on mobile */}
                            <div className="hidden md:block flex-1">
                                <LargePhoneMockup />
                            </div>
                        </div>
                    </BentoCard>

                    {/* Card 2 — Small: Notification reminders (col-span-5) */}
                    <BentoCard className="md:col-span-5 min-h-[190px] flex flex-col justify-between">
                        <div>
                            <span className="text-xs font-semibold text-brand-primary-hover">Notifications</span>
                            <h3 className="text-xl font-black text-text-primary mt-1 tracking-tight">Rappels &amp; alertes</h3>
                            <p className="text-sm text-text-body mt-2">
                                Gardez la page ouverte pour être prévenu quand c’est votre tour. Les alertes dépendent du navigateur et des autorisations.
                            </p>
                        </div>
                        <div className="flex items-center gap-4 mt-4">
                            <NotificationIcon />
                            <div className="flex flex-col gap-1.5">
                                <div className="inline-flex items-center gap-1 rounded-full bg-brand-tint px-2 py-1 text-xs font-semibold text-brand-primary-hover">
                                    <BellRing size={10} aria-hidden="true" />
                                    Votre tour approche
                                </div>
                                <p className="text-xs text-text-secondary">Notification visuelle + sonore selon l&apos;appareil.</p>
                            </div>
                        </div>
                    </BentoCard>

                    {/* Card 3 — Medium: Algorithm (col-span-5) */}
                    <BentoCard className="md:col-span-5 min-h-[190px] flex flex-col justify-between">
                        <div>
                            <span className="text-xs font-semibold text-brand-primary-hover">Algorithme</span>
                            <h3 className="text-xl font-black text-text-primary mt-1 tracking-tight">Temps d’attente estimé</h3>
                            <p className="text-sm text-text-body mt-2">
                                L’attente est estimée à partir de la position dans la file et de votre cadence de service.
                            </p>
                        </div>
                        <div className="mt-4">
                            <p className="mb-2 text-xs text-text-secondary">Exemple · données fictives</p>
                            <AlgoSignals />
                        </div>
                    </BentoCard>

                    {/* Card 4 — Small: QR Code */}
                    <BentoCard className="md:col-span-4 min-h-[180px] flex flex-col items-center text-center">
                        <div className="max-w-[240px]">
                            <span className="text-xs font-semibold text-brand-primary-hover">Simplicité</span>
                            <h3 className="text-xl font-black text-text-primary mt-1 tracking-tight">Zéro installation</h3>
                            <p className="text-sm text-text-body mt-2">
                                Un QR Code suffit. Aucune app à télécharger pour vos clients.
                            </p>
                        </div>
                        <div className="mt-4 w-full flex items-center justify-center">
                            <div className="w-24 h-24 md:w-36 md:h-36 rounded-2xl bg-brand-tint flex items-center justify-center p-3">
                                <QrIllustration />
                            </div>
                        </div>
                    </BentoCard>

                    {/* Card 5 — Small: White label */}
                    <BentoCard className="md:col-span-4 min-h-[180px] flex flex-col justify-between">
                        <div>
                            <span className="text-xs font-semibold text-brand-primary-hover">Personnalisation</span>
                            <h3 className="text-xl font-black text-text-primary mt-1 tracking-tight">Marque blanche</h3>
                            <p className="text-sm text-text-body mt-2">
                                Votre logo, votre couleur. Adaptez la page d’attente à l’identité de votre établissement.
                            </p>
                        </div>
                        <div className="mt-4">
                            <BrandLogos />
                        </div>
                    </BentoCard>

                    {/* Card 6 — Small: Stats */}
                    <BentoCard className="md:col-span-4 min-h-[180px] flex flex-col justify-between">
                        <div>
                            <span className="text-xs font-semibold text-brand-primary-hover">Analytics</span>
                            <h3 className="text-xl font-black text-text-primary mt-1 tracking-tight">Fréquentation et temps d’attente</h3>
                            <p className="text-sm text-text-body mt-2">
                                Consultez les tickets terminés par créneau et le temps moyen avant appel.
                            </p>
                        </div>
                        <div className="mt-4">
                            <p className="mb-2 text-xs text-text-secondary">Exemple · données fictives</p>
                            <LiveStatsBoard />
                        </div>
                    </BentoCard>
                </div>
            </div>
        </section>
    )
}
