import Image from "next/image"
import { ChevronDown } from "lucide-react"

const USE_CASES = [
    {
        id: "restaurants",
        title: "Restauration",
        image: "/marketing/usecase-restaurant.jpg",
        description: "Au food truck ou après la commande au comptoir, les clients suivent leur ticket sans rester devant la caisse.",
        details: [
            "Affichez le QR code au comptoir ou sur le ticket de commande.",
            "Appelez le client depuis la file lorsque sa commande est prête.",
        ],
    },
    {
        id: "health",
        title: "Santé",
        image: "/marketing/usecase-health.jpg",
        description: "Les patients suivent leur place pendant que l’équipe d’accueil organise les arrivées.",
        details: [
            "Placez le QR code dans la zone d’accueil.",
            "Indiquez aux patients où se présenter lorsqu’ils sont appelés.",
        ],
    },
    {
        id: "retail-sav",
        title: "Commerces et services",
        image: "/marketing/usecase-retail.jpg",
        description: "Au SAV ou à l’accueil, le client peut continuer sa visite tout en gardant un œil sur sa place.",
        details: [
            "Proposez le QR code à proximité du point de service.",
            "Consultez les créneaux les plus chargés après le service.",
        ],
    },
    {
        id: "event",
        title: "Événements et loisirs",
        image: "/marketing/usecase-event.jpg",
        description: "Les visiteurs peuvent s’éloigner d’un stand ou d’une attraction pendant qu’ils attendent.",
        details: [
            "Affichez à l’entrée le QR code de la file concernée.",
            "Précisez le lieu de retour et demandez aux visiteurs de garder leur page de suivi ouverte.",
        ],
    },
]

export function UseCasesGrid({ id }: { id?: string }) {
    return (
        <section id={id} className="scroll-mt-24 bg-surface-card py-20 sm:py-28" aria-labelledby="usecases-heading">
            <div className="mx-auto max-w-6xl px-6">
                <h2 id="usecases-heading" className="mb-9 text-3xl font-bold tracking-tight text-text-primary md:text-4xl">
                    Une file adaptée à votre lieu d’accueil
                </h2>
                <div className="grid items-start gap-5 md:grid-cols-2 lg:grid-cols-4">
                    {USE_CASES.map((useCase) => (
                        <article id={useCase.id} key={useCase.id} className="scroll-mt-24 overflow-hidden rounded-xl border border-border-default bg-surface-base">
                            <div className="relative aspect-[16/10]">
                                <Image
                                    src={useCase.image}
                                    alt=""
                                    fill
                                    sizes="(min-width: 1024px) 25vw, (min-width: 768px) 50vw, 100vw"
                                    className="object-cover"
                                />
                            </div>
                            <div className="p-5">
                                <h3 className="text-xl font-semibold text-text-primary">{useCase.title}</h3>
                                <p className="mt-2 text-sm leading-relaxed text-text-body">{useCase.description}</p>
                                <details className="group mt-3">
                                    <summary className="flex min-h-11 cursor-pointer list-none items-center gap-2 rounded-md text-sm font-semibold text-brand-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-border-focus [&::-webkit-details-marker]:hidden">
                                        En pratique
                                        <ChevronDown size={16} aria-hidden="true" className="group-open:rotate-180" />
                                    </summary>
                                    <ul className="list-disc space-y-2 pl-4 text-sm leading-relaxed text-text-body">
                                        {useCase.details.map((detail) => <li key={detail}>{detail}</li>)}
                                    </ul>
                                </details>
                            </div>
                        </article>
                    ))}
                </div>
            </div>
        </section>
    )
}
