import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Check, Phone, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import Layout from "@/components/layout/Layout";
import franchiseImage from "@/assets/franchise-stall.jpg";

const benefits = [
  "Complete stall setup and branding",
  "Training on operations and recipes",
  "Daily supply of fresh ingredients from central hub",
  "Marketing and promotional support",
  "Ongoing business guidance",
  "Access to proven systems and processes",
  "Low operational complexity",
  "Quick ROI potential",
];

const steps = [
  {
    number: "01",
    title: "Apply Online",
    description: "Fill out our franchise inquiry form with your details and location preference.",
  },
  {
    number: "02",
    title: "Discussion",
    description: "Our team will contact you to discuss the opportunity and answer your questions.",
  },
  {
    number: "03",
    title: "Site Selection",
    description: "We help you identify the perfect location for your momo stall.",
  },
  {
    number: "04",
    title: "Training",
    description: "Complete comprehensive training on operations, quality, and customer service.",
  },
  {
    number: "05",
    title: "Launch",
    description: "Grand opening with our support and start your entrepreneurial journey!",
  },
];

const faqs = [
  {
    question: "What is the total investment required?",
    answer: "The total investment starts at just ₹2.25 Lakh, which includes stall setup, initial inventory, training, and branding materials.",
  },
  {
    question: "Do I need prior food business experience?",
    answer: "No prior experience is required. We provide comprehensive training on all aspects of running a Momosa Hub outlet.",
  },
  {
    question: "How does the hub and spoke model work?",
    answer: "Our central kitchen (hub) prepares fresh ingredients, momos and samosas, which is then supplied to your stall (spoke). This ensures consistent quality while reducing your operational complexity.",
  },
  {
    question: "What is the expected ROI timeline?",
    answer: "Most franchise partners start seeing positive returns within 3-6 months, depending on location and footfall.",
  },
  {
    question: "What ongoing support do you provide?",
    answer: "We provide continuous supply chain support, marketing materials, operational guidance, and regular quality checks to ensure your success.",
  },
];

const Franchise = () => {
  return (
    <Layout>
      {/* Hero Section */}
      <section className="relative py-20 overflow-hidden">
        <div className="absolute inset-0">
          <img
            src={franchiseImage}
            alt="Franchise Stall"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-secondary/95 via-secondary/85 to-secondary/70" />
        </div>

        <div className="container relative mx-auto px-4 py-12">
          <div className="max-w-2xl">
            <motion.span
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="inline-block px-4 py-2 rounded-full bg-accent/20 text-accent text-sm font-semibold mb-6"
            >
              🚀 Limited Franchise Opportunities
            </motion.span>

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="font-display text-5xl md:text-6xl font-bold text-secondary-foreground mb-6"
            >
              Start Your Business in Just{" "}
              <span className="text-gradient-orange">₹2.25 Lakh</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="text-lg text-secondary-foreground/80 mb-8"
            >
              Join Bangalore's fastest-growing momo chain. With complete support
              from The Momosa Hub, you can become a successful entrepreneur with
              minimal investment and maximum potential.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.3 }}
            >
              <Link to="/contact">
                <Button variant="hero" size="lg">
                  Apply for Franchise
                  <ArrowRight className="h-5 w-5" />
                </Button>
              </Link>
            </motion.div>
          </div>
        </div>
      </section>

      {/* What You Get */}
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
                What You Get with{" "}
                <span className="text-gradient-orange">₹2.25 Lakh</span>
              </h2>
              <p className="text-muted-foreground mb-8">
                We've designed our franchise model to minimize your risk and
                maximize your success. Here's everything included in your
                investment:
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {benefits.map((benefit, index) => (
                  <motion.div
                    key={benefit}
                    initial={{ opacity: 0, y: 10 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.3, delay: index * 0.05 }}
                    viewport={{ once: true }}
                    className="flex items-start gap-3"
                  >
                    <span className="w-6 h-6 rounded-full gradient-hero flex items-center justify-center shrink-0 mt-0.5">
                      <Check className="h-4 w-4 text-primary-foreground" />
                    </span>
                    <span className="text-foreground">{benefit}</span>
                  </motion.div>
                ))}
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
              className="gradient-hero rounded-3xl p-8 md:p-12 text-center glow-orange"
            >
              <span className="text-6xl mb-4 block">💰</span>
              <h3 className="font-display text-5xl md:text-6xl font-bold text-primary-foreground mb-4">
                ₹2.25 Lakh
              </h3>
              <p className="text-primary-foreground/90 text-lg mb-6">
                All-inclusive franchise investment
              </p>
              <div className="border-t border-primary-foreground/20 pt-6">
                <p className="text-primary-foreground/80 text-sm">
                  Expected ROI: 3-6 months<br />
                  Monthly earnings potential: ₹30,000 - ₹50,000+
                </p>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Process */}
      <section className="py-20 gradient-warm">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="font-display text-4xl md:text-5xl font-bold text-foreground mb-4">
              How to Get Started
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              From application to launch, we guide you every step of the way.
            </p>
          </motion.div>

          <div className="max-w-4xl mx-auto">
            <div className="space-y-6">
              {steps.map((step, index) => (
                <motion.div
                  key={step.number}
                  initial={{ opacity: 0, x: index % 2 === 0 ? -30 : 30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  viewport={{ once: true }}
                  className="flex gap-6 items-start"
                >
                  <div className="w-16 h-16 rounded-2xl gradient-maroon flex items-center justify-center shrink-0">
                    <span className="font-display text-2xl font-bold text-secondary-foreground">
                      {step.number}
                    </span>
                  </div>
                  <div className="bg-card rounded-xl p-6 flex-1 border border-border">
                    <h3 className="font-display text-xl font-semibold text-foreground mb-2">
                      {step.title}
                    </h3>
                    <p className="text-muted-foreground">{step.description}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="font-display text-4xl md:text-5xl font-bold text-foreground mb-4">
              Frequently Asked Questions
            </h2>
          </motion.div>

          <div className="max-w-3xl mx-auto space-y-6">
            {faqs.map((faq, index) => (
              <motion.div
                key={faq.question}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="bg-card rounded-xl p-6 border border-border"
              >
                <h3 className="font-semibold text-foreground mb-3">
                  {faq.question}
                </h3>
                <p className="text-muted-foreground">{faq.answer}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 gradient-maroon">
        <div className="container mx-auto px-4 text-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
          >
            <h2 className="font-display text-4xl md:text-5xl font-bold text-secondary-foreground mb-6">
              Ready to Start Your Journey?
            </h2>
            <p className="text-secondary-foreground/80 max-w-2xl mx-auto mb-8">
              Join The Momosa Hub family today. Limited franchise opportunities
              available. Don't miss your chance to be part of Bangalore's momo revolution!
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <Link to="/contact">
                <Button variant="hero" size="lg">
                  Apply Now
                  <ArrowRight className="h-5 w-5" />
                </Button>
              </Link>
              <a href="tel:+919876543210">
                <Button variant="outline" size="lg" className="border-secondary-foreground text-secondary-foreground hover:bg-secondary-foreground hover:text-secondary">
                  <Phone className="h-5 w-5" />
                  Call Us
                </Button>
              </a>
            </div>
          </motion.div>
        </div>
      </section>
    </Layout>
  );
};

export default Franchise;