
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Users, Truck, Store } from "lucide-react"

export function AudienceSection() {
    const audiences = [
        {
            icon: Store,
            title: "Charity shops",
            desc: "Maximise revenue per donation. Every pound serves your mission.",
            value: "Every pound serves your mission.",
            target: "Maximise revenue",
        },
        {
            icon: Users,
            title: "Resellers",
            desc: "Optimise ROI and turnover. Factor in storage costs and time value.",
            value: "Factor in storage costs and time value.",
            target: "Optimise ROI & turnover"
        },
        {
            icon: Truck,
            title: "Individual sellers",
            desc: "Declutter efficiently. Fair prices, empty cupboards, no expertise required.",
            value: "Fair prices, empty cupboards.",
            target: "Declutter efficiently"
        }
    ]

    return (
        <section className="py-24 bg-white">
            <div className="container mx-auto px-6 max-w-7xl">
                <div className="text-center mb-16">
                    <h2 className="text-sm font-semibold text-junkan-cyan uppercase tracking-wider mb-2">Built For You</h2>
                    <h3 className="text-3xl md:text-5xl font-bold text-junkan-charcoal">Who Junkan Helps</h3>
                </div>

                <div className="grid md:grid-cols-3 gap-8">
                    {audiences.map((aud, index) => (
                        <Card key={index} className="flex flex-col h-full border-junkan-beige hover:border-junkan-charcoal/20 transition-all hover:shadow-lg">
                            <CardHeader>
                                <div className="mb-4 text-junkan-charcoal p-3 bg-junkan-beige/30 w-fit rounded-xl">
                                    <aud.icon className="w-8 h-8 text-junkan-orange" />
                                </div>
                                <CardTitle className="text-2xl font-bold text-junkan-charcoal">{aud.title}</CardTitle>
                            </CardHeader>
                            <CardContent className="flex-grow">
                                <CardDescription className="text-lg text-muted-foreground">{aud.desc}</CardDescription>
                            </CardContent>
                            <CardFooter className="pt-6 border-t border-junkan-beige/30 bg-junkan-beige/10">
                                <Badge variant="outline" className="border-junkan-cyan/50 text-junkan-charcoal px-3 py-1 text-sm font-semibold bg-white w-full justify-center">
                                    {aud.target}
                                </Badge>
                            </CardFooter>
                        </Card>
                    ))}
                </div>

                <div className="mt-16 text-center max-w-3xl mx-auto">
                    <p className="text-xl text-junkan-charcoal font-medium">
                        Your priorities shape every recommendation. <span className="text-junkan-cyan">Speed vs profit.</span> <span className="text-junkan-orange">Hold vs sell.</span> Premium platform vs wide exposure.
                    </p>
                </div>
            </div>
        </section>
    )
}
