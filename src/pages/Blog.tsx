import { motion } from "framer-motion";
import { Calendar, User, ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import Layout from "@/components/layout/Layout";

// Static blog posts for now - will need backend for admin functionality
const blogPosts = [
  {
    id: 1,
    title: "The Journey Begins: How The Momosa Hub Started",
    excerpt:
      "From a dream to reality, discover how The Momosa Hub began its journey in Bangalore and quickly expanded to 5 stalls in just one month.",
    author: "The Momosa Hub Team",
    date: "January 15, 2025",
    category: "Our Story",
    image: "🥟",
  },
  {
    id: 2,
    title: "Why Momos Are India's Favorite Street Food",
    excerpt:
      "Explore the history of momos in India and why these delicious dumplings have captured the hearts of millions across the country.",
    author: "Chef Rahul",
    date: "January 10, 2025",
    category: "Food Culture",
    image: "🍜",
  },
  {
    id: 3,
    title: "Franchise Success: Meet Our First Partners",
    excerpt:
      "Read inspiring stories from our franchise partners who started their entrepreneurial journey with just ₹2.25 Lakh investment.",
    author: "Business Team",
    date: "January 5, 2025",
    category: "Franchise",
    image: "🚀",
  },
  {
    id: 4,
    title: "The Secret Behind Our Signature Sauces",
    excerpt:
      "What makes The Momosa Hub sauces so special? A sneak peek into our kitchen and the love that goes into every dip.",
    author: "Chef Priya",
    date: "December 28, 2024",
    category: "Behind the Scenes",
    image: "🌶️",
  },
  {
    id: 5,
    title: "Hub & Spoke: Our Innovative Business Model",
    excerpt:
      "Learn how our hub and spoke model ensures quality while keeping franchise costs low and operations simple.",
    author: "Operations Team",
    date: "December 20, 2024",
    category: "Business",
    image: "🏭",
  },
  {
    id: 6,
    title: "Upcoming: New Menu Items for 2025",
    excerpt:
      "Exciting new additions coming to The Momosa Hub menu! Get a preview of what's cooking in our kitchen.",
    author: "The Momosa Hub Team",
    date: "December 15, 2024",
    category: "Menu Updates",
    image: "✨",
  },
];

const Blog = () => {
  return (
    <Layout>
      {/* Hero Section */}
      <section className="py-20 gradient-maroon">
        <div className="container mx-auto px-4 text-center">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="font-display text-5xl md:text-6xl font-bold text-secondary-foreground mb-4"
          >
            Our Blog
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-lg text-secondary-foreground/80 max-w-2xl mx-auto"
          >
            Stories, updates, and insights from The Momosa Hub kitchen. Stay
            connected with our journey and learn more about the world of momos!
          </motion.p>
        </div>
      </section>

      {/* Blog Grid */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {blogPosts.map((post, index) => (
              <motion.article
                key={post.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="bg-card rounded-2xl overflow-hidden border border-border card-hover group"
              >
                <div className="aspect-video bg-muted flex items-center justify-center text-6xl">
                  {post.image}
                </div>
                <div className="p-6">
                  <div className="flex items-center gap-4 text-sm text-muted-foreground mb-3">
                    <span className="px-3 py-1 rounded-full bg-primary/10 text-primary font-medium">
                      {post.category}
                    </span>
                  </div>
                  <h2 className="font-display text-xl font-semibold text-foreground mb-3 group-hover:text-primary transition-colors">
                    {post.title}
                  </h2>
                  <p className="text-muted-foreground text-sm mb-4 line-clamp-2">
                    {post.excerpt}
                  </p>
                  <div className="flex items-center justify-between text-sm text-muted-foreground">
                    <div className="flex items-center gap-2">
                      <User className="h-4 w-4" />
                      <span>{post.author}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Calendar className="h-4 w-4" />
                      <span>{post.date}</span>
                    </div>
                  </div>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      {/* Admin Note */}
      <section className="py-12 gradient-warm">
        <div className="container mx-auto px-4 text-center">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
            className="bg-card rounded-2xl p-8 border border-border max-w-2xl mx-auto"
          >
            <span className="text-4xl mb-4 block">🔐</span>
            <h3 className="font-display text-2xl font-bold text-foreground mb-3">
              Blog Admin Access
            </h3>
            <p className="text-muted-foreground mb-6">
              This blog can be managed by administrators. To add, edit, or
              remove blog posts, please contact the admin team or access the
              admin panel.
            </p>
            <Link to="/contact">
              <Button variant="default">
                Contact Admin
                <ArrowRight className="h-4 w-4" />
              </Button>
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Subscribe CTA */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
            className="gradient-hero rounded-3xl p-12 text-center glow-orange"
          >
            <h2 className="font-display text-3xl md:text-4xl font-bold text-primary-foreground mb-4">
              Stay Updated
            </h2>
            <p className="text-primary-foreground/90 max-w-xl mx-auto mb-8">
              Follow us on social media to get the latest updates, offers, and
              behind-the-scenes content from The Momosa Hub!
            </p>
            
            <div className="flex justify-center gap-4 flex-wrap">
              <Button variant="maroon">
                Follow on Instagram
              </Button>
              <Button variant="outline" className="border-primary-foreground text-primary-foreground hover:bg-primary-foreground hover:text-primary">
                Join WhatsApp
              </Button>
            </div>
          </motion.div>
        </div>
      </section>
    </Layout>
  );
};

export default Blog;