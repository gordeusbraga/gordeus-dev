"use client";

import { useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronLeft, ChevronRight, ArrowRight, ArrowLeft } from "lucide-react";
const projects = [
    {
        id: 1,
        title: "Print Minas",
        type: "Freelance",
        images: [
            "/projects/printminas-login.png",
            "/projects/printminas-comissoes.png",
            "/projects/printminas-visaogeral.png",
            "/projects/printminas-clientes.png",
            "/projects/printminas-sidebar.png",
            "/projects/printminas-propostas.png",
            "/projects/printmias-modalpropostas.png",
            "/projects/printminas-propostamodal2.png",
            "/projects/printminas-propostamodal3.png",
            "/projects/printminas-modalcliente.png",
            "/projects/printminas-modalclientes2.png",
            "/projects/printminas-estoque.png",
            "/projects/printminas-equipe.png",
            "/projects/printminas-contratos.png",
            "/projects/printminas-clientes.png",
            "/projects/printminas-adicionarequipamento.png",
            "/projects/printminas-acoes.png",

        ],
        description: [
            <>Plataforma <span className="text-neon">para gestão de orçamentos</span>, locações e equipamentos.</>,
            <>O sistema <span className="text-neon">automatiza</span> todo o fluxo burocrático, desde a <span className="text-neon">geração de contratos e propostas em PDF</span> até o <span className="text-neon">envio por e-mail e assinatura.</span></>
        ],
        techs: ["Node.js", "React", "TypeScript", "PostgreSQL", "Docker"]
    },

];

