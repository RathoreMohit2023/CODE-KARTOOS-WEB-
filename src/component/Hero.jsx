import React from 'react'
import heroImage from '../assets/Rerference.png'

const Hero = () => {
    return (
        <section id="home" className="min-h-screen bg-[#050B17] text-white pt-24">
            <div className="max-w-7xl mx-auto px-6 py-16 lg:py-24">
                <div className="grid items-center gap-12 lg:grid-cols-[1.1fr_0.9fr]">
                    <div className="space-y-8">
                        <div className="inline-flex items-center rounded-full border border-[#0066FF]/20 bg-[#0066FF]/10 px-4 py-2 text-sm font-semibold text-[#7CC1FF]">
                            WE BUILD. YOU SCALE.
                        </div>

                        <div className="space-y-6">
                            <h1 className="text-4xl font-semibold tracking-tight text-white md:text-6xl lg:text-7xl">
                                WHERE <span className="text-[#0081FF]">CODE</span> <br /> BECOMES <span className="text-[#FF8C2D]">FIRE.</span>
                            </h1>
                            <p className="max-w-2xl text-base leading-8 text-slate-300 md:text-lg">
                                We are a team of passionate developers and innovators building powerful, scalable, and future-ready software solutions for ambitious brands.
                            </p>
                        </div>

                        <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
                            <a
                                href="#services"
                                className="inline-flex items-center justify-center rounded-full bg-[#0066FF] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[#0081FF]"
                            >
                                Explore Services
                            </a>
                            <a
                                href="#projects"
                                className="inline-flex items-center justify-center rounded-full border border-white/20 bg-white/5 px-6 py-3 text-sm font-semibold text-white transition hover:border-[#0066FF] hover:text-[#0066FF]"
                            >
                                View Projects
                            </a>
                        </div>
                    </div>

                    <div className="relative mx-auto max-w-xl overflow-hidden rounded-[32px] bg-slate-950/80 p-4 shadow-[0_30px_90px_rgba(0,133,255,0.16)]">
                        <div className="absolute -right-10 -top-10 h-40 w-40 rounded-full bg-[#0081FF]/20 blur-3xl" />
                        <div className="absolute -left-10 bottom-8 h-32 w-32 rounded-full bg-[#FF8C2D]/20 blur-3xl" />
                        <img
                            src={heroImage}
                            alt="CodeKartoos hero graphic"
                            className="relative h-[420px] w-full rounded-[28px] object-cover"
                        />
                    </div>
                </div>
            </div>
        </section>
    )
}

export default Hero