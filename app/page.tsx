import type { Metadata } from "next"
import { MarketingNav } from "@/components/sections/marketing/MarketingNav"
import { HeroSection } from "@/components/sections/marketing/HeroSection"
import { BentoFeaturesGrid } from "@/components/sections/marketing/BentoFeaturesGrid"
import { FlowCarouselSection } from "@/components/sections/marketing/FlowCarouselSection"
import { UseCasesGrid } from "@/components/sections/marketing/UseCasesGrid"
import { PricingSection } from "@/components/sections/marketing/PricingSection"
import { FaqSection } from "@/components/sections/marketing/FaqSection"
import { MarketingFooter } from "@/components/sections/marketing/MarketingFooter"

export const metadata: Metadata = {
    title: "WaitLight, la file d'attente digitale pour votre commerce",
    description:
        "Gérez une file d’attente par QR code pour votre commerce, votre clinique ou votre événement. Vos clients suivent leur place dans leur navigateur.",
    keywords: [
        "file d'attente digitale",
        "logiciel file d'attente",
        "qr code attente",
        "gestion d'affluence",
        "waitlight",
        "virtual queue",
    ],
    openGraph: {
        title: "WaitLight — Votre file d’attente par QR code",
        description:
            "Vos clients scannent un QR code et suivent leur place dans le navigateur.",
        type: "website",
        siteName: "WaitLight",
        locale: "fr_FR",
        images: [{ url: "/api/og", width: 1200, height: 630, alt: "WaitLight" }],
    },
    twitter: {
        card: "summary_large_image",
        title: "WaitLight — Votre file d’attente par QR code",
        description: "Vos clients scannent un QR code et suivent leur place dans le navigateur.",
        images: ["/api/og"],
    },
    alternates: {
        canonical: "/",
    },
}

export default function HomePage() {
    return (
        <main className="light min-h-screen bg-surface-base text-text-primary">
            <MarketingNav />
            <HeroSection id="hero" />
            <BentoFeaturesGrid id="fonctionnalites" />
            <FlowCarouselSection id="demo" />
            <UseCasesGrid id="secteurs" />
            <PricingSection id="tarifs" />
            <FaqSection id="faq" />
            <MarketingFooter />
        </main>
    )
}
