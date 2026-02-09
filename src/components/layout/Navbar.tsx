"use client";

import Link from "next/link";
import { useState } from "react";
import { Menu, X } from "lucide-react"; // Importando ícones do menu
import { motion, AnimatePresence } from "framer-motion"; // Para animação suave

export default function Navbar() {
    const [active, setActive] = useState("Home");
    const [isOpen, setIsOpen] = useState(false); // Estado para abrir/fechar menu

    const navItems = ["Home", "Sobre", "Projetos", "Contato"];

    return (
        <nav className="fixed top-0 w-full z-50 bg-[#0F172A]/90 backdrop-blur-md border-b border-white/5">
            <div className="container mx-auto px-6 py-4 flex justify-between items-center">
                {/* ADICIONEI 'items-center' ACIMA PARA O TEXTO FICAR NO MEIO VERTICALMENTE */}

                {/* LOGO */}
                <Link
                    href="/"
                    className="text-2xl md:text-3xl font-bold tracking-wider group"
                    onClick={() => setIsOpen(false)} // Fecha o menu ao clicar na logo
                >
                    <span className="text-white font-mono">&lt;Gordeus </span>
                    <span className="text-neon group-hover:text-white transition-colors font-mono">DEV/&gt;</span>
                </Link>

                {/* MENU DESKTOP (Invisível no Mobile) */}
                <ul className="hidden md:flex space-x-8 items-center">
                    {navItems.map((item) => (
                        <li key={item}>
                            <a
                                href={`#${item.toLowerCase()}`}
                                onClick={() => setActive(item)}
                                className={`relative text-lg font-mono font-medium transition-colors duration-300 ${active === item ? "text-white" : "text-gray-400 hover:text-neon"
                                    }`}
                            >
                                {item}
                                {active === item && (
                                    <span className="absolute -bottom-1 left-0 w-full h-0.5 bg-neon shadow-[0_0_10px_#00ff88]" />
                                )}
                            </a>
                        </li>
                    ))}
                </ul>

                {/* BOTÃO MOBILE (Hambúrguer - Só aparece no Mobile) */}
                <button
                    className="md:hidden text-white hover:text-neon transition-colors p-2"
                    onClick={() => setIsOpen(!isOpen)}
                    aria-label="Toggle Menu"
                >
                    {isOpen ? <X size={28} /> : <Menu size={28} />}
                </button>
            </div>

            {/* MENU MOBILE (Dropdown Animado) */}
            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: "auto" }}
                        exit={{ opacity: 0, height: 0 }}
                        className="md:hidden bg-[#0F172A] border-b border-white/10 overflow-hidden"
                    >
                        <ul className="flex flex-col items-center py-6 space-y-6">
                            {navItems.map((item) => (
                                <li key={item}>
                                    <a
                                        href={`#${item.toLowerCase()}`}
                                        onClick={() => {
                                            setActive(item);
                                            setIsOpen(false); // Fecha o menu ao clicar
                                        }}
                                        className={`text-xl font-mono font-medium ${active === item ? "text-neon" : "text-gray-300"
                                            }`}
                                    >
                                        {item}
                                    </a>
                                </li>
                            ))}
                        </ul>
                    </motion.div>
                )}
            </AnimatePresence>
        </nav>
    );
}