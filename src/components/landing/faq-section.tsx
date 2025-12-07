
import {
    Accordion,
    AccordionContent,
    AccordionItem,
    AccordionTrigger,
} from "@/components/ui/accordion"

export function FAQSection() {
    const faqs = [
        {
            question: "How does pricing work?",
            answer: "We analyse completed sales across marketplaces—separately. You see comparable data, confidence levels, and net profit after fees."
        },
        {
            question: "Which platforms?",
            answer: "eBay and Vinted now. Depop, Facebook Marketplace, and others coming."
        },
        {
            question: "What if I disagree?",
            answer: "Override any recommendation. You're in control. The AI learns from your corrections."
        },
        {
            question: "Who is this for?",
            answer: "Anyone selling secondhand. Individuals get simplicity. Businesses get team features and analytics."
        },
        {
            question: "How is this different?",
            answer: "Most tools automate listing. Junkan optimises selling—right price, right platform, right strategy."
        }
    ]

    return (
        <section className="py-24 bg-junkan-beige/30">
            <div className="container mx-auto px-6 max-w-4xl">
                <div className="text-center mb-16">
                    <h2 className="text-3xl font-bold text-junkan-charcoal mb-4">Frequently Asked Questions</h2>
                    <p className="text-muted-foreground">Four agents. Every item. Maximum return.</p>
                </div>

                <Accordion type="single" collapsible className="w-full space-y-4">
                    {faqs.map((faq, index) => (
                        <AccordionItem key={index} value={`item-${index}`} className="bg-white border-junkan-beige rounded-lg px-4">
                            <AccordionTrigger className="text-lg font-medium text-junkan-charcoal hover:no-underline py-6">
                                {faq.question}
                            </AccordionTrigger>
                            <AccordionContent className="text-muted-foreground text-base pb-6 leading-relaxed">
                                {faq.answer}
                            </AccordionContent>
                        </AccordionItem>
                    ))}
                </Accordion>
            </div>
        </section>
    )
}
