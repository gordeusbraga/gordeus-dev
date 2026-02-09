"use client";

import Image from "next/image";
import { Github, ChevronLeft, ChevronRight, Download } from "lucide-react";
import { motion } from "framer-motion";

const techs = [
    "HTML5", "/", "CSS3", "/", "Desenvolvimento Mobile", "/", "Desenvolvimento WEB", "/", "JavaScript", "/", "NodeJS", "/", "React", "/", "NextJS", "/", "TypeScript", "/", "React Native", "/", "Git",
    "/", "HTML5", "/", "CSS3", "/", "Desenvolvimento Mobile", "/", "Desenvolvimento WEB", "/", "JavaScript", "/", "NodeJS", "/", "React", "/", "NextJS", "/", "TypeScript", "/", "React Native", "/", "Git"
];

export default function Hero() {
    return (
        <section id="home" className="relative min-h-screen bg-transparent text-white overflow-hidden flex flex-col justify-center pt-20">

            <div className="container mx-auto px-6 grid md:grid-cols-2 gap-12 items-center flex-grow">


                <motion.div
                    initial={{ opacity: 0, x: -50 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.8 }}
                    className="space-y-6 relative z-10 flex flex-col items-center text-center md:items-start md:text-left"
                >
                    <h2 className="text-2xl md:text-3xl font-medium text-gray-300 pt-5">Olá,</h2>

                    <div className="flex items-center gap-4">

                        {/* <span className="hidden md:block w-12 h-0.5 bg-neon shadow-[0_0_10px_#00ff88] pr-10"></span> */}

                        <h1 className="text-3xl md:text-4xl font-bold leading-tight">
                            Eu sou o Matheus <br className="md:hidden" />
                            <span className="text-gray-300 block md:inline mt-2 md:mt-0">(Gordeus <span className="text-neon">DEV</span>)</span>
                        </h1>
                    </div>

                    <h2 className="text-4xl md:text-5xl font-extrabold font-mono">
                        Desenvolvedor <span className="text-neon drop-shadow-[0_0_5px_rgba(0,255,136,0.5)] block md:inline">Full Stack</span>
                    </h2>


                    <div className="flex flex-wrap justify-center md:justify-start gap-4 pt-4">

                        <a
                            href="https://github.com/gordeusbraga"
                            target="_blank"
                            className="flex items-center gap-2 px-6 py-3 bg-[#1E293B] rounded-lg hover:bg-[#283547] transition-all hover:scale-105 border border-white/5 font-mono font-bold"
                        >
                            GitHub <Github size={20} />
                        </a>

                        <a
                            href="/MatheusBCPedrosaCurriculo.pdf"
                            download
                            className="flex items-center gap-2 px-6 py-3 bg-[#1E293B] rounded-lg hover:bg-[#283547] transition-all hover:scale-105 border border-white/5 font-mono font-bold"
                        >
                            Currículo <Download size={20} />
                        </a>
                    </div>
                </motion.div>


                <motion.div
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.8, delay: 0.2 }}
                    className="relative flex justify-center items-center"
                >

                    <div className="relative w-[280px] h-[280px] md:w-[400px] md:h-[400px]">

                        <div className="absolute inset-0 bg-neon rounded-full blur-[80px] opacity-20 animate-pulse"></div>
                        <div className="absolute inset-0 rounded-full border-[6px] border-neon shadow-[0_0_20px_#00ff88]"></div>


                        <div className="absolute inset-2 rounded-full overflow-hidden bg-gray-900">
                            <Image
                                src="/perfil.png"
                                alt="Matheus Gordeus"
                                fill
                                className="object-cover"
                                priority
                                unoptimized
                            />
                        </div>


                        <motion.div
                            animate={{ y: [0, -10, 0] }}
                            transition={{ repeat: Infinity, duration: 3, ease: "easeInOut" }}
                            className="absolute -top-6 -left-6 text-neon"
                        >
                            <ChevronLeft size={64} strokeWidth={1} />
                        </motion.div>

                        <motion.div
                            animate={{ y: [0, 10, 0] }}
                            transition={{ repeat: Infinity, duration: 3, ease: "easeInOut", delay: 1.5 }}
                            className="absolute -bottom-6 -right-6 text-neon"
                        >
                            <ChevronRight size={64} strokeWidth={1} />
                        </motion.div>
                    </div>
                </motion.div>
            </div>

            <div className="w-full border-t border-b border-white/10 bg-[#0F172A]/50 backdrop-blur-sm py-4 mt-12 md:mt-0">
                <div className="flex overflow-hidden relative w-full">
                    <motion.div
                        className="flex gap-16 items-center whitespace-nowrap"
                        animate={{ x: ["0%", "-50%"] }}
                        transition={{
                            repeat: Infinity,
                            ease: "linear",
                            duration: 30
                        }}
                    >
                        {techs.map((tech, index) => (
                            <span
                                key={index}
                                className="text-gray-400 font-mono text-lg uppercase tracking-wider hover:text-neon transition-colors cursor-default"
                            >
                                {tech}
                            </span>
                        ))}
                    </motion.div>
                </div>
            </div>
        </section>
    );
}