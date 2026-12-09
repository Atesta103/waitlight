import Link from "next/link"
import { CheckCircle } from "lucide-react"

const FEATURES = [
    "Files d'attente illimitées",
    "Tickets illimités",
    "QR Code personnalisé",
    "Marque blanche (logo + couleurs)",
    "Notifications en temps réel",
    "Mini-jeux intégrés pour les clients",
    "Statistiques de fréquentation",
    "Algorithme de temps d'attente",
]

export function PricingSection({ id }: { id?: string }) {
    return (
        <section
            id={id}
            className="py-24 md:py-32 bg-surface-base"
            aria-labelledby="pricing-heading"
        >
            <div className="max-w-6xl mx-auto px-6">
                {/* Header */}
                <div
                    className="text-center mb-16"
                >
                    <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-brand-tint text-brand-ink text-xs font-semibold mb-5">
                        Tarifs
                    </span>
                    <h2
                        id="pricing-heading"
                        className="text-4xl md:text-5xl lg:text-6xl font-black tracking-tight text-text-primary mt-1"
                    >
                        Un seul plan,
                        <span className="text-brand-primary"> tout inclus.</span>
                    </h2>
                    <p className="mt-4 text-base md:text-lg text-text-body max-w-md mx-auto">
                        29 € par mois et par établissement après l’essai de 14 jours.
                    </p>
                </div>

                {/* Pricing card */}
                <div
                    className="max-w-2xl mx-auto"
                >
                    <div className="relative rounded-3xl bg-ink-panel text-white p-10 shadow-[0_24px_64px_-16px_rgba(17,24,39,0.5)]">
                        {/* Badge */}
                        <span className="absolute -top-3.5 left-1/2 -translate-x-1/2 inline-flex items-center px-4 py-1 rounded-full bg-brand-primary text-white text-xs font-bold ">
                            14 jours gratuits
                        </span>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-start">
                            {/* Left */}
                            <div>
                                <div className="text-sm font-semibold text-white/80 mb-2">
                                    Plan unique
                                </div>
                                <div className="flex items-baseline gap-2">
                                    <span className="text-6xl font-black">29€</span>
                                    <span className="text-white/80 text-base">/ mois</span>
                                </div>
                                <p className="mt-3 text-white/60 text-sm leading-relaxed">
                                    Par établissement. Toutes les fonctionnalités, sans limite de tickets ni de files.
                                </p>

                                <div className="mt-8">
                                    <Link
                                        href="/register"
                                        id="pricing-cta"
                                        className="w-full inline-flex items-center justify-center px-6 py-4 rounded-xl bg-brand-primary text-white font-bold text-sm hover:bg-brand-primary-hover  transition-all duration-200"
                                    >
                                        Démarrer l&apos;essai gratuit →
                                    </Link>
                                </div>

                                <div className="mt-4 flex items-center gap-2">
                                    <CheckCircle size={13} className="text-[#10B981]" />
                                    <span className="text-xs text-white/80">Sans engagement · Résiliation à tout moment</span>
                                </div>
                            </div>

                            {/* Right — feature list with stagger */}
                            <ul className="space-y-2.5">
                                {FEATURES.map((feature) => (
                                    <li
                                        key={feature}
                                        className="flex items-center gap-2.5 text-sm"
                                    >
                                        <CheckCircle size={15} className="flex-shrink-0 text-[#10B981]" aria-hidden="true" />
                                        <span className="text-white/80">{feature}</span>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    </div>

                    <p className="mt-5 text-center text-sm text-text-secondary">
                        Vous avez plusieurs établissements ?{" "}
                        <Link href="/contact" className="text-brand-primary-hover font-medium hover:underline">
                            Contactez-nous
                        </Link>{" "}
                        pour un tarif adapté.
                    </p>
                </div>
            </div>
        </section>
    )
}
