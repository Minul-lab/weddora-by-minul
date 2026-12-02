"use client"

import { motion } from "motion/react"

const steps = [
  {
    number: "01",
    title: "Find your people",
    description: "Explore wedding services and discover vendors who fit your plans.",
  },
  {
    number: "02",
    title: "Share your plans",
    description: "Choose a service and send the vendor your event details.",
  },
  {
    number: "03",
    title: "Make it yours",
    description: "Keep your bookings together as your celebration comes to life.",
  },
]

export default function HowItWorks() {
  return (
    <motion.section
      aria-labelledby="how-it-works-heading"
      className="bg-[#F1EBDD] px-5 py-20 sm:px-8 sm:py-24"
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
    >
      <div className="mx-auto max-w-7xl">
        <p className="text-xs font-bold tracking-[0.2em] text-[#A98542] uppercase">
          A few simple steps
        </p>
        <h2
          id="how-it-works-heading"
          className="mt-3 max-w-2xl font-serif text-3xl font-medium text-[#123D30] sm:text-4xl"
        >
          From first idea to a day that feels like you.
        </h2>

        <div className="mt-9 grid gap-4 md:grid-cols-3">
          {steps.map((step, index) => (
            <motion.article
              key={step.number}
              className="rounded-2xl border border-[#E5DED2] bg-white p-6 sm:p-8"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.45, delay: index * 0.12, ease: "easeOut" }}
            >
              <span className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-[#123D30] font-serif text-lg text-[#D6B771]">
                {step.number}
              </span>
              <h3 className="mt-5 font-serif text-xl font-medium text-[#123D30]">
                {step.title}
              </h3>
              <p className="mt-2 text-sm leading-6 text-[#6F8778]">
                {step.description}
              </p>
            </motion.article>
          ))}
        </div>
      </div>
    </motion.section>
  )
}
