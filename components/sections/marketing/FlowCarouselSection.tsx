"use client"

import { useState } from "react"
import { motion, AnimatePresence, useReducedMotion } from "framer-motion"
import { ChevronLeft, ChevronRight, Settings, QrCode, CheckCircle2, BellRing } from "lucide-react"
import { cn } from "@/lib/utils/cn"
import { MerchantDashboardMockup, ClientWidgetMockup } from "@/components/sections/marketing/HeroSection"
import { QRCodeDisplay } from "@/components/composed/QRCodeDisplay"

// --- Mockups Components ---

function SetupMockup({ businessName = "Le Bistrot du Coin", brandColor = "#D97706" }: { businessName?: string; brandColor?: string }) {
    const palette = ["#D97706", "#059669", "#DB2777", "#4F46E5", "#111827"]
    const selectedIdx = palette.includes(brandColor) ? palette.indexOf(brandColor) : 0
    const displayPalette = selectedIdx === 0 ? palette : [brandColor, ...palette.filter(c => c !== brandColor)]

    return (
        <div className="pointer-events-none scale-[0.65] sm:scale-[0.85] lg:scale-100 origin-center w-full max-w-[380px] rounded-2xl bg-white shadow-xl border border-border-default overflow-hidden">
            <div className="bg-surface-base px-5 py-4 border-b border-border-default flex items-center justify-between">
                <div>
                    <h3 className="text-sm font-bold text-text-primary">Paramètres de la file</h3>
                    <p className="text-xs text-text-secondary mt-0.5">Personnalisez l&apos;expérience de vos clients</p>
                </div>
                <div className="w-8 h-8 rounded-full flex items-center justify-center" style={{ backgroundColor: `${brandColor}20` }}>
                    <Settings size={16} style={{ color: brandColor }} />
                </div>
            </div>

            <div className="p-5 space-y-5">
                <div>
                    <label className="block text-xs font-semibold text-text-body mb-1.5">Nom de l&apos;établissement</label>
                    <div className="flex rounded-md shadow-sm">
                        <span className="inline-flex items-center rounded-l-md border border-r-0 border-[#D1D5DB] bg-[#F9FAFB] px-3 text-text-secondary sm:text-xs">
                            Nom
                        </span>
                        <input
                            type="text"
                            className="block w-full min-w-0 flex-1 rounded-none rounded-r-md border border-[#D1D5DB] px-3 py-2 text-xs text-text-primary sm:text-sm"
                            defaultValue={businessName}
                            readOnly
                            tabIndex={-1}
                        />
                    </div>
                </div>

                <div>
                    <label className="block text-xs font-semibold text-text-body mb-2">Couleur principale</label>
                    <div className="flex gap-3">
                        {displayPalette.map((color, i) => (
                            <div
                                key={i}
                                className="w-8 h-8 rounded-full relative shadow-sm border border-black/10"
                                style={{
                                    backgroundColor: color,
                                    ...(i === 0 ? { outline: `2px solid ${color}`, outlineOffset: "2px" } : {}),
                                }}
                            >
                                {i === 0 && <span className="absolute inset-0 flex items-center justify-center"><CheckCircle2 size={14} className="text-white drop-shadow-md" /></span>}
                            </div>
                        ))}
                    </div>
                </div>

                <div className="pt-2 flex justify-end gap-3">
                    <span className="px-3 py-2 bg-white border border-[#D1D5DB] rounded-lg text-xs font-semibold text-text-body shadow-sm flex items-center gap-1.5">
                        <QrCode size={14} />
                        Voir le QR Code
                    </span>
                    <span className="px-4 py-2 text-white rounded-lg text-xs font-semibold shadow-sm" style={{ backgroundColor: brandColor }}>
                        Enregistrer
                    </span>
                </div>
            </div>
        </div>
    )
}

const SECTOR_SLUGS: Record<string, string> = {
    restauration: "lebistrot",
    sante: "dr-martin",
    retail: "nova-sav",
    event: "magic-park",
}

