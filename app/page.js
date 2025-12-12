"use client";

import Link from "next/link";
import { Card } from "@/components/ui/Card";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { Chatbot } from "@/components/features/Chatbot";
import { ChatTrigger } from "@/components/features/ChatTrigger";
import { Button } from "@/components/ui/Button";
import { Check, ArrowRight, Sparkles, BarChart3, BookOpen, Layers, Target, Lightbulb, CheckCircle2, GraduationCap, Briefcase, RefreshCw, TrendingUp, Users, ChevronRight, Cpu } from "lucide-react";
import { FadeIn, SlideUp, ScaleIn, StaggerContainer, staggerItem, InteractiveHoverText } from "@/components/ui/Motion";
import { motion } from "framer-motion";

export default function Home() {
    return (
        <main className="min-h-screen flex flex-col overflow-x-hidden">
            <Navbar />

            <div className="relative z-10 bg-[#F9F8F6] mb-[800px] md:mb-[500px] shadow-2xl">

                {/* 1. Hero Section */}
                <section className="relative pt-32 pb-20 lg:pt-40 lg:pb-32 overflow-hidden">
                    <div className="container mx-auto px-6 md:px-12">
                        <div className="flex flex-col items-center text-center max-w-5xl mx-auto mb-20">
                            <div className="mb-8">
                                <InteractiveHoverText
                                    text="Elevate How You Work."
                                    className="text-primary-900 font-heading text-balance block text-6xl md:text-8xl leading-[1.1] font-semibold tracking-tight"
                                    delay={0.1}
                                    as="h1"
                                />
                                <br className="hidden md:block" />
                                <InteractiveHoverText
                                    text="Accelerate Where You’re Going."
                                    className="text-secondary italic font-heading text-balance block text-6xl md:text-8xl leading-[1.1] font-semibold tracking-tight"
                                    delay={0.5}
                                    as="span"
                                />
                            </div>

                            <SlideUp delay={0.2}>
                                <p className="text-xl md:text-2xl text-secondary max-w-2xl mx-auto leading-relaxed font-normal font-sans mb-10">
                                    ELV8S (E-L-V-8-S) is a training and coaching partner that helps students, professionals, and teams navigate the modern workplace with clarity, confidence, and the smart use of AI.
                                </p>
                            </SlideUp>

                            <SlideUp delay={0.3}>
                                <div className="flex flex-col sm:flex-row gap-5 justify-center">
                                    <motion.div whileTap={{ scale: 0.95 }}>
                                        <Button size="lg" className="shadow-xl shadow-primary-900/10 font-heading tracking-widest uppercase text-xs font-bold rounded-full px-8 py-6">
                                            Book a Free Consultation
                                        </Button>
                                    </motion.div>
                                    <motion.div whileTap={{ scale: 0.95 }}>
                                        <Button variant="outline" size="lg" className="group font-heading tracking-widest uppercase text-xs font-bold border-neutral-300 border rounded-full px-8 py-6 hover:bg-neutral-100" asChild>
                                            <Link href="/programs">
                                                Explore Programs <ChevronRight size={14} className="ml-2 group-hover:translate-x-1 transition-transform" />
                                            </Link>
                                        </Button>
                                    </motion.div>
                                </div>
                            </SlideUp>
                        </div>

                        {/* Visual Content - Centered */}
                        <ScaleIn delay={0.4} className="relative max-w-4xl mx-auto">
                            <motion.div
                                className="relative z-10 aspect-[16/9] rounded-[2rem] overflow-hidden shadow-hard bg-neutral-100 group"
                                animate={{ y: [0, -10, 0] }}
                                transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
                            >
                                <img
                                    src="/images/hero.png"
                                    alt="Professional presenting to team"
                                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                                />
                                <div className="absolute inset-0 bg-gradient-to-tr from-primary-900/10 to-transparent transition-opacity duration-700 group-hover:opacity-0" />
                            </motion.div>
                        </ScaleIn>
                    </div>
                </section>

                {/* Separator */}
                <div className="w-full h-px bg-gradient-to-r from-transparent via-neutral-300 to-transparent opacity-50" />

                {/* 2. What is ELV8S? */}
                <section className="py-32">
                    <div className="container mx-auto px-6 md:px-12">
                        <FadeIn className="max-w-4xl mx-auto text-center mb-24">
                            <h2 className="mb-8 font-heading text-primary-900">What is ELV8S?</h2>
                            <p className="text-2xl text-secondary leading-relaxed font-normal font-sans">
                                We bridge the gap between academic theory and professional reality. Whether you’re a student, a new hire, or a team leader, we provide the practical skills, frameworks, and AI fluency needed to succeed in today’s fast-paced business environment.
                            </p>
                        </FadeIn>

                        <StaggerContainer className="grid md:grid-cols-3 gap-8">
                            {[
                                {
                                    icon: Briefcase,
                                    title: "Demystifying the Corporate World",
                                    desc: "How decisions are made, how work really gets done, and what high performance actually looks like.",
                                    color: "bg-amber-500 text-white"
                                },
                                {
                                    icon: Users,
                                    title: "Embedding Practical Skills",
                                    desc: "Communication, collaboration, problem-solving, decision-making, and professional presence.",
                                    color: "bg-emerald-500 text-white"
                                },
                                {
                                    icon: Cpu,
                                    title: "Integrating AI",
                                    desc: "Using the right tools and workflows to work faster, think sharper, and deliver better outcomes.",
                                    color: "bg-rose-500 text-white"
                                },
                            ].map((item, i) => (
                                <motion.div
                                    variants={staggerItem}
                                    key={i}
                                    className="group p-10 rounded-3xl bg-card transition-all duration-500 cursor-default hover:shadow-medium"
                                    whileHover={{ y: -4 }}
                                    whileTap={{ scale: 0.98 }}
                                >
                                    <div className={`w-12 h-12 rounded-full flex items-center justify-center mb-8 ${item.color}`}>
                                        <item.icon className="w-6 h-6 stroke-[2]" />
                                    </div>
                                    <h3 className="text-2xl font-semibold mb-4 font-heading text-primary-900">{item.title}</h3>
                                    <p className="text-base text-secondary leading-relaxed font-sans">{item.desc}</p>
                                </motion.div>
                            ))}
                        </StaggerContainer>
                    </div>
                </section>

                {/* 3. Mission Section */}
                <section className="py-32 bg-primary-900 relative overflow-hidden text-white">
                    <div className="absolute top-0 right-0 w-1/2 h-full bg-gradient-to-l from-black/20 to-transparent opacity-50" />
                    <div className="container mx-auto px-6 md:px-12 relative z-10">
                        <div className="grid md:grid-cols-2 gap-20 items-center">
                            <SlideUp>
                                <h2 className="text-white mb-8 leading-tight">Our Mission</h2>
                                <p className="text-2xl text-white/90 mb-10 font-light leading-relaxed">
                                    The mission of ELV8S is to translate and demystify the world of work so people at every career stage can:
                                </p>
                                <div className="space-y-6 mb-12">
                                    {["Show up with confidence", "Deliver with clarity", "Grow with intention and purpose"].map((item, i) => (
                                        <div key={i} className="flex items-center gap-4 group">
                                            <div className="w-6 h-6 rounded-full border border-white/30 flex items-center justify-center group-hover:bg-accent-500 group-hover:border-accent-500 transition-colors">
                                                <CheckCircle2 className="w-3 h-3 text-white" />
                                            </div>
                                            <span className="text-xl font-medium text-white/90">{item}</span>
                                        </div>
                                    ))}
                                </div>
                                <p className="text-lg text-white/70 font-light border-l-2 border-accent-500 pl-6 italic">
                                    We don’t just transfer knowledge. We design transformative learning experiences that change how you think, how you work, and how you show up in the world.
                                </p>
                            </SlideUp>

                            <ScaleIn delay={0.2} className="relative h-[600px] rounded-[2rem] overflow-hidden border border-white/10 bg-white/5 backdrop-blur-sm group">
                                <img
                                    src="/images/mission.png"
                                    alt="Diverse team collaborating"
                                    className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                                />
                                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-80" />
                            </ScaleIn>
                        </div>
                    </div>
                </section>

                {/* 4. What We Do - Bento Grid */}
                <section className="py-32">
                    <div className="container mx-auto px-6 md:px-12">
                        <FadeIn className="mb-20">
                            <h2 className="mb-6 font-heading text-primary-900">What We Do</h2>
                        </FadeIn>

                        <div className="grid md:grid-cols-3 gap-6">
                            {/* Item 1 - Spans 2 Columns */}
                            <motion.div
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                className="md:col-span-2 p-12 rounded-[2rem] bg-card hover:shadow-medium transition-all duration-500"
                            >
                                <h3 className="text-3xl font-semibold mb-6 text-primary-900 font-heading">Workplace-Readiness & Performance</h3>
                                <p className="text-lg text-secondary leading-relaxed font-sans max-w-2xl">
                                    We help individuals understand expectations at work, manage stakeholders, communicate clearly, and navigate real-world situations that don’t appear in textbooks.
                                </p>
                                <div className="mt-8">
                                    <Link href="/programs" className="inline-flex items-center gap-2 text-sm font-bold text-primary-900 uppercase tracking-widest hover:text-accent-600 transition-colors">
                                        Learn more <ArrowRight size={16} />
                                    </Link>
                                </div>
                            </motion.div>

                            {/* Item 2 */}
                            <motion.div
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: 0.1 }}
                                className="p-12 rounded-[2rem] bg-card hover:shadow-medium transition-all duration-500"
                            >
                                <h3 className="text-2xl font-semibold mb-6 text-primary-900 font-heading">AI-Powered Ways of Working</h3>
                                <p className="text-base text-secondary leading-relaxed font-sans">
                                    We teach you how to use AI—not as a buzzword, but as a daily companion for research, writing, analysis, planning, and problem-solving.
                                </p>
                            </motion.div>

                            {/* Item 3 */}
                            <motion.div
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: 0.2 }}
                                className="p-12 rounded-[2rem] bg-card hover:shadow-medium transition-all duration-500"
                            >
                                <h3 className="text-2xl font-semibold mb-6 text-primary-900 font-heading">Finance & Banking Enablement</h3>
                                <p className="text-base text-secondary leading-relaxed font-sans">
                                    For those in, or entering, financial services, we provide structured guidance and coaching around key certifications and skills.
                                </p>
                            </motion.div>
                        </div>
                    </div>
                </section>

                {/* Separator */}
                <div className="w-full h-px bg-gradient-to-r from-transparent via-neutral-300 to-transparent opacity-50" />

                {/* 5. Who We Work With */}
                <section className="py-32 text-center relative overflow-hidden">
                    <div className="container mx-auto px-6 md:px-12 relative z-10">
                        <SlideUp>
                            <h2 className="text-primary-900 mb-8 font-heading">Who We Work With</h2>
                            <p className="text-2xl text-secondary max-w-2xl mx-auto font-normal mb-20 font-sans">
                                If you’re serious about your growth and impact, ELV8S is built for you.
                            </p>
                        </SlideUp>

                        <div className="grid md:grid-cols-3 gap-8">
                            {[
                                {
                                    icon: GraduationCap,
                                    title: "Students & Graduates",
                                    desc: "Bridge the gap between academic theory and workplace reality.",
                                    color: "bg-amber-500 text-white"
                                },
                                {
                                    icon: Briefcase,
                                    title: "Early Career Professionals",
                                    desc: "Accelerate your trajectory. Master the skills that get you noticed.",
                                    color: "bg-emerald-500 text-white"
                                },
                                {
                                    icon: TrendingUp,
                                    title: "Team Leaders & Managers",
                                    desc: "Equip your team with a shared language for performance.",
                                    color: "bg-rose-500 text-white"
                                },
                            ].map((item, i) => (
                                <motion.div
                                    key={i}
                                    whileHover={{ y: -4 }}
                                    whileTap={{ scale: 0.98 }}
                                    className="group p-10 rounded-[2.5rem] bg-white border border-neutral-100 hover:shadow-medium transition-all duration-300"
                                >
                                    <div className={`w-16 h-16 rounded-full flex items-center justify-center mb-6 mx-auto transition-colors duration-300 ${item.color}`}>
                                        <item.icon className="w-8 h-8" />
                                    </div>
                                    <h3 className="text-xl font-bold mb-3 text-primary-900">{item.title}</h3>
                                    <p className="text-secondary leading-relaxed font-sans text-base">{item.desc}</p>
                                </motion.div>
                            ))}
                        </div>
                    </div>
                </section>

                {/* 6. ELV8S Training Snapshot - True Bento Grid */}
                <section className="py-32">
                    <div className="container mx-auto px-6 md:px-12">
                        <FadeIn className="mb-20">
                            <h2 className="font-heading text-primary-900">ELV8S Training Snapshot</h2>
                        </FadeIn>

                        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 auto-rows-[300px]">
                            {/* Item 1 - Core (Wide) */}
                            <motion.div
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                className="md:col-span-2 relative rounded-[2.5rem] overflow-hidden group cursor-pointer bg-neutral-100"
                            >
                                <img
                                    src="/images/core_visual.png"
                                    alt="ELV8S Core"
                                    className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                                />
                                <div className="absolute inset-0 bg-black/20 group-hover:bg-black/10 transition-colors duration-500" />
                                <div className="absolute bottom-0 left-0 p-10">
                                    <p className="text-xs font-bold tracking-widest text-white/80 uppercase mb-2">Workplace Readiness</p>
                                    <h3 className="text-3xl font-semibold text-white font-heading">ELV8S Core</h3>
                                </div>
                            </motion.div>

                            {/* Item 2 - AI (Tall) */}
                            <motion.div
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: 0.1 }}
                                className="md:row-span-2 relative rounded-[2.5rem] overflow-hidden group cursor-pointer bg-neutral-100"
                            >
                                <img
                                    src="/images/ai_visual.png"
                                    alt="ELV8S AI"
                                    className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                                />
                                <div className="absolute inset-0 bg-black/20 group-hover:bg-black/10 transition-colors duration-500" />
                                <div className="absolute bottom-0 left-0 p-10">
                                    <p className="text-xs font-bold tracking-widest text-white/80 uppercase mb-2">Working Smarter</p>
                                    <h3 className="text-3xl font-semibold text-white font-heading">ELV8S AI</h3>
                                </div>
                            </motion.div>

                            {/* Item 3 - Finance (Square) */}
                            <motion.div
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: 0.2 }}
                                className="md:col-span-2 relative rounded-[2.5rem] overflow-hidden group cursor-pointer bg-neutral-100"
                            >
                                <img
                                    src="/images/finance_visual.png"
                                    alt="ELV8S Finance"
                                    className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                                />
                                <div className="absolute inset-0 bg-black/20 group-hover:bg-black/10 transition-colors duration-500" />
                                <div className="absolute bottom-0 left-0 p-10">
                                    <p className="text-xs font-bold tracking-widest text-white/80 uppercase mb-2">Career Pathways</p>
                                    <h3 className="text-3xl font-semibold text-white font-heading">ELV8S Finance</h3>
                                </div>
                            </motion.div>
                        </div>
                    </div>
                </section>


                {/* 8. Closing CTA */}
                <section className="py-32 relative overflow-hidden bg-primary-950">
                    <div className="absolute inset-0 bg-primary-950" />
                    <div className="container mx-auto px-6 md:px-12 relative z-10 text-center text-white">
                        <SlideUp>
                            <h2 className="text-white text-4xl md:text-5xl mb-8 tracking-tight">Ready to Elevate Your Next Step?</h2>
                            <p className="text-white/80 text-xl max-w-2xl mx-auto mb-10 font-light">
                                Whether you’re preparing for your first role, aiming for promotion, or re-designing how your team works, ELV8S can help you move with more confidence and clarity.
                            </p>
                            <Button variant="white" size="lg" className="h-16 px-12 text-lg shadow-2xl hover:scale-105 transition-transform duration-300">
                                Book a Free Consultation
                            </Button>
                        </SlideUp>
                    </div>
                </section>

            </div>
            <Footer />
            <Chatbot />
        </main>
    );
}