export default function Projects() {
    const [currentIndex, setCurrentIndex] = useState(0);
    const [currentImageIndex, setCurrentImageIndex] = useState(0);

    const activeProject = projects[currentIndex];


    const nextProject = () => {
        setCurrentIndex((prev) => (prev + 1) % projects.length);
        setCurrentImageIndex(0);
    };

    const prevProject = () => {
        setCurrentIndex((prev) => (prev - 1 + projects.length) % projects.length);
        setCurrentImageIndex(0);
    };

    const nextImage = (e: React.MouseEvent) => {
        e.stopPropagation();
        setCurrentImageIndex((prev) => (prev + 1) % activeProject.images.length);
    };

    const prevImage = (e: React.MouseEvent) => {
        e.stopPropagation();
        setCurrentImageIndex((prev) => (prev - 1 + activeProject.images.length) % activeProject.images.length);
    };

    return (

        <section id="projetos" className="relative min-h-screen bg-transparent text-white pt-2 pb-16 overflow-hidden flex flex-col justify-center">


            <div className="absolute inset-0 z-0 pointer-events-none opacity-20">
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[300%] h-[300%] border-r-2 border-neon/10 rotate-45 transform origin-center -ml-[40%]"></div>
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[300%] h-[300%] border-r-2 border-neon/10 rotate-45 transform origin-center ml-[40%]"></div>
            </div>

            <div className="container mx-auto px-6 relative z-10">

                <div className="text-center mb-8 md:mb-12">
                    <h2 className="text-4xl md:text-5xl font-mono mb-2 font-bold gap-4">Projetos</h2>

                    <AnimatePresence mode="wait">
                        <motion.h3
                            key={activeProject.id}
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -10 }}
                            className="text-xl md:text-2xl font-bold"
                        >
                            {activeProject.title} <span className="text-gray-400 font-normal text-base">({activeProject.type})</span>
                        </motion.h3>
                    </AnimatePresence>
                </div>
                <div className="relative max-w-4xl mx-auto">

                    <div className="hidden md:block">
                        {projects.length > 1 && (
                            <>

                                <button onClick={prevProject} className="absolute -left-12 top-1/2 -translate-y-1/2 p-2 rounded-full bg-white/5 border border-white/10 hover:border-neon hover:text-neon transition-all z-20">
                                    <ChevronLeft size={28} />
                                </button>
                                <button onClick={nextProject} className="absolute -right-12 top-1/2 -translate-y-1/2 p-2 rounded-full bg-white/5 border border-white/10 hover:border-neon hover:text-neon transition-all z-20">
                                    <ChevronRight size={28} />
                                </button>
                            </>
                        )}
                    </div>

                    <AnimatePresence mode="wait">
                        <motion.div
                            key={activeProject.id}
                            initial={{ opacity: 0, x: 50 }}
                            animate={{ opacity: 1, x: 0 }}
                            exit={{ opacity: 0, x: -50 }}
                            transition={{ duration: 0.4 }}

                            className="bg-[#1E293B]/50 backdrop-blur-md rounded-2xl border border-white/10 p-4 md:p-6"
                        >

                            <div className="relative aspect-video w-full rounded-xl overflow-hidden bg-black/50 border border-white/5 group">
                                <Image
                                    src={activeProject.images[currentImageIndex]}
                                    alt={activeProject.title}
                                    fill
                                    className="object-contain transition-transform duration-700"
                                    quality={100}
                                />


                                {activeProject.images.length > 1 && (
                                    <>
                                        <button onClick={prevImage} className="absolute left-2 top-1/2 -translate-y-1/2 p-2 bg-black/50 rounded-full text-white hover:bg-neon hover:text-black transition-colors md:opacity-0 md:group-hover:opacity-100">
                                            <ChevronLeft size={20} />
                                        </button>
                                        <button onClick={nextImage} className="absolute right-2 top-1/2 -translate-y-1/2 p-2 bg-black/50 rounded-full text-white hover:bg-neon hover:text-black transition-colors md:opacity-0 md:group-hover:opacity-100">
                                            <ChevronRight size={20} />
                                        </button>

                                        <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2 z-10">
                                            {activeProject.images.map((_, idx) => (
                                                <button
                                                    key={idx}
                                                    onClick={() => setCurrentImageIndex(idx)}
                                                    className={`w-2 h-2 md:w-2.5 md:h-2.5 rounded-full transition-all ${idx === currentImageIndex ? "bg-neon w-6 md:w-8" : "bg-black/50 hover:bg-white"}`}
                                                />
                                            ))}
                                        </div>
                                    </>
                                )}
                            </div>

                            <div className="mt-4 md:mt-6 space-y-4">
                                <ul className="space-y-2">
                                    {activeProject.description.map((desc, index) => (
                                        <li key={index} className="flex items-start gap-3 text-gray-300 font-mono text-sm md:text-[15px]">
                                            <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-neon shrink-0 shadow-[0_0_8px_#00ff88]" />
                                            <span>{desc}</span>
                                        </li>
                                    ))}
                                </ul>

                                <div className="flex flex-wrap gap-2 pt-4 border-t border-white/10">
                                    {activeProject.techs.map((tech) => (
                                        <span key={tech} className="px-2.5 py-1 rounded-full bg-neon/10 text-neon text-[11px] font-mono border border-neon/20">
                                            {tech}
                                        </span>
                                    ))}
                                </div>
                            </div>

                        </motion.div>
                    </AnimatePresence>
                    <div className="flex md:hidden justify-between mt-6 gap-4">
                        <button
                            onClick={prevProject}
                            className="flex-1 py-3 bg-white/5 rounded-lg border border-white/10 flex justify-center items-center text-sm font-mono hover:bg-white/10 active:scale-95 transition-all"
                        >
                            <ArrowLeft size={18} className="mr-2" /> Anterior
                        </button>
                        <button
                            onClick={nextProject}
                            className="flex-1 py-3 bg-white/5 rounded-lg border border-white/10 flex justify-center items-center text-sm font-mono hover:bg-white/10 active:scale-95 transition-all"
                        >
                            Próximo <ArrowRight size={18} className="ml-2" />
                        </button>
                    </div>

                </div>
            </div>
        </section>
    );
}