"use client";

import { motion } from "framer-motion";
import { Github, Linkedin, Mail, Instagram, Send } from "lucide-react";

const contacts = [
    {
        name: "LinkedIn",
        url: "https://linkedin.com/in/matheus-braga-carraro-pedrosa-05b72b2a9/",
        icon: Linkedin,
    },
    {
        name: "Instagram",
        url: "https://instagram.com/matheusbraga072",
        icon: Instagram,
    },
    {
        name: "GitHub",
        url: "https://github.com/gordeusbraga",
        icon: Github,
    },
    {
        name: "Email",
        url: "mailto:matheusbcp.dev@gmail.com",
        icon: Mail,
    },
];

export default function Contact() {
    return (
        <section id="contato" className="relative min-h-[80vh] bg-transparent text-white py-20 overflow-hidden flex flex-col justify-center">

            <div className="absolute inset-0 z-0 pointer-events-none opacity-20">
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[300%] h-[300%] border-r-2 border-neon/10 rotate-45 transform origin-center -ml-[40%]"></div>
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[300%] h-[300%] border-r-2 border-neon/10 rotate-45 transform origin-center ml-[40%]"></div>
            </div>

            <div className="container mx-auto px-6 relative z-10">

                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                    className="text-center mb-16 space-y-4"
                >
                    <h2 className="text-3xl md:text-5xl font-bold">
                        Tem um projeto em mente?
                    </h2>
                    <p className="text-gray-300 text-lg md:text-xl font-mono">
                        Fique <span className="text-neon">a vontade</span> para entrar em <span className="text-neon">contato</span>!
                    </p>
                </motion.div>

                <div className="max-w-4xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-6">
                    {contacts.map((contact, index) => (
                        <motion.a
                            key={contact.name}
                            href={contact.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.5, delay: index * 0.1 }}
                            className="group relative flex items-center justify-between p-6 border border-neon/50 rounded-lg hover:bg-neon/10 transition-all duration-300 hover:scale-[1.02] hover:shadow-[0_0_20px_rgba(0,255,136,0.1)]"
                        >
                            <div className="bg-white rounded-md p-1 group-hover:bg-neon transition-colors">
                                <contact.icon className="text-black w-6 h-6 md:w-8 md:h-8" />
                            </div>

                            <span className="font-mono text-xl md:text-2xl font-bold tracking-wider group-hover:text-neon transition-colors">
                                {contact.name}
                            </span>

                            <Send className="text-gray-400 w-5 h-5 group-hover:text-neon group-hover:translate-x-1 group-hover:-translate-y-1 transition-all" />

                        </motion.a>
                    ))}
                </div>

                <div className="mt-24 text-center font-mono text-gray-500 text-sm">
                    Gordeus DEV | 2026
                </div>

            </div>
        </section>
    );
}