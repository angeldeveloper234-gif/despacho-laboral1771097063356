import { Scale } from "lucide-react";

export function Footer() {
    return (
        <footer className="bg-[#020202] text-white pt-24 pb-12 border-t border-white/5">
            <div className="container mx-auto px-4 md:px-6">
                <div className="flex flex-col md:flex-row justify-between items-center gap-8">
                    <div className="flex items-center gap-2">
                        <Scale className="w-6 h-6 text-[#C6A87C]" />
                        <span className="text-xl font-display font-bold">Despacho<span className="text-[#C6A87C]">Laboral</span></span>
                    </div>
                    
                    <p className="text-zinc-500 text-sm">
                        © {new Date().getFullYear()} Despacho Laboral. Todos los derechos reservados.
                    </p>
                </div>
            </div>
        </footer>
    );
}