import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { MapPin, TrendingUp, Users, ChefHat, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import Layout from "@/components/layout/Layout";
import heroImage from "@/assets/hero-momos.jpg";
import steamedImage from "@/assets/menu-steamed.jpg";
import friedImage from "@/assets/menu-fried.jpg";
import tandooriImage from "@/assets/menu-tandoori.jpg";

const stats = [
  { icon: MapPin, value: "5", label: "Stalls in Bangalore" },
  { icon: TrendingUp, value: "50+", label: "Target by 2026" },
  { icon: Users, value: "2.25 Lakh", label: "Franchise Investment" },
  { icon: ChefHat, value: "20+", label: "Menu Varieties" },
];

const menuHighlights = [
  { name: "Steamed Momos", image: steamedImage, description: "Classic soft and juicy dumplings" },
  { name: "Fried Momos", image: friedImage, description: "Crispy golden perfection" },
  { name: "Tandoori Momos", image: tandooriImage, description: "Spicy smoky delight" },
];

const Index = () => {
  return (
    <Layout>
      {/* Hero Section */}
      <section className="relative min-h-[90vh] flex items-center overflow-hidden">
        {/* Background */}
        <div className="absolute inset-0">
          <img
            src={heroImage}
            alt="Delicious Momos"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-secondary/95 via-secondary/80 to-transparent" />
        </div>

        <div className="container relative mx-auto px-4 py-20">
          <div className="max-w-2xl">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              <span className="inline-block px-4 py-2 rounded-full bg-accent/20 text-accent text-sm font-semibold mb-6">
                🥟 Bangalore's Fastest Growing Momo Chain
              </span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="font-display text-5xl md:text-7xl font-bold text-secondary-foreground leading-tight mb-6"
            >
              Steam. Fry.{" "}
              <span className="text-gradient-orange">Enjoy...</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-lg md:text-xl text-secondary-foreground/80 mb-8 leading-relaxed"
            >
              From one stall to five in just one month. The Momosa Hub brings you
              authentic, flavorful momos with a modern twist. Join our delicious
              journey across India!
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="flex flex-wrap gap-4"
            >
              <Link to="/menu">
                <Button variant="hero" size="lg">
                  Explore Menu
                  <ArrowRight className="h-5 w-5" />
                </Button>
              </Link>
              <Link to="/franchise">
                <Button variant="outline" size="lg" className="border-secondary-foreground text-secondary-foreground hover:bg-secondary-foreground hover:text-secondary">
                  Start a Franchise
                </Button>
              </Link>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 gradient-warm">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="text-center"
              >
                <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl gradient-hero mb-4">
                  <stat.icon className="h-8 w-8 text-primary-foreground" />
                </div>
                <h3 className="font-display text-3xl md:text-4xl font-bold text-foreground mb-2">
                  {stat.value}
                </h3>
                <p className="text-muted-foreground">{stat.label}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Menu Highlights */}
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
              Our <span className="text-gradient-orange">Signature</span> Momos
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Crafted with love, served with passion. Every momo tells a story of
              authentic flavors and culinary excellence.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8">
            {menuHighlights.map((item, index) => (
              <motion.div
                key={item.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="group relative overflow-hidden rounded-2xl bg-card card-hover"
              >
                <div className="aspect-square overflow-hidden">
                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                </div>
                <div className="absolute inset-0 bg-gradient-to-t from-secondary/90 via-transparent to-transparent flex flex-col justify-end p-6">
                  <h3 className="font-display text-2xl font-bold text-secondary-foreground mb-2">
                    {item.name}
                  </h3>
                  <p className="text-secondary-foreground/80">{item.description}</p>
                </div>
              </motion.div>
            ))}
          </div>

          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            viewport={{ once: true }}
            className="text-center mt-12"
          >
            <Link to="/menu">
              <Button variant="default" size="lg">
                View Full Menu
                <ArrowRight className="h-5 w-5" />
              </Button>
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Hub & Spoke Section */}
      <section className="py-20 gradient-maroon">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
            >
              <h2 className="font-display text-4xl md:text-5xl font-bold text-secondary-foreground mb-6">
                Our Hub & Spoke Model
              </h2>
              <p className="text-lg text-secondary-foreground/80 mb-6 leading-relaxed">
                The Momosa Hub operates on an innovative hub and spoke business model.
                Our central kitchen (hub) prepares fresh ingredients and supplies them
                to multiple stalls (spokes) across the city.
              </p>
              <ul className="space-y-4 text-secondary-foreground/80">
                <li className="flex items-start gap-3">
                  <span className="w-6 h-6 rounded-full bg-accent flex items-center justify-center text-accent-foreground text-sm font-bold shrink-0">✓</span>
                  <span>Consistent quality across all outlets</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="w-6 h-6 rounded-full bg-accent flex items-center justify-center text-accent-foreground text-sm font-bold shrink-0">✓</span>
                  <span>Lower investment for franchise partners</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="w-6 h-6 rounded-full bg-accent flex items-center justify-center text-accent-foreground text-sm font-bold shrink-0">✓</span>
                  <span>Rapid expansion capability</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="w-6 h-6 rounded-full bg-accent flex items-center justify-center text-accent-foreground text-sm font-bold shrink-0">✓</span>
                  <span>Complete training and support</span>
                </li>
              </ul>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
              className="relative"
            >
              <div className="bg-secondary-foreground/10 rounded-3xl p-8 backdrop-blur">
                <div className="text-center mb-8">
                  <span className="text-6xl">🏭</span>
                  <h4 className="font-display text-xl font-semibold text-secondary-foreground mt-4">
                    Central Hub Kitchen
                  </h4>
                </div>
                <div className="flex justify-center gap-4 flex-wrap">
                  {[1, 2, 3, 4, 5].map((i) => (
                    <div
                      key={i}
                      className="w-16 h-16 rounded-xl bg-accent/20 flex items-center justify-center text-2xl"
                    >
                      🥟
                    </div>
                  ))}
                </div>
                <p className="text-center text-secondary-foreground/60 mt-6 text-sm">
                  5 Stalls and Growing...
                </p>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Franchise CTA */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
            className="gradient-hero rounded-3xl p-12 md:p-16 text-center glow-orange"
          >
            <h2 className="font-display text-4xl md:text-5xl font-bold text-primary-foreground mb-6">
              Start Your Business in Just ₹2.25 Lakh
            </h2>
            <p className="text-lg text-primary-foreground/90 max-w-2xl mx-auto mb-8">
              Join The Momosa Hub family and start your entrepreneurial journey.
              Complete support, training, and supplies provided. Be part of
              Bangalore's fastest-growing momo revolution!
            </p>
            <Link to="/franchise">
              <Button variant="maroon" size="lg">
                Become a Franchise Partner
                <ArrowRight className="h-5 w-5" />
              </Button>
            </Link>
          </motion.div>
        </div>
      </section>
    </Layout>
  );
};

export default Index;