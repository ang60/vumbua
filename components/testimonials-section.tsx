"use client"

import { motion } from "framer-motion"
import { Card, CardContent } from "@/components/ui/card"
import { Quote, Star } from "lucide-react"

const testimonials = [
  {
    name: "Sarah Mwangi",
    role: "Software Engineer",
    company: "TechStart Kenya",
    content: "Vumbua transformed my idea into a market-ready product. The mentorship and network I gained here were invaluable. I'm now running my own startup!",
    rating: 5,
    track: "Market-Ready Track"
  },
  {
    name: "David Osei",
    role: "Product Designer",
    company: "Innovate Ghana",
    content: "The ideation track helped me refine my concept and build a strong team. The collaborative environment and expert guidance made all the difference.",
    rating: 5,
    track: "Ideation Track"
  },
  {
    name: "Amina Hassan",
    role: "Full-Stack Developer",
    company: "Digital Solutions Nigeria",
    content: "Building my prototype at Vumbua was an incredible experience. The technical mentorship and access to cutting-edge tools accelerated my development process.",
    rating: 5,
    track: "Prototype Track"
  },
  {
    name: "Kwame Asante",
    role: "Entrepreneur",
    company: "Startup Africa",
    content: "Vumbua connected me with investors and mentors who believed in my vision. The platform's focus on African innovation is truly inspiring.",
    rating: 5,
    track: "Market-Ready Track"
  },
  {
    name: "Fatima Zahra",
    role: "UX Researcher",
    company: "Design Lab Morocco",
    content: "The collaborative environment at Vumbua helped me understand user needs better. I learned to build solutions that truly solve real problems.",
    rating: 5,
    track: "Ideation Track"
  },
  {
    name: "John Kamau",
    role: "Mobile Developer",
    company: "AppWorks Kenya",
    content: "The prototype track gave me the skills and confidence to build scalable applications. The mentorship was world-class and the community is amazing.",
    rating: 5,
    track: "Prototype Track"
  }
]

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1
    }
  }
}

const cardVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.6
    }
  }
}

export function TestimonialsSection() {
  return (
    <section className="py-20 lg:py-32 bg-gradient-to-br from-gray-50 to-blue-50 dark:from-gray-800 dark:to-gray-900">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 dark:text-white mb-4">
            What Our Participants Say
          </h2>
          <p className="text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
            Hear from innovators who have transformed their ideas into reality through Vumbua's platform.
          </p>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          {testimonials.map((testimonial, index) => (
            <motion.div key={index} variants={cardVariants}>
              <Card className="h-full border-0 shadow-lg hover:shadow-xl transition-all duration-300 bg-white dark:bg-gray-800">
                <CardContent className="p-6">
                  <div className="flex items-start space-x-2 mb-4">
                    <Quote className="w-6 h-6 text-blue-500 flex-shrink-0 mt-1" />
                    <div className="flex-1">
                      <p className="text-gray-700 dark:text-gray-300 text-sm leading-relaxed">
                        "{testimonial.content}"
                      </p>
                    </div>
                  </div>
                  
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center space-x-1">
                      {[...Array(testimonial.rating)].map((_, i) => (
                        <Star key={i} className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                      ))}
                    </div>
                    <span className="text-xs font-medium text-blue-600 dark:text-blue-400 bg-blue-50 dark:bg-blue-900/20 px-2 py-1 rounded-full">
                      {testimonial.track}
                    </span>
                  </div>
                  
                  <div className="border-t pt-4">
                    <div className="flex items-center space-x-3">
                      <div className="w-10 h-10 bg-gradient-to-r from-blue-500 to-purple-600 rounded-full flex items-center justify-center">
                        <span className="text-white font-semibold text-sm">
                          {testimonial.name.split(' ').map(n => n[0]).join('')}
                        </span>
                      </div>
                      <div>
                        <h4 className="font-semibold text-gray-900 dark:text-white text-sm">
                          {testimonial.name}
                        </h4>
                        <p className="text-gray-600 dark:text-gray-400 text-xs">
                          {testimonial.role} at {testimonial.company}
                        </p>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          viewport={{ once: true }}
          className="text-center mt-16"
        >
          <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-lg p-8 max-w-4xl mx-auto">
            <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">
              Join Thousands of Successful Innovators
            </h3>
            <p className="text-gray-600 dark:text-gray-300 mb-6">
              Be part of Africa's most innovative community. Transform your ideas into reality with expert guidance, 
              cutting-edge resources, and a network of like-minded innovators.
            </p>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
              <div>
                <div className="text-3xl font-bold text-blue-600 dark:text-blue-400">500+</div>
                <div className="text-sm text-gray-600 dark:text-gray-400">Projects Launched</div>
              </div>
              <div>
                <div className="text-3xl font-bold text-purple-600 dark:text-purple-400">2000+</div>
                <div className="text-sm text-gray-600 dark:text-gray-400">Participants</div>
              </div>
              <div>
                <div className="text-3xl font-bold text-green-600 dark:text-green-400">50+</div>
                <div className="text-sm text-gray-600 dark:text-gray-400">Countries</div>
              </div>
              <div>
                <div className="text-3xl font-bold text-orange-600 dark:text-orange-400">$2M+</div>
                <div className="text-sm text-gray-600 dark:text-gray-400">Funding Raised</div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
