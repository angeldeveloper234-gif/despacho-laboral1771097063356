export const config = {
    // Unique Client ID for this Landing Page
    landingClientId: "9c464ca5-33c8-40ed-b6d1-ba021be7b53e",

    // Webhook for the 'SpeedContactForm' (Leads)
    contactFormWebhook: "https://cartographic-shamika-predetrimental.ngrok-free.dev/webhook-test/contact-form",

    // Supabase Configuration
    supabase: {
        url: import.meta.env.VITE_SUPABASE_URL,
        anonKey: import.meta.env.VITE_SUPABASE_ANON_KEY,
    },

    // External Links
    bookingUrl: "tel:+526141570124", 
    paymentLink: "#", 
    googleMapsReviewUrl: "https://search.google.com/local/writereview?placeid=YOUR_PLACE_ID",

    // Chatbot Configuration
    chatbot: {
        webhookUrl: import.meta.env.VITE_N8N_CHAT_WEBHOOK || "https://cartographic-shamika-predetrimental.ngrok-free.dev/webhook/187f7214-634a-4ba4-ae42-f1518eb50fa2/chat",
        
        ui: {
            // Identity
            title: "Asistente Legal",
            subtitle: "En línea - Consulta Gratuita",
            footerText: "Despacho Laboral Chihuahua",
            
            // Branding / Colors
            primaryColor: "bg-[#C6A87C] hover:bg-[#b0936a]", 
            gradient: "from-[#C6A87C] to-[#8c7350]",
            accentColor: "bg-green-500"
        },
        
        messages: {
            welcome: "Bienvenido a Despacho Laboral. Soy tu asistente virtual. ¿Te han despedido injustificadamente o tienes problemas en tu trabajo? Estoy aquí para orientarte.",
            reset: "Conversación reiniciada. ¿En qué más puedo ayudarte?",
            error: "Lo siento, hubo un error de conexión. Por favor intenta de nuevo.",
            fallback: "Entendido. Para darte una mejor asesoría, ¿podrías darme más detalles?",
            negativeIntentKeywords: ['no me sirve', 'inútil', 'basura', 'humano', 'persona']
        }
    },

    // Demo User Data
    demoUser: {
        name: "Cliente Potencial",
        email: "cliente@ejemplo.com",
        whatsapp: "+526140000000"
    },

    // Analytics Configuration
    analytics: {
        webhookUrl: "https://cartographic-shamika-predetrimental.ngrok-free.dev/webhook-test/analytics",
        enabled: true
    }
};
