"use client"

import { motion } from "framer-motion"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Lightbulb, Code, Rocket, Users, Award, Globe } from "lucide-react"

const features = [
  {
    title: "💡 Dream Track",
    description: "Got a wild idea? Let's turn your crazy dreams into awesome plans! We'll help you brainstorm and make friends with other creative kids.",
    icon: Lightbulb,
    color: "from-yellow-400 to-orange-500",
    benefits: ["🎨 Fun workshops", "✅ Test your ideas", "👫 Make new friends"],
    emoji: "💭"
  },
  {
    title: "🔧 Build Track",
    description: "Time to get your hands dirty! Create cool prototypes with amazing tools and get help from super smart mentors.",
    icon: Code,
    color: "from-blue-400 to-cyan-500",
    benefits: ["👨‍💻 Cool mentors", "🛠️ Awesome tools", "🎯 Build your project"],
    emoji: "🚧"
  },
  {
    title: "🚀 Launch Track",
    description: "Ready to show the world? Let's make your project shine and maybe even start your own company!",
    icon: Rocket,
    color: "from-green-400 to-emerald-500",
    benefits: ["💼 Business tips", "💰 Meet investors", "🌍 Share with everyone"],
    emoji: "🌟"
  }
]

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.2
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

export function FeaturesSection() {
  return (
    <section className="py-20 lg:py-32 bg-gradient-to-br from-purple-50 via-pink-50 to-yellow-50 dark:bg-gradient-to-br dark:from-purple-900 dark:via-pink-900 dark:to-yellow-900">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <motion.div
            animate={{ rotate: [0, 10, -10, 0] }}
            transition={{ duration: 2, repeat: Infinity }}
            className="text-6xl mb-4"
          >
            🎪
          </motion.div>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 dark:text-white mb-4">
            🌈 Pick Your Adventure! 🎯
          </h2>
          <p className="text-xl text-gray-700 dark:text-gray-200 max-w-3xl mx-auto font-medium">
            Choose your own path to awesomeness! Each track is super fun and designed just for young innovators like you! 🚀✨
          </p>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          {features.map((feature, index) => {
            const Icon = feature.icon
            return (
              <motion.div 
                key={index} 
                variants={cardVariants}
                whileHover={{ 
                  scale: 1.05, 
                  rotate: index % 2 === 0 ? 2 : -2,
                  transition: { duration: 0.3 }
                }}
              >
                <Card className="h-full border-4 border-dashed border-purple-300 shadow-2xl hover:shadow-purple-200 transition-all duration-300 bg-gradient-to-br from-white via-pink-50 to-purple-50 dark:from-gray-800 dark:via-purple-900 dark:to-pink-900 rounded-3xl overflow-hidden">
                  <CardHeader className="text-center pb-4 relative">
                    <motion.div 
                      className="absolute -top-2 -right-2 text-3xl"
                      animate={{ rotate: [0, 10, -10, 0] }}
                      transition={{ duration: 2, repeat: Infinity, delay: index * 0.5 }}
                    >
                      {feature.emoji}
                    </motion.div>
                    <motion.div 
                      className={`w-20 h-20 mx-auto mb-4 rounded-full bg-gradient-to-r ${feature.color} flex items-center justify-center shadow-lg border-4 border-white`}
                      whileHover={{ scale: 1.1, rotate: 360 }}
                      transition={{ duration: 0.5 }}
                    >
                      <Icon className="w-10 h-10 text-white" />
                    </motion.div>
                    <CardTitle className="text-2xl font-bold text-gray-900 dark:text-white mb-3">
                      {feature.title}
                    </CardTitle>
                    <CardDescription className="text-base text-gray-700 dark:text-gray-200 font-medium leading-relaxed">
                      {feature.description}
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <ul className="space-y-3">
                      {feature.benefits.map((benefit, benefitIndex) => (
                        <motion.li 
                          key={benefitIndex} 
                          className="flex items-center text-sm text-gray-700 dark:text-gray-200 font-medium"
                          initial={{ opacity: 0, x: -10 }}
                          whileInView={{ opacity: 1, x: 0 }}
                          transition={{ delay: benefitIndex * 0.1 }}
                        >
                          <motion.div 
                            className={`w-3 h-3 rounded-full bg-gradient-to-r ${feature.color} mr-3 flex-shrink-0`}
                            animate={{ scale: [1, 1.2, 1] }}
                            transition={{ duration: 2, repeat: Infinity, delay: benefitIndex * 0.3 }}
                          ></motion.div>
                          {benefit}
                        </motion.li>
                      ))}
                    </ul>
                  </CardContent>
                </Card>
              </motion.div>
            )
          })}
        </motion.div>

        {/* Additional fun features */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          viewport={{ once: true }}
          className="mt-16 grid md:grid-cols-3 gap-8"
        >
          <motion.div 
            className="text-center"
            whileHover={{ scale: 1.05, rotate: 2 }}
          >
            <motion.div 
              className="w-16 h-16 mx-auto mb-4 rounded-full bg-gradient-to-r from-purple-400 to-pink-500 flex items-center justify-center shadow-lg border-4 border-white"
              animate={{ bounce: [0, -10, 0] }}
              transition={{ duration: 2, repeat: Infinity }}
            >
              <Users className="w-8 h-8 text-white" />
            </motion.div>
            <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2">🌍 Make Friends Worldwide</h3>
            <p className="text-gray-700 dark:text-gray-200 font-medium">Connect with amazing kids from all over Africa and make lifelong friendships!</p>
          </motion.div>
          <motion.div 
            className="text-center"
            whileHover={{ scale: 1.05, rotate: -2 }}
          >
            <motion.div 
              className="w-16 h-16 mx-auto mb-4 rounded-full bg-gradient-to-r from-yellow-400 to-orange-500 flex items-center justify-center shadow-lg border-4 border-white"
              animate={{ bounce: [0, -10, 0] }}
              transition={{ duration: 2, repeat: Infinity, delay: 0.5 }}
            >
              <Award className="w-8 h-8 text-white" />
            </motion.div>
            <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2">🏆 Win Amazing Prizes</h3>
            <p className="text-gray-700 dark:text-gray-200 font-medium">Get cool prizes, certificates, and maybe even start your own business!</p>
          </motion.div>
          <motion.div 
            className="text-center"
            whileHover={{ scale: 1.05, rotate: 2 }}
          >
            <motion.div 
              className="w-16 h-16 mx-auto mb-4 rounded-full bg-gradient-to-r from-green-400 to-blue-500 flex items-center justify-center shadow-lg border-4 border-white"
              animate={{ bounce: [0, -10, 0] }}
              transition={{ duration: 2, repeat: Infinity, delay: 1 }}
            >
              <Globe className="w-8 h-8 text-white" />
            </motion.div>
            <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2">🚀 Share Your Creations</h3>
            <p className="text-gray-700 dark:text-gray-200 font-medium">Show your awesome projects to the world and inspire other young creators!</p>
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}
