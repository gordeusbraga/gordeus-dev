"use client";

import { motion } from "framer-motion";
import { Monitor, Smartphone, Code2, Terminal } from "lucide-react";

export default function About() {
    return (
        <section
            id="sobre"
            className="relative bg-transparent text-white py-20 overflow-hidden"
        >
            <div className="absolute inset-0 z-0 pointer-events-none">

                <div
                    className="absolute inset-0 opacity-30"
                    style={{
                        backgroundImage: "linear-gradient(45deg, #ffffff 1px, transparent 1px)",
                        backgroundSize: "30px 30px"
                    }}
                ></div>

                <div className="absolute inset-0 bg-gradient-to-t from-dark via-transparent to-dark"></div>
            </div>

            <div className="container mx-auto px-6 grid md:grid-cols-[1fr_2fr] gap-12 items-start relative z-10">

                <motion.div
                    initial={{ opacity: 0, x: -50 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8 }}
                    className="hidden md:flex flex-col gap-12 mt-24 border-l-2 border-neon/30 pl-8 relative"
                >
                    <div className="absolute left-[-2px] top-0 h-1/2 w-0.5 bg-neon shadow-[0_0_15px_#00ff88]"></div>

                    <div className="absolute left-[-6px] top-1/2 w-3 h-3 bg-neon rounded-full shadow-[0_0_10px_#00ff88]"></div>

                    <div className="flex items-center gap-4 group">
                        <div className="p-3 rounded-lg bg-white/5 border border-white/10 group-hover:border-neon/50 transition-colors">
                            <Monitor className="text-neon" size={32} />
                        </div>
                        <div className="font-mono text-sm text-gray-400">
                            <p className="text-white font-bold">Desenvolvimento Web</p>
                            <span>(Sites)</span>
                        </div>
                    </div>


                    <div className="flex items-center gap-4 group">
                        <div className="p-3 rounded-lg bg-white/5 border border-white/10 group-hover:border-neon/50 transition-colors">
                            <Smartphone className="text-white group-hover:text-neon transition-colors" size={32} />
                        </div>
                        <div className="font-mono text-sm text-gray-400">
                            <p className="text-white font-bold">Desenvolvimento Mobile</p>
                            <span>(Aplicativos)</span>
                        </div>
                    </div>
                </motion.div>


                <motion.div
                    initial={{ opacity: 0, y: 50 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8, delay: 0.2 }}
                >
                    <h2 className="text-4xl md:text-5xl font-mono font-bold mb-12 gap-4 text-center">
                        Sobre Mim
                    </h2>

                    <div className="space-y-6 text-gray-300 font-mono text-base md:text-lg leading-relaxed">

                        <p>
                            Desenvolvedor <span className="text-neon">Full Stack</span> apaixonado por <span className="text-neon">transformar ideias</span> em soluções reais que <span className="text-neon">impactam</span> o dia a dia das pessoas.
                        </p>

                        <p>
                            Minha jornada na tecnologia começou em 2021, desenvolvendo uma base sólida em lógica de programação e uma <span className="text-neon">curiosidade</span> constante que me levou a <span className="text-neon">explorar</span> desde o hardware até sistemas complexos.
                        </p>

                        <p>
                            Atualmente, curso <span className="text-neon">Ciência da Computação</span> e foco na criação de aplicações escaláveis utilizando o ecossistema <span className="text-neon">React</span>, <span className="text-neon">Node.js</span> e <span className="text-neon">TypeScript</span>.
                        </p>

                        <p>
                            Além de escrever código, possuo experiência prática em infraestrutura Linux (VPS) e bancos de dados (PostgreSQL, SQLite, Firebase, Supabase), o que me permite ter uma <span className="text-neon">visão 360º</span> do ciclo de vida de um software, do planejamento e arquitetura ao <span className="text-neon">deploy</span> e <span className="text-neon">experiência final do usuário</span>.
                        </p>

                    </div>
                </motion.div>

            </div>
        </section>
    );
}