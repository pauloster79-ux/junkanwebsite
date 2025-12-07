
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { ScanEye, TrendingUp, Tag, Store } from "lucide-react"

export function ExpertsGrid() {
    const agents = [
        {
            icon: TrendingUp,
            title: "The Sales Agent",
            role: "Your strategist.",
            description: "Analyses your item, your priorities, and the market. Develops a sales strategy specific to this item—which platform first, what price point, when to expand, when to adjust. Orchestrates the other agents to execute the plan. Not \"list it everywhere at the same price.\" A real strategy."
        },
        {
            icon: ScanEye,
            title: "The Identification Agent",
            role: "Your expert eye.",
            description: "Photograph your item. AI identifies brand, model, category, condition. Generates title, description, specifications. Spots details you might miss. Flags value you didn't know was there. Seconds, not minutes."
        },
        {
            icon: Tag,
            title: "The Pricing Agent",
            role: "Your market analyst.",
            description: "Scours completed sales across every marketplace—separately. Calculates confidence based on comparable volume, recency, consistency. Shows you net profit after all fees, not vanity listing prices. A £50 eBay sale nets £43.60. The same item at £48 on Vinted nets £48. The Pricing Agent knows the difference."
        },
        {
            icon: Store,
            title: "The Listing Agent",
            role: "Your marketplace expert.",
            description: "Knows every platform's quirks. Optimises listings for each algorithm. Reads buyer signals—watchers on eBay, favourites on Vinted, messages on Facebook. Handles negotiation with platform-specific thresholds. Knows when to hold firm, when to counter, when to accept. 10 watchers but no offers? Price is 10% too high. 20 favourites but no bites? Send offers to the likers."
        }
    ]

    return (
        <section className="py-24 bg-junkan-slate/5">
            <div className="container mx-auto px-6 max-w-7xl">
                <div className="text-center mb-16 max-w-3xl mx-auto">
                    <h2 className="text-sm font-semibold text-junkan-cyan uppercase tracking-wider mb-2">The Solution</h2>
                    <h3 className="text-3xl md:text-5xl font-bold text-junkan-charcoal mb-6">Four AI agents. Working on every item you sell.</h3>
                </div>

                <div className="grid md:grid-cols-2 lg:grid-cols-2 gap-8">
                    {agents.map((agent, index) => (
                        <Card key={index} className="bg-white border-junkan-beige/50 hover:border-junkan-cyan/50 transition-all hover:shadow-md flex flex-col h-full">
                            <CardHeader className="flex flex-row gap-4 items-start space-y-0 pb-2">
                                <div className="w-12 h-12 bg-junkan-beige/30 rounded-lg flex items-center justify-center flex-shrink-0 text-junkan-charcoal">
                                    <agent.icon className="w-6 h-6 text-junkan-cyan" />
                                </div>
                                <div>
                                    <CardTitle className="text-xl font-bold text-junkan-charcoal">{agent.title}</CardTitle>
                                    <p className="text-sm font-medium text-junkan-orange mt-1">{agent.role}</p>
                                </div>
                            </CardHeader>
                            <CardContent className="pt-4">
                                <CardDescription className="text-base leading-relaxed text-muted-foreground">
                                    {agent.description}
                                </CardDescription>
                            </CardContent>
                        </Card>
                    ))}
                </div>
            </div>
        </section>
    )
}
