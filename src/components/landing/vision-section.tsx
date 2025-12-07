
import { AlertCircle, XCircle } from "lucide-react"

export function VisionSection() {
    return (
        <section className="py-24 bg-white relative">
            <div className="container mx-auto px-6 max-w-5xl">
                <div className="mb-12 text-center">
                    <h2 className="text-sm font-semibold text-junkan-cyan uppercase tracking-wider mb-2">The Problem</h2>
                    <h3 className="text-3xl md:text-5xl font-bold text-junkan-charcoal mb-6">You're leaving money on the table.</h3>
                </div>

                <div className="grid md:grid-cols-2 gap-12 items-center">
                    <div className="space-y-6 text-lg text-muted-foreground leading-relaxed">
                        <p>
                            That jacket could fetch £120 on Vinted or £85 on Facebook. Those trainers sell in 4 days on eBay but sit for weeks on Depop.
                        </p>
                        <p>
                            The £100 listing that nets you £82 after fees loses to the £90 listing that nets you £90.
                        </p>
                        <p className="font-medium text-junkan-charcoal">
                            But who has time to research every platform, calculate every fee, develop a strategy for every item?
                        </p>
                    </div>

                    <div className="bg-junkan-beige/20 p-8 rounded-2xl border border-junkan-beige flex flex-col justify-center items-center text-center">
                        <div className="mb-6">
                            <XCircle className="w-16 h-16 text-junkan-orange opacity-80" />
                        </div>
                        <p className="text-xl md:text-2xl font-bold text-junkan-charcoal mb-4">
                            Professional resellers spend years learning this.
                        </p>
                        <p className="text-xl md:text-2xl font-bold text-junkan-charcoal/60">
                            Everyone else just guesses.
                        </p>
                    </div>
                </div>
            </div>
        </section>
    )
}
