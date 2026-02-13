import { motion } from "framer-motion";
import { Leaf, Flame } from "lucide-react";
import Layout from "@/components/layout/Layout";
import steamedImage from "@/assets/menu-steamed.jpg";
import friedImage from "@/assets/menu-fried.jpg";
import tandooriImage from "@/assets/menu-tandoori.jpg";

const menuCategories = [
  {
    name: "Steamed Momos",
    description: "Classic soft and juicy dumplings, steamed to perfection",
    image: steamedImage,
    items: [
      { name: "Veg Steamed Momos", price: "₹60", isVeg: true },
      { name: "Paneer Steamed Momos", price: "₹70", isVeg: true },
      { name: "Mushroom Steamed Momos", price: "₹80", isVeg: true },
      { name: "Mixed Veg Steamed Momos", price: "₹85", isVeg: true },
      { name: "Chicken Steamed Momos", price: "₹90", isVeg: false },
    ],
  },
  {
    name: "Fried Momos",
    description: "Crispy golden parcels of deliciousness",
    image: friedImage,
    items: [
      { name: "Veg Fried Momos", price: "₹70", isVeg: true },
      { name: "Paneer Fried Momos", price: "₹80", isVeg: true },
      { name: "Cheese Corn Fried Momos", price: "₹100", isVeg: true },
      { name: "Spicy Chicken Fried Momos", price: "₹100", isVeg: false },
    ],
  },
  {
    name: "Samosa",
    description: "Crispy, crunchy, and irresistibly flavorful",
    image: tandooriImage,
    items: [
      { name: "Aloo Samosa - 2 Pcs", price: "₹40", isVeg: true },
      { name: "Mini Aloo Samosa - 5 Pcs", price: "₹50", isVeg: true },
      { name: "Peri Peri Mini Aloo Samosa", price: "₹70", isVeg: true },
      { name: "Mini Onion Samosa - 5 pcs", price: "₹50", isVeg: true },
    ],
  },
];

const specialItems = [
  { name: "Momo Platter (20 pcs)", price: "₹299", isVeg: true, description: "Assorted steamed & fried" },
  { name: "Kurkure Momos", price: "₹120", isVeg: true, description: "Extra crispy coating" },
  { name: "Butter Garlic Momos", price: "₹130", isVeg: false, description: "Tossed in butter garlic sauce" },
  { name: "Schezwan Momos", price: "₹110", isVeg: true, description: "With spicy Schezwan sauce" },
];

const Menu = () => {
  return (
    <Layout>
      {/* Hero Section */}
      <section className="py-20 gradient-hero">
        <div className="container mx-auto px-4 text-center">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="font-display text-5xl md:text-6xl font-bold text-primary-foreground mb-4"
          >
            Our Menu
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-lg text-primary-foreground/90 max-w-2xl mx-auto"
          >
            Fresh, flavorful, and made with love. Explore our wide variety of
            authentic momos and find your new favorite!
          </motion.p>
        </div>
      </section>

      {/* Menu Categories */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <div className="space-y-20">
            {menuCategories.map((category, categoryIndex) => (
              <motion.div
                key={category.name}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
                viewport={{ once: true }}
                className={`grid md:grid-cols-2 gap-12 items-center ${
                  categoryIndex % 2 === 1 ? "md:flex-row-reverse" : ""
                }`}
              >
                <div className={categoryIndex % 2 === 1 ? "md:order-2" : ""}>
                  <div className="relative overflow-hidden rounded-3xl">
                    <img
                      src={category.image}
                      alt={category.name}
                      className="w-full aspect-square object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-secondary/50 to-transparent" />
                  </div>
                </div>

                <div className={categoryIndex % 2 === 1 ? "md:order-1" : ""}>
                  <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground mb-3">
                    {category.name}
                  </h2>
                  <p className="text-muted-foreground mb-8">{category.description}</p>

                  <div className="space-y-4">
                    {category.items.map((item) => (
                      <div
                        key={item.name}
                        className="flex items-center justify-between p-4 rounded-xl bg-card border border-border hover:border-primary/50 transition-colors"
                      >
                        <div className="flex items-center gap-3">
                          <span className={`w-5 h-5 rounded flex items-center justify-center ${
                            item.isVeg ? "bg-food-veg-bg" : "bg-food-nonveg-bg"
                          }`}>
                            {item.isVeg ? (
                              <Leaf className="h-3 w-3 text-food-veg" />
                            ) : (
                              <Flame className="h-3 w-3 text-food-nonveg" />
                            )}
                          </span>
                          <span className="font-medium text-foreground">{item.name}</span>
                        </div>
                        <span className="font-bold text-primary">{item.price}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Specials */}
      <section className="py-20 gradient-maroon">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="font-display text-4xl md:text-5xl font-bold text-secondary-foreground mb-4">
              Chef's Specials
            </h2>
            <p className="text-secondary-foreground/80 max-w-2xl mx-auto">
              Our most loved creations that keep customers coming back for more.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {specialItems.map((item, index) => (
              <motion.div
                key={item.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="bg-secondary-foreground/10 backdrop-blur rounded-2xl p-6"
              >
                <div className="flex items-center gap-2 mb-3">
                  <span className={`w-5 h-5 rounded flex items-center justify-center ${
                    item.isVeg ? "bg-food-veg-bg" : "bg-food-nonveg-bg"
                  }`}>
                    {item.isVeg ? (
                      <Leaf className="h-3 w-3 text-food-veg" />
                    ) : (
                      <Flame className="h-3 w-3 text-food-nonveg" />
                    )}
                  </span>
                  <span className="text-accent font-bold">{item.price}</span>
                </div>
                <h3 className="font-display text-xl font-semibold text-secondary-foreground mb-2">
                  {item.name}
                </h3>
                <p className="text-secondary-foreground/70 text-sm">
                  {item.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Note */}
      <section className="py-12 bg-background">
        <div className="container mx-auto px-4 text-center">
          <p className="text-muted-foreground text-sm">
            * Prices and menu may vary by location. Please check with your nearest outlet for exact pricing.
            <br />
            All our momos are made fresh daily with quality ingredients.
          </p>
        </div>
      </section>
    </Layout>
  );
};

export default Menu;