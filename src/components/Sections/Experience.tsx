"use client";

import { motion } from "framer-motion";
import { Briefcase } from "lucide-react";

export default function Experience() {
  const experiences = [
    {
      company: "TRANSDIGITAL, LDA",
      role: "Software Engineer",
      period: "Jun 2025 - Present",
      location: "Hybrid",
      description: [
        "Own architecture and end-to-end delivery as the sole engineer across Python backends, Android, AI applications, cloud infrastructure, integrations, testing, deployment, and production support.",
        "Lead the Android application for a production biometric identification platform deployed across 20 BCI branches, integrating Daon IdentityX for document verification, selfie matching, biometric capture, liveness, face recognition, and QR workflows",
        "Designed and implemented the integration between BCI's CAS-based SSO and IdentityX, enabling authentication through existing enterprise identity infrastructure without requiring Active Directory.",
        "Built and shipped 3 production Python backend services with Flask and REST APIs on Google Cloud, supporting authentication, document processing, messaging, and enterprise workflows.",
        "Designed asynchronous, event-driven workflows with Cloud Run, Pub/Sub, and Cloud Scheduler, including scheduled ingestion pipelines for legal documents.",
        "Architected and delivered an AI-powered legal research platform used by 68 users, owning the Flask backend, React application, and Vertex AI RAG architecture.",
        "Built ingestion and retrieval pipelines for ~1,000 legal documents and automated daily legal-gazette ingestion, reducing research workflows that could take up to a day to minutes.",
        "Develop and integrate Java-based services and Android applications with biometric identity and authentication platforms.",
        "Added Redis caching and cloud-native processing to improve backend responsiveness; production services handle 100+ requests/day",
        "Implement and maintain microservices responsible for integrating mobile applications, biometric SDKs, backend services, and enterprise systems.",
        "Support client implementations by troubleshooting integration issues, customizing solutions, and assisting with deployment and production support.",
        "Work with enterprise and banking-related clients, including BCI-related biometric identity solutions.",
        "stablished containerized CI/CD with Docker and GitHub Actions for production deployments to Google Cloud Run; collaborate directly with enterprise stakeholders from requirements through production support."
      ]
    },
    {
      company: "freelancer.com",
      role: "Artificial Intelligence Engineer",
      period: "Apr 2024 - Feb 2025",
      location: "EMEA · Remote",
      description: [
        "Collaborated with 15+ clients to deliver AI-powered features and custom ML models, integrating generative AI services and production ML pipelines into existing applications.",
        "Designed and implemented Flask-based APIs to expose machine learning models and AI capabilities, enabling seamless integration with customer applications.",
        "Developed a machine-learning recommendation system that improved user engagement and content discovery for a key client.",
        "Designed Flask APIs that exposed ML models and AI capabilities through maintainable backend interfaces, enabling existing applications to consume AI functionality.",
        "Integrated Gemini-based generative AI capabilities into diverse customer products, enhancing application functionality with advanced language understanding and content generation.",
        "Delivered end-to-end machine learning projects including data processing, model training, API development, testing, debugging, and deployment into production environments.",
        "Provided technical consultation and guidance to clients on AI strategy, model selection, and integration best practices, ensuring successful adoption of AI-driven features."
      ]
    },
    {
      company: "BoleiaChain",
      role: "Mobile Application Developer",
      period: "Jun 2024 - Nov 2024",
      location: "Hybrid",
      description: [
        "Mobile App Development: Writing and reviewing code to create mobile applications using React Native, ensuring they are efficient, functional, and high quality.",
        "Software Architecture: Designing the application architecture, choosing best practices and standards to ensure scalability, performance, and maintenance.",
        "API Integration: Working on integrating APIs, artificial intelligence, and external services, ensuring that applications can communicate correctly with other parts of the digital platform.",
        "Problem Solving: Identifying and resolving technical issues that arise during development, using debugging and testing to ensure application functionality.",
        "Continuous Improvement: Suggesting improvements and optimizations for existing code, always seeking to increase the efficiency and quality of the application.",
        "Mentoring and Training: Providing guidance and support to other developers on the team, helping them solve problems and improve their skills.",
        "Documentation: Maintaining clear and detailed documentation of code and development processes to facilitate future maintenance and scalability.",
        "Technological Update: Staying updated with the latest trends and advancements in React Native technology and mobile development in general, to ensure the platform uses the best practices and tools available.",
        "Testing and Quality: Implementing unit and functional tests to ensure the application is robust and bug-free before release."
      ]
    },
    {
      company: "TRANSDIGITAL, LDA",
      role: "Software Developer",
      period: "May 2023 - Feb 2024",
      location: "Maputo, Mozambique",
      description: [
        "Built production backend and web applications with Python, designing REST APIs, backend services, data-processing workflows, and third-party integrations for business and enterprise use cases.",
        "Owned features through development, testing, debugging, maintenance, and production delivery across the software lifecycle."
      ]
    },
    {
      company: "Upgrade Consultorias, Lda",
      role: "Frontend Developer",
      period: "Apr 2022 - Mar 2023",
      location: "Maputo, Mozambique",
      description: [
        "Developed, tested, and maintained production-quality web applications using modern software engineering practices.",
        "Built responsive frontend applications using JavaScript and React.",
        "Designed software components with a focus on scalability, maintainability, and performance.",
        "Integrated payment APIs and external services into web applications.",
        "Collaborated with designers and developers to deliver a new e-commerce platform, contributing to a 25% increase in online sales.",
        "Implemented responsive user interfaces that contributed to a 20% increase in user engagement and a 15% reduction in bounce rates.",
        "Used Git for source control and collaborative software development.",
        "Investigated and resolved application issues through debugging, testing, and continuous code improvement."
      ]
    }
  ];

  return (
    <section id="experience" className="py-24 relative z-10 bg-background border-t border-white/5">
      <div className="max-w-4xl mx-auto px-6">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8 }}
          className="mb-16 text-center"
        >
          <h2 className="text-3xl md:text-5xl font-bold mb-4 flex items-center justify-center gap-4">
            <Briefcase className="text-accent" size={36} /> Employment History
          </h2>
          <p className="text-white/60 text-lg">
            My professional journey building intelligent systems and robust applications.
          </p>
        </motion.div>

        <div className="space-y-12 relative before:absolute before:inset-0 before:ml-5 before:-translate-x-px md:before:mx-auto md:before:translate-x-0 before:h-full before:w-0.5 before:bg-gradient-to-b before:from-transparent before:via-white/10 before:to-transparent">
          {experiences.map((exp, idx) => (
            <motion.div 
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.8, delay: idx * 0.1 }}
              className={`relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group is-active`}
            >
              <div className="flex items-center justify-center w-10 h-10 rounded-full border border-white/10 bg-zinc-900 text-white shadow shrink-0 md:order-1 md:group-odd:-translate-x-1/2 md:group-even:translate-x-1/2">
                <div className="w-2 h-2 rounded-full bg-accent/80 group-hover:scale-150 transition-transform shadow-[0_0_10px_rgba(139,92,246,0.8)]" />
              </div>
              <div className="w-[calc(100%-4rem)] md:w-[calc(50%-2.5rem)] p-6 rounded-2xl bg-white/[0.02] border border-white/5 hover:border-white/10 transition-colors">
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-2 gap-2">
                  <h3 className="font-bold text-xl text-white">{exp.role}</h3>
                  <span className="text-xs font-mono text-primary bg-primary/10 px-2 py-1 rounded-full w-fit">{exp.period}</span>
                </div>
                <div className="text-sm text-white/50 mb-4 flex items-center gap-2">
                  <span className="font-medium text-white/80">{exp.company}</span> • <span>{exp.location}</span>
                </div>
                <ul className="list-disc list-outside ml-4 space-y-2 text-white/60 text-sm">
                  {exp.description.map((item, i) => (
                    <li key={i}>{item}</li>
                  ))}
                </ul>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
