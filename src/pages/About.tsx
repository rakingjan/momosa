import { motion } from "framer-motion";
import { Target, Heart, Lightbulb, Users } from "lucide-react";
import Layout from "@/components/layout/Layout";
import logo from "@/assets/logo.png";

const values = [
  {
    icon: Heart,
    title: "Passion for Food",
    description: "Every momo is crafted with love and dedication to authentic flavors.",
  },
  {
    icon: Lightbulb,
    title: "Innovation",
    description: "We constantly innovate our menu while respecting traditional recipes.",
  },
  {
    icon: Users,
    title: "Community",
    description: "Building a network of entrepreneurs and food lovers across India.",
  },
  {
    icon: Target,
    title: "Growth",
    description: "Committed to expanding our reach while maintaining quality.",
  },
];

const milestones = [
  { year: "Nov'25", title: "The Beginning", description: "Launched our first stall in Bangalore" },
  { year: "1 Month", title: "Rapid Expansion", description: "Grew to 5 stalls across the city" },
  { year: "Dec'25", title: "Franchise Launch", description: "Opening franchise opportunities at ₹2.25 Lakh" },
  { year: "2026", title: "Vision 50", description: "Target of 50+ stalls across India" },
];

const About = () => {
  return (
    <Layout>
      {/* Hero Section */}
      <section className="py-20 gradient-warm">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="mb-8"
            >
              <img src={logo} alt="The Momosa Hub" className="h-32 w-32 mx-auto mb-6" />
            </motion.div>
            
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="font-display text-5xl md:text-6xl font-bold text-foreground mb-6"
            >
              Our <span className="text-gradient-orange">Story</span>
            </motion.h1>
            
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="text-lg md:text-xl text-muted-foreground leading-relaxed"
            >
              From a single dream to Bangalore's fastest-growing momo chain.
              The Momosa Hub is more than just food – it's a revolution in
              street food entrepreneurship.
            </motion.p>
          </div>
        </div>
      </section>

      {/* Our Journey */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
            >
              <h2 className="font-display text-4xl font-bold text-foreground mb-6">
                The Journey That Started It All
              </h2>
              <div className="space-y-4 text-muted-foreground leading-relaxed">
                <p>
                  The Momosa Hub began its journey in Bangalore with a simple vision:
                  to bring authentic, delicious momos to every corner of the city while
                  creating opportunities for aspiring entrepreneurs.
                </p>
                <p>
                  In just <strong className="text-foreground">one month</strong>, we expanded from our first stall to
                  <strong className="text-foreground"> five thriving locations</strong>, proving that when passion meets
                  the right business model, growth knows no bounds.
                </p>
                <p>
                  Our innovative <strong className="text-foreground">hub and spoke model</strong> allows us to maintain
                  consistent quality across all outlets while keeping investment costs
                  low for our franchise partners. The central hub kitchen prepares
                  fresh ingredients daily, which are then distributed to our spoke
                  outlets across the city.
                </p>
                <p>
                  By 2026 end, we aim to have <strong className="text-foreground">50+ stalls</strong> across India, with each
                  one representing a success story of an entrepreneur who believed
                  in our vision.
                </p>  
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
              className="relative"
            >
              <div className="space-y-6">
                {milestones.map((milestone, index) => (
                  <motion.div
                    key={milestone.year}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: index * 0.1 }}
                    viewport={{ once: true }}
                    className="flex gap-4"
                  >
                    <div className="w-20 shrink-0">
                      <div className="gradient-hero rounded-lg px-3 py-2 text-center">
                        <span className="text-sm font-bold text-primary-foreground">
                          {milestone.year}
                        </span>
                      </div>
                    </div>
                    <div className="bg-card rounded-xl p-4 flex-1 border border-border">
                      <h4 className="font-semibold text-foreground mb-1">
                        {milestone.title}
                      </h4>
                      <p className="text-sm text-muted-foreground">
                        {milestone.description}
                      </p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-20 gradient-maroon">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="font-display text-4xl md:text-5xl font-bold text-secondary-foreground mb-4">
              Our Core Values
            </h2>
            <p className="text-lg text-secondary-foreground/80 max-w-2xl mx-auto">
              The principles that guide everything we do at The Momosa Hub.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, index) => (
              <motion.div
                key={value.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="bg-secondary-foreground/10 backdrop-blur rounded-2xl p-6 text-center"
              >
                <div className="inline-flex items-center justify-center w-14 h-14 rounded-xl bg-accent mb-4">
                  <value.icon className="h-7 w-7 text-accent-foreground" />
                </div>
                <h3 className="font-display text-xl font-semibold text-secondary-foreground mb-3">
                  {value.title}
                </h3>
                <p className="text-secondary-foreground/70 text-sm">
                  {value.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Vision */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5 }}
              viewport={{ once: true }}
            >
              <span className="text-6xl mb-6 block">🎯</span>
              <h2 className="font-display text-4xl md:text-5xl font-bold text-foreground mb-6">
                Our Vision for <span className="text-gradient-orange">2026</span>
              </h2>
              <p className="text-lg text-muted-foreground leading-relaxed mb-8">
                We're not just building a food chain – we're creating a movement.
                By 2026, The Momosa Hub will have 50+ stalls across India, each one
                owned by an entrepreneur who started their journey with just ₹2.25 Lakh.
                Our mission is to make momo love accessible to everyone while
                empowering individuals to become successful business owners.
              </p>
              <div className="flex justify-center gap-8 flex-wrap">
                <div className="text-center">
                  <span className="font-display text-5xl font-bold text-primary">50+</span>
                  <p className="text-muted-foreground">Stalls Planned</p>
                </div>
                <div className="text-center">
                  <span className="font-display text-5xl font-bold text-primary">10+</span>
                  <p className="text-muted-foreground">Cities Targeted</p>
                </div>
                <div className="text-center">
                  <span className="font-display text-5xl font-bold text-primary">500+</span>
                  <p className="text-muted-foreground">Jobs Created</p>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default About;