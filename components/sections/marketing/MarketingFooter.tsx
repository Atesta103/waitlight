import Link from "next/link"
import { ArrowRight } from "lucide-react"
import { BrandLogo } from "@/components/ui/BrandLogo"

const FOOTER_LINKS = {
    product: [
        { label: "Fonctionnalités", href: "#fonctionnalites" },
        { label: "Secteurs", href: "#secteurs" },
        { label: "Tarifs", href: "#tarifs" },
        { label: "Comment ça marche", href: "#demo" },
        { label: "FAQ", href: "#faq" },
    ],
    legal: [
        { label: "Conditions générales", href: "/legal/cgu" },
        { label: "Politique de confidentialité", href: "/legal/privacy" },
        { label: "Mentions légales", href: "/legal/mentions" },
    ],
    company: [
        { label: "Contact & Support", href: "/contact" },
        { label: "Se connecter", href: "/login" },
    ],
}

export function MarketingFooter() {
    const currentYear = new Date().getFullYear()

    return (
        <footer>
            {/* CTA Banner — dark */}
            <div className="bg-ink-panel overflow-hidden">
                <div className="max-w-6xl mx-auto px-6 py-20 md:py-28">
                    <div
                        className="flex flex-col md:flex-row items-center justify-between gap-10"
                    >
                        <div className="text-center md:text-left">
                            <h2 className="text-3xl md:text-4xl lg:text-5xl font-black text-white tracking-tight leading-[1.05]">
                                Créez votre file d&apos;attente
                            </h2>
                            <p className="mt-4 text-white/80 text-sm md:text-base max-w-sm">
                                14 jours gratuits. Carte bancaire requise. Résiliation à tout moment.
                            </p>
                        </div>

                        <div className="flex-shrink-0">
                            <Link
                                href="/register"
                                id="footer-cta"
                                className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-xl bg-brand-primary text-white font-bold text-sm hover:bg-brand-primary-hover hover:shadow-[0_0_32px_rgba(99,102,241,0.5)] transition-all duration-200"
                            >
                                Démarrer gratuitement
                                <ArrowRight size={16} aria-hidden="true" />
                            </Link>
                        </div>
                    </div>
                </div>
            </div>

            {/* Footer content */}
            <div className="bg-surface-base border-t border-border-default">
                <div className="max-w-6xl mx-auto px-6 py-12">
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-12">
                        {/* Brand column */}
                        <div className="col-span-2 md:col-span-1">
                            <BrandLogo className="mb-3" />
                            <p className="text-sm text-text-body leading-relaxed">
                                Une file d&apos;attente accessible par QR code.
                            </p>
                            <p className="mt-3 text-xs text-[#9CA3AF]">
                                29 €/mois · 14 jours gratuits
                            </p>
                        </div>

                        {/* Product links */}
                        <div>
                            <h3 className="text-xs font-semibold text-text-primary mb-4">
                                Produit
                            </h3>
                            <ul className="space-y-2.5">
                                {FOOTER_LINKS.product.map((link) => (
                                    <li key={link.label}>
                                        <a href={link.href} className="text-sm text-text-secondary hover:text-text-primary transition-colors duration-150">
                                            {link.label}
                                        </a>
                                    </li>
                                ))}
                            </ul>
                        </div>

                        {/* Company links */}
                        <div>
                            <h3 className="text-xs font-semibold text-text-primary mb-4">
                                Société
                            </h3>
                            <ul className="space-y-2.5">
                                {FOOTER_LINKS.company.map((link) => (
                                    <li key={link.label}>
                                        <a href={link.href} className="text-sm text-text-secondary hover:text-text-primary transition-colors duration-150">
                                            {link.label}
                                        </a>
                                    </li>
                                ))}
                            </ul>
                        </div>

                        {/* Legal links */}
                        <div>
                            <h3 className="text-xs font-semibold text-text-primary mb-4">
                                Légal
                            </h3>
                            <ul className="space-y-2.5">
                                {FOOTER_LINKS.legal.map((link) => (
                                    <li key={link.label}>
                                        <a href={link.href} className="text-sm text-text-secondary hover:text-text-primary transition-colors duration-150">
                                            {link.label}
                                        </a>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    </div>

                    {/* Bottom bar */}
                    <div className="border-t border-border-default pt-6 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-[#9CA3AF]">
                        <span>© {currentYear} WaitLight. Tous droits réservés.</span>
                    </div>
                </div>
            </div>
        </footer>
    )
}
