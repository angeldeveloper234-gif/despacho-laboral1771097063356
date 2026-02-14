import { motion } from "framer-motion";
import { Quote } from "lucide-react";

const testimonials = [
    {
        text: "Atendieron mi problema del trabajo muy bien. Lograron que me pagaran lo justo después de 10 años de servicio.",
        name: "Gerardo Monge",
        role: "Cliente Verificado"
    },
    {
        text: "Excelente servicio y atención rápida. Me explicaron todo el proceso y siempre estuvieron al pendiente de mi caso.",
        name: "Solecito Monge",
        role: "Cliente Verificado"
    }
];

export function Testimonials() {
    return (
        <section id="testimonials" className="py-32 bg-[#030303] text-white border-t border-white/5">
            <div className="container mx-auto px-4">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="text-center mb-20"
                >
                    <h2 className="text-3xl md:text-5xl font-display font-bold mb-6">Voces de Confianza</h2>
                    <p className="text-zinc-400 max-w-2xl mx-auto font-light">Resultados reales para trabajadores reales.</p>
                </motion.div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
                    {testimonials.map((t, i) => (
                        <motion.div
                            key={i}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: i * 0.1 }}
                            className="p-10 bg-[#080808] border border-white/5 relative"
                        >
                            <Quote className="absolute top-8 right-8 w-10 h-10 text-[#C6A87C]/20" />
                            <p className="text-xl text-zinc-300 mb-8 leading-relaxed font-display italic">"{t.text}"</p>
                            <div className="flex items-center gap-4">
                                <div className="w-10 h-10 rounded-full bg-[#C6A87C] flex items-center justify-center text-black font-bold">
                                    {t.name.charAt(0)}
                                </div>
                                <div>
                                    <div className="font-bold text-white">{t.name}</div>
                                    <div className="text-sm text-[#C6A87C]">{t.role}</div>
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}