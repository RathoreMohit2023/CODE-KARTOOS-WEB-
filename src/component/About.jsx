import React from 'react'
import aboutImage from '../assets/Rerference.png'

export default function About() {
    return (
        <section id="about" className="bg-[#ffffff] px-6 py-24 text-white">
            <div className="max-w-7xl mx-auto grid gap-12 lg:grid-cols-[1.05fr_0.95fr] items-center">
                <div className="space-y-8">
                    <div className="space-y-3">
                        <span className="text-m font-bold uppercase tracking-[0.4em] text-[#38B4FF]">About Us</span>
                        <h2 className="text-3xl font-semibold leading-tight text-black md:text-5xl">
                            Building Tomorrow’s <span className="text-[#0081FF]">Solutions</span> Today.
                        </h2>
                    </div>
                    <p className="max-w-2xl text-base leading-8 text-black/70">
                        CodeKartoos Technologies is a software development company focused on delivering innovative digital solutions. We combine creativity, technology, and strategy to help businesses grow and lead in the digital era.
                    </p>

                    <div className="grid gap-4 sm:grid-cols-3">
                        <div className="rounded-3xl bg-slate-950/80 p-6 text-center shadow-lg shadow-[#0066FF15] ring-1 ring-white/10">
                            <p className="text-3xl font-semibold text-white">10+</p>
                            <p className="mt-2 text-sm text-slate-400">Projects Delivered</p>
                        </div>
                        <div className="rounded-3xl bg-slate-950/80 p-6 text-center shadow-lg shadow-[#FF8C2D15] ring-1 ring-white/10">
                            <p className="text-3xl font-semibold text-white">5+</p>
                            <p className="mt-2 text-sm text-slate-400">Happy Clients</p>
                        </div>
                        <div className="rounded-3xl bg-slate-950/80 p-6 text-center shadow-lg shadow-[#22D3EE15] ring-1 ring-white/10">
                            <p className="text-3xl font-semibold text-white">100%</p>
                            <p className="mt-2 text-sm text-slate-400">Commitment</p>
                        </div>
                    </div>
                </div>

                <div className="rounded-[32px] bg-slate-950/80 p-4 ring-1 ring-white/10 shadow-[0_30px_80px_rgba(0,0,0,0.35)]">
                    <img
                        src={aboutImage}
                        alt="About CodeKartoos team"
                        className="h-96 w-full rounded-[28px] object-cover"
                    />
                </div>
            </div>
        </section>
    )
}
