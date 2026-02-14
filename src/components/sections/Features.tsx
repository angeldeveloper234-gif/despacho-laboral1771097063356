import { motion } from "framer-motion";
import { Briefcase, Gavel, Users, ShieldAlert } from "lucide-react";

const features = [
    {
        icon: Briefcase,
        title: "Despidos Injustificados",
        description: "Recuperamos tu indemnización constitucional y salarios caídos si fuiste despedido sin causa."
    },
    {
        icon: Gavel,
        title: "Liquidaciones y Finiquitos",
        description: "Calculamos y exigimos el pago correcto de tus prestaciones de ley al terminar la relación laboral."
    },
    {
        icon: ShieldAlert,
        title: "Acoso Laboral",
        description: "Defensa legal contra el mobbing y hostigamiento en el centro de trabajo."
    },
    {
        icon: Users,
        title: "Defensa Sindical",
        description: "Asesoría colectiva y representación para garantizar los derechos de los trabajadores organizados."
    }
];

export function Features() {
    return (
        <section id="features" className="py-32 bg-[#050505] text-white relative">
            <div className="container mx-auto px-4">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="mb-20"
                >
                    <h2 className="text-4xl md:text-6xl font-display font-bold mb-6">
                        Áreas de <span className="text-[#C6A87C]">Práctica</span>
                    </h2>
                    <div className="h-1 w-24 bg-[#C6A87C]" />
                </motion.div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    {features.map((feature, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.1 }}
                            className="group p-8 md:p-12 bg-[#0a0a0a] border border-white/5 hover:border-[#C6A87C]/30 transition-all duration-500"
                        >
                            <div className="w-14 h-14 bg-[#C6A87C]/10 flex items-center justify-center mb-8 group-hover:bg-[#C6A87C] transition-colors duration-500">
                                <feature.icon className="w-7 h-7 text-[#C6A87C] group-hover:text-black transition-colors duration-500" />
                            </div>
                            <h3 className="text-2xl font-display font-bold mb-4 text-white group-hover:text-[#C6A87C] transition-colors">{feature.title}</h3>
                            <p className="text-zinc-400 leading-relaxed text-lg font-light">
                                {feature.description}
                            </p>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}