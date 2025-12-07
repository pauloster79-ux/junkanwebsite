
import { Check, TrendingUp, Zap, Clock } from "lucide-react"

export function DifferentiationSection() {
    const differentiators = [
        {
            title: "Not a listing tool.",
            description: "Listing tools help you post faster. Junkan helps you sell smarter."
        },
        {
            title: "Transparent AI.",
            description: "See the data. See the reasoning. Override when you know better."
        },
        {
            title: "Net profit focus.",
            description: "Stop optimising for the wrong number."
        },
        {
            title: "Learns from you.",
            description: "Every correction improves future recommendations."
        }
    ]

    const stats = [
        { value: "40%", label: "Revenue improvement", icon: TrendingUp },
        { value: "5-7×", label: "Faster processing", icon: Zap },
        { value: "<2 min", label: "Photo to listed", icon: Clock },
    ]

    return (
        <section className="py-24 bg-junkan-charcoal text-white relative isolate overflow-hidden">
            {/* Background texture/blob */}
            <div className="absolute top-[-10%] right-[-10%] w-[500px] h-[500px] bg-junkan-cyan/10 rounded-full blur-[100px] -z-10"></div>
            <div className="absolute bottom-[-10%] left-[-10%] w-[400px] h-[400px] bg-junkan-orange/10 rounded-full blur-[100px] -z-10"></div>

            <div className="container mx-auto px-6 max-w-7xl">
                <div className="grid lg:grid-cols-2 gap-16 items-center mb-24">
                    <div>
                        <h2 className="text-sm font-semibold text-junkan-cyan uppercase tracking-wider mb-2">Why Junkan</h2>
                        <h3 className="text-3xl md:text-5xl font-bold text-white mb-6">Not a listing tool.</h3>
                        <p className="text-lg text-junkan-beige/80 mb-8 leading-relaxed">
                            Listing tools help you post faster. Junkan helps you sell smarter.
                        </p>
                    </div>
                    <div className="grid sm:grid-cols-2 gap-8">
                        {differentiators.map((diff, i) => (
                            <div key={i} className="bg-white/5 border border-white/10 p-6 rounded-xl hover:bg-white/10 transition-colors">
                                <h4 className="text-xl font-bold text-junkan-cyan mb-3">{diff.title}</h4>
                                <p className="text-junkan-beige/70 text-sm leading-relaxed">{diff.description}</p>
                            </div>
                        ))}
                    </div>
                </div>

                {/* The Numbers */}
                <div className="border-t border-white/10 pt-16">
                    <div className="grid md:grid-cols-3 gap-8 text-center divide-y md:divide-y-0 md:divide-x divide-white/10">
                        {stats.map((stat, i) => (
                            <div key={i} className="px-4 py-4 md:py-0 flex flex-col items-center">
                                <stat.icon className="w-8 h-8 text-junkan-orange mb-4 opacity-80" />
                                <div className="text-4xl md:text-5xl font-bold text-white mb-2">{stat.value}</div>
                                <div className="text-sm font-medium text-junkan-beige/60 uppercase tracking-widest">{stat.label}</div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    )
}
