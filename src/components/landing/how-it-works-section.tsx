
import { Camera, Scan, Calculator, Map, UploadCloud, Activity } from "lucide-react"

export function HowItWorksSection() {
    const steps = [
        { icon: Camera, title: "Photograph", desc: "Snap 3-20 photos" },
        { icon: Scan, title: "Identify", desc: "AI recognises and describes your item" },
        { icon: Calculator, title: "Price", desc: "See net profit per platform, not just listing prices" },
        { icon: Map, title: "Strategise", desc: "Get a recommendation: which platform, what price, what approach" },
        { icon: UploadCloud, title: "List", desc: "One click, optimised for each marketplace" },
        { icon: Activity, title: "Manage", desc: "Agents monitor signals, adjust pricing, handle offers" },
    ]

    return (
        <section className="py-24 bg-white">
            <div className="container mx-auto px-6 max-w-7xl">
                <div className="text-center mb-16">
                    <h2 className="text-sm font-semibold text-junkan-cyan uppercase tracking-wider mb-2">Process</h2>
                    <h3 className="text-3xl md:text-5xl font-bold text-junkan-charcoal mb-6">How It Works</h3>
                </div>

                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 relative">
                    {/* Connecting Line (Desktop) */}
                    <div className="hidden lg:block absolute top-12 left-[16%] right-[16%] h-0.5 bg-gradient-to-r from-transparent via-junkan-beige to-transparent -z-10"></div>

                    {steps.map((step, index) => (
                        <div key={index} className="flex flex-col items-center text-center group">
                            <div className="w-24 h-24 bg-white border-2 border-junkan-beige group-hover:border-junkan-cyan rounded-full flex items-center justify-center mb-6 transition-colors shadow-sm z-10">
                                <step.icon className="w-10 h-10 text-junkan-charcoal group-hover:text-junkan-cyan transition-colors" />
                            </div>
                            <div className="bg-white/50 backdrop-blur-sm p-4 rounded-lg">
                                <h4 className="text-xl font-bold text-junkan-charcoal mb-2">
                                    <span className="text-junkan-cyan mr-2">{index + 1}.</span>
                                    {step.title}
                                </h4>
                                <p className="text-muted-foreground">{step.desc}</p>
                            </div>
                        </div>
                    ))}
                </div>

                <div className="mt-16 text-center">
                    <div className="inline-block bg-junkan-charcoal text-white px-8 py-4 rounded-full text-lg font-bold shadow-lg animate-pulse">
                        Under 2 minutes from photo to listed.
                    </div>
                </div>
            </div>
        </section>
    )
}
