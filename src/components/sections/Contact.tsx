import { motion } from "framer-motion";
import { Phone, MapPin, Mail } from "lucide-react";
import { SpeedContactForm } from "@/components/features/SpeedContactForm";

export function Contact() {
    return (
        <section id="contact" className="py-32 bg-[#030303] text-white relative">
            <div className="container mx-auto px-4">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
                    {/* Contact Info & Map */}
                    <motion.div
                        initial={{ opacity: 0, x: -20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                    >
                        <h2 className="text-4xl md:text-5xl font-display font-bold mb-8">
                            Consulta <span className="text-[#C6A87C]">Gratuita</span>
                        </h2>
                        <p className="text-zinc-400 mb-12 text-lg font-light">
                            No dejes pasar más tiempo. Los plazos legales son estrictos. 
                            Contáctanos hoy para evaluar tu caso sin costo.
                        </p>

                        <div className="space-y-8 mb-12">
                            <div className="flex items-start gap-4">
                                <div className="p-3 bg-[#C6A87C]/10 rounded-none">
                                    <Phone className="w-6 h-6 text-[#C6A87C]" />
                                </div>
                                <div>
                                    <h4 className="text-lg font-bold mb-1">Teléfono</h4>
                                    <a href="tel:+526141570124" className="text-xl hover:text-[#C6A87C] transition-colors">+52 614 157 0124</a>
                                </div>
                            </div>
                            <div className="flex items-start gap-4">
                                <div className="p-3 bg-[#C6A87C]/10 rounded-none">
                                    <MapPin className="w-6 h-6 text-[#C6A87C]" />
                                </div>
                                <div>
                                    <h4 className="text-lg font-bold mb-1">Ubicación</h4>
                                    <p className="text-zinc-400">Chihuahua, México</p>
                                </div>
                            </div>
                        </div>

                        <div className="w-full h-64 md:h-80 bg-zinc-900 overflow-hidden border border-white/10">
                            <iframe 
                                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3501.769856789!2d-106.0710385!3d28.637517!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x86ea435393499bad%3A0xc2ba7088d8d9fb07!2sDespacho%20Laboral!5e0!3m2!1sen!2smx" 
                                width="100%" 
                                height="100%" 
                                style={{ border: 0 }} 
                                allowFullScreen 
                                loading="lazy" 
                                referrerPolicy="no-referrer-when-downgrade"
                                className="grayscale invert contrast-125 brightness-75"
                            />
                        </div>
                    </motion.div>

                    {/* Form */}
                    <motion.div
                        initial={{ opacity: 0, x: 20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        className="bg-[#0a0a0a] p-8 border border-white/5"
                    >
                        <h3 className="text-2xl font-display font-bold mb-6">Envíanos un Mensaje</h3>
                        <SpeedContactForm />
                    </motion.div>
                </div>
            </div>
        </section>
    );
}