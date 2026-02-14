import { motion } from "framer-motion";
import { ArrowRight, Scale } from "lucide-react";
import { Button } from "@/components/ui/button";
import { TextReveal } from "@/components/ui/TextReveal";

export function Hero() {
    return (
        <section className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden pt-20 bg-[#030303] text-white">
            {/* Background Ambience */}
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,_var(--tw-gradient-stops))] from-[#C6A87C]/10 via-[#030303] to-[#030303] pointer-events-none" />
            <div className="absolute inset-0 opacity-20 bg-[url('https://images.unsplash.com/photo-1589829085413-56de8ae18c73?q=80&w=2000&auto=format&fit=crop')] bg-cover bg-center grayscale mix-blend-overlay" />

            <div className="container px-4 md:px-6 relative z-10 flex flex-col items-start text-left max-w-5xl mx-auto">
                <motion.div
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.8 }}
                    className="flex items-center gap-2 px-4 py-1.5 rounded-full border border-[#C6A87C]/30 bg-[#C6A87C]/5 backdrop-blur-sm mb-8"
                >
                    <Scale className="w-4 h-4 text-[#C6A87C]" />
                    <span className="text-xs font-medium text-[#C6A87C] uppercase tracking-widest">
                        Est. 5+ Años | Defensa Laboral
                    </span>
                </motion.div>

                <div className="mb-8">
                   <h1 className="font-display font-bold leading-[1.1]">
                        <motion.span 
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.1 }}
                            className="block text-white/40 italic text-3xl md:text-5xl mb-4 font-normal"
                        >
                            Defendiendo
                        </motion.span>
                        <TextReveal className="block text-white text-5xl md:text-8xl mb-2">
                            TUS DERECHOS
                        </TextReveal>
                        <motion.span 
                            initial={{ opacity: 0, x: -20 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ delay: 0.8, duration: 0.8 }}
                            className="block text-[#C6A87C] ml-0 md:ml-20 text-5xl md:text-8xl"
                        >
                            LABORALES
                        </motion.span>
                   </h1>
                </div>

                <motion.p
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 0.4 }}
                    className="max-w-xl text-lg md:text-xl text-zinc-400 mb-12 leading-relaxed font-light"
                >
                    Justicia Laboral a tu Alcance | Expertos en Chihuahua. 
                    Recuperamos lo que te corresponde por ley.
                </motion.p>

                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 0.5 }}
                    className="flex flex-col sm:flex-row gap-4 items-center"
                >
                    <Button 
                        size="lg" 
                        className="bg-[#C6A87C] text-black hover:bg-[#b0936a] border-none text-lg px-8 h-14 rounded-none"
                        onClick={() => window.location.href = "tel:+526141570124"}
                    >
                        Llamar Ahora
                        <ArrowRight className="ml-2 w-5 h-5" />
                    </Button>
                    <Button 
                        size="lg" 
                        variant="outline" 
                        className="border-white/20 text-white hover:bg-white/5 h-14 rounded-none px-8"
                        onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
                    >
                        Consulta Gratuita
                    </Button>
                </motion.div>
            </div>
        </section>
    );
}