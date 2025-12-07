
import Image from "next/image"
import { Button } from "@/components/ui/button"
import { ArrowRight } from "lucide-react"

export function HeroSection() {
    return (
        <section className="bg-junkan-beige min-h-[85vh] flex flex-col items-center justify-center text-center px-6 py-24 relative overflow-hidden">
            {/* Abstract Background Element (Optional) */}
            <div className="absolute top-0 left-0 w-full h-full overflow-hidden z-0 opacity-10 pointer-events-none">
                <div className="absolute -top-24 -left-24 w-96 h-96 bg-junkan-cyan rounded-full filter blur-3xl mix-blend-multiply animate-blob"></div>
                <div className="absolute top-0 -right-4 w-72 h-72 bg-junkan-orange rounded-full filter blur-3xl mix-blend-multiply animate-blob animation-delay-2000"></div>
            </div>

            <div className="relative z-10 flex flex-col items-center">
                <div className="mb-8 animate-fade-in-up">
                    <Image
                        src="/logo.png"
                        alt="Junkan Logo"
                        width={240}
                        height={100}
                        className="object-contain"
                        priority
                    />
                </div>

                <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold tracking-tight text-junkan-charcoal max-w-5xl mb-8 leading-tight animate-fade-in-up animation-delay-150">
                    Your AI selling team
                </h1>

                <p className="text-xl md:text-2xl text-junkan-charcoal/80 max-w-3xl mb-12 italic font-medium leading-relaxed animate-fade-in-up animation-delay-300">
                    Every item gets a strategy. Every strategy gets results.
                </p>

                <div className="flex flex-col sm:flex-row gap-5 animate-fade-in-up animation-delay-450">
                    <Button
                        size="lg"
                        className="bg-junkan-cyan hover:bg-junkan-cyan/90 text-white font-bold text-lg px-10 py-7 h-auto shadow-lg hover:shadow-xl transition-all hover:-translate-y-1"
                    >
                        Start Selling
                        <ArrowRight className="ml-2 w-5 h-5" />
                    </Button>
                    <Button
                        variant="outline"
                        size="lg"
                        className="border-2 border-junkan-charcoal text-junkan-charcoal hover:bg-junkan-charcoal hover:text-white font-bold text-lg px-10 py-7 h-auto transition-all"
                    >
                        See A Demo
                    </Button>
                </div>
            </div>
        </section>
    )
}
