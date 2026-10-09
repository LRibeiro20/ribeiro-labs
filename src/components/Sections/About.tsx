"use client";

import { motion } from "framer-motion";
import { Server, Fingerprint, Layers } from "lucide-react";

export default function About() {
  const skills = [
    {
      icon: <Server className="text-primary mb-4" size={32} />,
      title: "Cloud-Native Backend Delivery",
      desc: "Designing and shipping production backend services on Google Cloud — Cloud Run, Pub/Sub, Cloud Scheduler — with Docker, CI/CD, and REST APIs handling real enterprise workloads."
    },
    {
      icon: <Fingerprint className="text-accent mb-4" size={32} />,
      title: "Enterprise Integrations",
      desc: "Integrating mission-critical identity and biometric systems — including Daon IdentityX for document verification, liveness detection, face recognition, and SSO — into production platforms serving financial institutions."
    },
    {
      icon: <Layers className="text-primary mb-4" size={32} />,
      title: "Full-Stack & Mobile Engineering",
      desc: "Owning end-to-end delivery across API design, Python backends, React web apps, and React Native mobile applications — from architecture through production support."
    }
  ];

  return (
    <section id="about" className="py-24 relative z-10 border-t border-white/5 bg-background">
      <div className="max-w-6xl mx-auto px-6">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-5xl font-bold mb-8">About Me</h2>
          <div className="text-white/70 max-w-4xl mx-auto text-lg space-y-6 text-left">
            <p>
             Software Engineer with 4+ years of experience building and delivering production software across backend, mobile, web, cloud, AI, and enterprise environments. Sole engineer at a software-solutions company, owning architecture and end-to-end delivery across application development, API design, third-party integrations, cloud infrastructure, testing, deployment, and production support. Experienced with Python, Java, TypeScript, React, React Native, PostgreSQL, Redis, Google Cloud, distributed systems, and AI/ML applications.
            </p>
          </div>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8">
          {skills.map((skill, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.8, delay: idx * 0.2 }}
              className="p-8 rounded-2xl bg-white/[0.02] border border-white/5 hover:border-white/10 transition-colors"
            >
              {skill.icon}
              <h3 className="text-xl font-semibold mb-2">{skill.title}</h3>
              <p className="text-white/50">{skill.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