function ScanMockup({ slug = "lebistrot" }: { businessName?: string; slug?: string; brandColor?: string }) {
    return (
        <div className="pointer-events-none scale-[0.55] sm:scale-75 lg:scale-90 origin-center">
            <QRCodeDisplay slug={slug} size={180} mockMode={true} />
        </div>
    )
}

function WaitMockup({ businessName = "Le Bistrot du Coin" }: { businessName?: string; brandColor?: string }) {
    return (
        <div className="pointer-events-none scale-[0.60] sm:scale-75 lg:scale-90 origin-center flex items-center justify-center">
            <ClientWidgetMockup showNotification={false} businessName={businessName} />
        </div>
    )
}

function CallMockup({ businessName = "Le Bistrot du Coin", brandColor = "#D97706" }: { businessName?: string; brandColor?: string }) {
    return (
        <div className="pointer-events-none scale-[0.65] sm:scale-[0.85] lg:scale-100 origin-center w-full max-w-[380px]">
            <div className="w-full rounded-[1rem] bg-white p-4 shadow-xl border border-border-default">
                <div className="flex justify-between items-center mb-4 pb-3 border-b border-border-default">
                    <div>
                        <h3 className="text-sm font-bold text-text-primary">{businessName}</h3>
                        <p className="text-xs text-text-secondary">18 personnes en attente</p>
                    </div>
                    <div className="bg-[#DCFCE7] text-[#15803D] px-2 py-1 rounded text-xs font-bold">Ouvert</div>
                </div>

                <div className="space-y-2">
                    <div className="flex items-center justify-between bg-[#F9FAFB] p-3 rounded-lg border border-border-default">
                        <div className="flex items-center gap-3">
                            <div className="w-8 h-8 bg-white rounded-full flex items-center justify-center font-bold text-sm shadow-sm border border-border-default">42</div>
                            <div>
                                <p className="text-xs font-bold text-text-primary">Thomas D.</p>
                                <p className="text-xs text-text-secondary">Attends depuis 8 min</p>
                            </div>
                        </div>
                        <span className="text-white px-3 py-1.5 rounded-md text-xs font-bold shadow-sm flex items-center gap-1" style={{ backgroundColor: brandColor }}>
                            <BellRing size={12} />
                            Appeler
                        </span>
                    </div>
                    <div className="flex items-center justify-between bg-white p-3 rounded-lg border border-border-default opacity-60">
                        <div className="flex items-center gap-3">
                            <div className="w-8 h-8 bg-[#F3F4F6] rounded-full flex items-center justify-center font-bold text-sm">43</div>
                            <div>
                                <p className="text-xs font-bold text-text-primary">Marie L.</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}

function NotifyMockup({ businessName = "Le Bistrot du Coin" }: { businessName?: string; brandColor?: string }) {
    return (
        <div className="pointer-events-none scale-[0.60] sm:scale-75 lg:scale-90 origin-center flex items-center justify-center">
            <ClientWidgetMockup showNotification={true} businessName={businessName} />
        </div>
    )
}

function StatsMockup({ businessName = "Le Bistrot du Coin" }: { businessName?: string; brandColor?: string }) {
    return (
        <div className="pointer-events-none scale-[0.60] sm:scale-75 lg:scale-95 origin-center">
            <MerchantDashboardMockup businessName={businessName} />
        </div>
    )
}

const TARGETS = [
    { id: "restauration", label: "Restauration",          businessName: "Le Bistrot du Coin",  brandColor: "#D97706", colorLight: "#FFFBEB", colorBorder: "#FDE68A" },
    { id: "sante",        label: "Santé",                 businessName: "Cabinet Dr. Martin",  brandColor: "#059669", colorLight: "#ECFDF5", colorBorder: "#A7F3D0" },
    { id: "retail",       label: "Retail & SAV",          businessName: "Nova SAV",            brandColor: "#4F46E5", colorLight: "#EEF2FF", colorBorder: "#C7D2FE" },
    { id: "event",        label: "Événementiel & Loisirs", businessName: "Magic Park",         brandColor: "#DB2777", colorLight: "#FDF2F8", colorBorder: "#FBCFE8" },
]

const TARGET_CONTENT = {
    restauration: [
        {
            id: "setup",
            title: "1. Le restaurateur configure",
            description: "En quelques clics, personnalisez l'interface à l'image de votre établissement, et imprimez votre QR Code.",
            Mockup: SetupMockup,
            side: "merchant"
        },
        {
            id: "scan",
            title: "2. Le client scanne",
            description: "Pas d'application à télécharger ni de bipeur. Le client scanne le QR code au comptoir après sa commande.",
            Mockup: ScanMockup,
            side: "client"
        },
        {
            id: "wait",
            title: "3. Le client s'installe",
            description: "Il suit la préparation de son plat en temps réel depuis sa table et peut patienter en jouant.",
            Mockup: WaitMockup,
            side: "client"
        },
        {
            id: "call",
            title: "4. La commande est prête",
            description: "Depuis n'importe quel appareil, vous appelez le client d'un simple clic quand la commande est prête.",
            Mockup: CallMockup,
            side: "merchant"
        },
        {
            id: "notify",
            title: "5. Le client est notifié",
            description: "Son téléphone s'allume avec une alerte visuelle et sonore : sa commande l'attend !",
            Mockup: NotifyMockup,
            side: "client"
        },
        {
            id: "complete",
            title: "6. Analyse du service",
            description: "Retrouvez vos temps de préparation moyens et vos pics d'affluence pour optimiser les prochains rushs.",
            Mockup: StatsMockup,
            side: "merchant"
        }
    ],
    sante: [
        {
            id: "setup",
            title: "1. Le cabinet s'équipe",
            description: "Personnalisez l'affichage avec le nom du praticien ou de la clinique.",
            Mockup: SetupMockup,
            side: "merchant"
        },
        {
            id: "scan",
            title: "2. Le patient s'enregistre",
            description: "À son arrivée, le patient scanne le QR code affiché à l'accueil pour rejoindre la file d'attente virtuelle.",
            Mockup: ScanMockup,
            side: "client"
        },
        {
            id: "wait",
            title: "3. L'attente devient libre",
            description: "Le patient n'est plus bloqué en salle d'attente. Il peut patienter dehors ou dans sa voiture sereinement.",
            Mockup: WaitMockup,
            side: "client"
        },
        {
            id: "call",
            title: "4. Le praticien est prêt",
            description: "D'un clic sur son ordinateur, le médecin ou le secrétariat appelle le prochain patient.",
            Mockup: CallMockup,
            side: "merchant"
        },
        {
            id: "notify",
            title: "5. Le patient est prévenu",
            description: "Il reçoit une notification discrète lui indiquant de se diriger vers la salle de consultation.",
            Mockup: NotifyMockup,
            side: "client"
        },
        {
            id: "complete",
            title: "6. Suivi de l'activité",
            description: "Analysez le temps d'attente moyen de la journée pour mieux calibrer vos rendez-vous.",
            Mockup: StatsMockup,
            side: "merchant"
        }
    ],
    retail: [
        {
            id: "setup",
            title: "1. Le magasin configure",
            description: "Adaptez la file virtuelle au rayon ou au point de retrait SAV.",
            Mockup: SetupMockup,
            side: "merchant"
        },
        {
            id: "scan",
            title: "2. Le client prend un ticket",
            description: "Un simple scan du QR code remplace la borne de tickets classique.",
            Mockup: ScanMockup,
            side: "client"
        },
        {
            id: "wait",
            title: "3. Shopping continu",
            description: "Le client continue ses achats dans le magasin tout en gardant un oeil sur sa position.",
            Mockup: WaitMockup,
            side: "client"
        },
        {
            id: "call",
            title: "4. Le conseiller appelle",
            description: "Lorsqu'un conseiller se libère, il appelle le client suivant depuis sa tablette.",
            Mockup: CallMockup,
            side: "merchant"
        },
        {
            id: "notify",
            title: "5. Le client se présente",
            description: "Une notification alerte le client qu'il est attendu au point de service.",
            Mockup: NotifyMockup,
            side: "client"
        },
        {
            id: "complete",
            title: "6. Statistiques SAV",
            description: "Visualisez le volume de prise en charge et adaptez vos effectifs aux heures de pointe.",
            Mockup: StatsMockup,
            side: "merchant"
        }
    ],
    event: [
        {
            id: "setup",
            title: "1. L'organisateur configure",
            description: "Créez une file pour une attraction, un food-truck ou une séance de dédicace.",
            Mockup: SetupMockup,
            side: "merchant"
        },
        {
            id: "scan",
            title: "2. Le visiteur scanne",
            description: "Il s'insère dans la file virtuelle sans avoir à faire la queue physiquement pendant des heures.",
            Mockup: ScanMockup,
            side: "client"
        },
        {
            id: "wait",
            title: "3. Profiter de l'événement",
            description: "Le visiteur profite d'autres activités ou joue aux mini-jeux intégrés en attendant son tour.",
            Mockup: WaitMockup,
            side: "client"
        },
        {
            id: "call",
            title: "4. Le staff appelle",
            description: "Le régisseur appelle les visiteurs par petits groupes pour lisser le flux d'entrée.",
            Mockup: CallMockup,
            side: "merchant"
        },
        {
            id: "notify",
            title: "5. Alerte d'arrivée",
            description: "Le visiteur est notifié pour rejoindre l'entrée dédiée au bon moment.",
            Mockup: NotifyMockup,
            side: "client"
        },
        {
            id: "complete",
            title: "6. Bilan d'affluence",
            description: "Analysez la fréquentation heure par heure pour optimiser vos prochaines éditions.",
            Mockup: StatsMockup,
            side: "merchant"
        }
    ]
} as const

export function FlowCarouselSection({ id }: { id?: string }) {
    const [targetId, setTargetId] = useState<keyof typeof TARGET_CONTENT>("restauration")
    const [currentStep, setCurrentStep] = useState(0)
    const [direction, setDirection] = useState(1)
    const reduceMotion = useReducedMotion()
    const FLOW_STEPS = TARGET_CONTENT[targetId]

    function handleManualNav(index: number) {
        setDirection(index >= currentStep ? 1 : -1)
        setCurrentStep(index)
    }

    function paginate(stepDirection: number) {
        setDirection(stepDirection)
        setCurrentStep((previous) => (
            (previous + stepDirection + FLOW_STEPS.length) % FLOW_STEPS.length
        ))
    }

    function handleTargetChange(nextTarget: keyof typeof TARGET_CONTENT) {
        setTargetId(nextTarget)
        setCurrentStep(0)
        setDirection(1)
    }

    const stepData = FLOW_STEPS[currentStep]
    const CurrentMockup = stepData.Mockup
    const currentTarget = TARGETS.find(t => t.id === targetId)
    const businessName = currentTarget?.businessName ?? "Mon Établissement"
    const brandColor = currentTarget?.brandColor ?? "#4F46E5"
    const colorLight = currentTarget?.colorLight ?? "#EEF2FF"
    const colorBorder = currentTarget?.colorBorder ?? "#C7D2FE"
    const slug = SECTOR_SLUGS[targetId] ?? targetId

    return (
        <section id={id} className="py-24 sm:py-32 bg-white relative overflow-hidden scroll-mt-24">
            <span id="comment-ca-marche" className="absolute top-0 scroll-mt-24" aria-hidden="true" />
            <div className="mx-auto max-w-7xl px-6 lg:px-8">
                <div
                    className="mx-auto max-w-2xl text-center mb-10"
                >
                    <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-brand-tint text-brand-ink text-xs font-semibold mb-5">
                        Démonstration
                    </span>
                    <h2 className="text-4xl md:text-5xl lg:text-6xl font-black tracking-tight text-text-primary mt-1">
                        Comment se passe un passage en file ?
                    </h2>
                    <p className="mt-4 text-base md:text-lg leading-relaxed text-text-body">
                        Suivez un exemple, du premier scan à l’appel du client.
                    </p>
                </div>

                {/* Target Tabs */}
                <div
                    className="mb-10"
                >
                    {/* Mobile: 2×2 grid */}
                    <div className="grid grid-cols-2 gap-2 sm:hidden">
                        {TARGETS.map(t => (
                            <button
                                key={t.id}
                                onClick={() => handleTargetChange(t.id as keyof typeof TARGET_CONTENT)}
                                className="relative px-3 py-2.5 rounded-xl text-sm font-semibold transition-all duration-200 text-center"
                                style={
                                    targetId === t.id
                                        ? { backgroundColor: t.brandColor, color: "#fff" }
                                        : { backgroundColor: t.colorLight, color: "#6B7280" }
                                }
                            >
                                {t.label}
                            </button>
                        ))}
                    </div>
                    {/* sm+: pill row */}
                    <div className="hidden sm:flex justify-center">
                        <div className="inline-flex items-center p-1 rounded-full transition-colors duration-500" style={{ backgroundColor: colorLight }}>
                            {TARGETS.map(t => (
                                <button
                                    key={t.id}
                                    onClick={() => handleTargetChange(t.id as keyof typeof TARGET_CONTENT)}
                                    className="relative px-4 py-2 rounded-full text-sm font-semibold whitespace-nowrap transition-colors duration-150"
                                    style={targetId === t.id ? { color: t.brandColor } : { color: "#6B7280" }}
                                >
                                    {targetId === t.id && (
                                        <motion.span
                                            layoutId="tab-pill"
                                            className="absolute inset-0 rounded-full bg-white shadow-sm"
                                            transition={{ type: "spring", stiffness: 400, damping: 35 }}
                                        />
                                    )}
                                    <span className="relative z-10">{t.label}</span>
                                </button>
                            ))}
                        </div>
                    </div>
                </div>

                <div className="bg-surface-base rounded-[2rem] border border-border-default p-6 sm:p-10 lg:p-12 relative">
                    
                    {/* ── Progressive fill bars ── */}
                    <div className="flex items-end gap-1.5 sm:gap-3 mb-8">
                        {FLOW_STEPS.map((step, idx) => {
                            const isActive = idx === currentStep
                            const isDone = idx < currentStep

                            return (
                                <button
                                    key={step.id}
                                    onClick={() => handleManualNav(idx)}
                                    className="group relative flex-1 flex flex-col items-center gap-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-border-focus min-w-0"
                                    aria-label={`Étape ${idx + 1}: ${step.title}`}
                                    aria-current={isActive ? "step" : undefined}
                                >
                                    {/* Step number — sm+ only */}
                                    <span
                                        className="hidden sm:block text-xs font-semibold mb-0.5 transition-colors"
                                        style={{ color: isActive ? "#111827" : isDone ? brandColor : "#9CA3AF" }}
                                    >
                                        {idx + 1}
                                    </span>

                                    {/* Bar track */}
                                    <div className="relative w-full h-1.5 rounded-full bg-border-default overflow-hidden">
                                        <div
                                            className="absolute inset-y-0 left-0 rounded-full"
                                            style={{
                                                width: isDone || isActive ? "100%" : "0%",
                                                backgroundColor: isDone || isActive ? brandColor : "transparent",
                                            }}
                                        />
                                    </div>

                                    {/* Mobile: colored dot only */}
                                    <span
                                        className={cn("mt-1 w-1.5 h-1.5 rounded-full flex-shrink-0 transition-opacity sm:hidden", !isActive && !isDone && "opacity-30")}
                                        style={{ backgroundColor: step.side === "merchant" ? "#10B981" : brandColor }}
                                    />
                                    {/* Desktop: text label */}
                                    <span
                                        className={cn("hidden sm:block text-xs font-bold mt-1 transition-colors", !isActive && !isDone && "opacity-40")}
                                        style={{ color: step.side === "merchant" ? "#10B981" : brandColor }}
                                    >
                                        {step.side === "merchant" ? "Commerçant" : "Client"}
                                    </span>
                                </button>
                            )
                        })}
                    </div>

                    <div className="flex flex-col lg:grid lg:grid-cols-2 gap-8 lg:gap-12 items-center">
                        {/* Left: Text Content */}
                        <div className="flex flex-col h-full justify-center order-2 lg:order-1">
                            <AnimatePresence mode="wait">
                                <motion.div
                                    key={`${targetId}-${currentStep}`}
                                    initial={{ opacity: 0, y: 10 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    exit={{ opacity: 0, y: -10 }}
                                    transition={{ duration: 0.3 }}
                                >
                                    <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md text-xs font-bold mb-4 bg-white border border-border-default shadow-sm">
                                        {stepData.side === "merchant" ? (
                                            <><span className="w-1.5 h-1.5 rounded-full bg-[#10B981]" /> Côté Marchand</>
                                        ) : (
                                            <><span className="w-1.5 h-1.5 rounded-full" style={{ backgroundColor: brandColor }} /> Côté Client</>
                                        )}
                                    </div>
                                    <h3 className="text-2xl sm:text-3xl font-black text-text-primary mb-4">
                                        {stepData.title}
                                    </h3>
                                    <p className="text-text-body text-lg leading-relaxed">
                                        {stepData.description}
                                    </p>
                                </motion.div>
                            </AnimatePresence>

                            {/* Controls */}
                            <div className="flex items-center gap-4 mt-10">
                                <button 
                                    onClick={() => paginate(-1)}
                                    className="w-12 h-12 rounded-full border border-[#D1D5DB] flex items-center justify-center text-text-body hover:bg-white hover:text-text-primary hover:shadow-md transition-all"
                                    aria-label="Étape précédente"
                                >
                                    <ChevronLeft size={20} />
                                </button>
                                <button
                                    onClick={() => paginate(1)}
                                    className="w-12 h-12 rounded-full flex items-center justify-center text-white shadow-md transition-all"
                                    style={{ backgroundColor: brandColor }}
                                    aria-label="Étape suivante"
                                >
                                    <ChevronRight size={20} />
                                </button>
                            </div>
                        </div>

                        {/* Right: Mockup Carousel */}
                        <div
                            className="flex relative w-full h-[280px] sm:h-[380px] lg:h-[450px] items-center justify-center rounded-[1.5rem] overflow-hidden order-1 lg:order-2 pointer-events-none select-none transition-colors duration-500"
                            style={{ backgroundColor: colorLight, border: `1px solid ${colorBorder}` }}
                        >
                            
                            <AnimatePresence mode="popLayout" initial={false} custom={direction}>
                                <motion.div
                                    key={`${targetId}-${currentStep}`}
                                    custom={direction}
                                    initial={reduceMotion ? false : { x: direction * 24, opacity: 0 }}
                                    animate={{ x: 0, opacity: 1 }}
                                    exit={reduceMotion ? undefined : { x: -direction * 24, opacity: 0 }}
                                    transition={{ duration: reduceMotion ? 0 : 0.2 }}
                                    className="relative z-10 flex items-center justify-center w-full h-full"
                                >
                                    <CurrentMockup businessName={businessName} slug={slug} brandColor={brandColor} />
                                </motion.div>
                            </AnimatePresence>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    )
}
