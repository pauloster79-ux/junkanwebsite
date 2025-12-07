
import Image from "next/image"
import Link from "next/link"

export function Footer() {
    return (
        <footer className="bg-white border-t border-junkan-beige py-12">
            <div className="container mx-auto px-6 max-w-7xl">
                <div className="flex flex-col md:flex-row justify-between items-center gap-8">
                    <div className="flex flex-col items-center md:items-start gap-4">
                        <Image src="/logo.png" alt="Junkan Logo" width={120} height={50} className="object-contain opacity-80" />
                        <p className="text-sm text-muted-foreground">Circular Retail Intelligence</p>
                    </div>

                    <div className="flex gap-8 text-sm font-medium text-junkan-charcoal/80">
                        <Link href="#" className="hover:text-junkan-cyan transition-colors">Privacy Policy</Link>
                        <Link href="#" className="hover:text-junkan-cyan transition-colors">Terms of Service</Link>
                        <Link href="#" className="hover:text-junkan-cyan transition-colors">Contact</Link>
                    </div>

                    <div className="text-sm text-muted-foreground">
                        &copy; {new Date().getFullYear()} Junkan. All rights reserved.
                    </div>
                </div>
            </div>
        </footer>
    )
}
