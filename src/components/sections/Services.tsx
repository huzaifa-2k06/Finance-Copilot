"use client";

import { Box, Bot, BrainCircuit } from "lucide-react";
import { ServiceCard } from "@/components/ui/ServiceCard";

const services = [
    {
        title: "3D & AR Modeling",
        description: "Immersive 3D assets and Augmented Reality experiences that bring your products to life in the digital space.",
        icon: Box,
    },
    {
        title: "AI Agents",
        description: "Intelligent autonomous agents designed to automate complex workflows and enhance decision-making processes.",
        icon: BrainCircuit,
    },
    {
        title: "Smart Chatbots",
        description: "Next-gen conversational AI that provides 24/7 support and personalized interactions for your customers.",
        icon: Bot,
    },
];

export function Services() {
    return (
        <section id="services" className="py-24 bg-background relative">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center mb-16">
                    <h2 className="text-3xl md:text-5xl font-bold mb-6 bg-clip-text text-transparent bg-gradient-to-r from-white to-gray-500">
                        Our Expertise
                    </h2>
                    <p className="text-gray-400 max-w-2xl mx-auto text-lg">
                        We blend creativity with cutting-edge technology to deliver solutions that redefine what's possible.
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {services.map((service, index) => (
                        <ServiceCard key={index} {...service} index={index} />
                    ))}
                </div>
            </div>
        </section>
    );
}
