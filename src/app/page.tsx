"use client";
import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import NavbarLayoutFloatingInline from '@/components/navbar/NavbarLayoutFloatingInline';
import HeroLogo from '@/components/sections/hero/HeroLogo';
import ProductCardOne from '@/components/sections/product/ProductCardOne';
import FeatureBento from '@/components/sections/feature/FeatureBento';
import TestimonialCardTen from '@/components/sections/testimonial/TestimonialCardTen';
import TextAbout from '@/components/sections/about/TextAbout';
import FooterLogoReveal from '@/components/sections/footer/FooterLogoReveal';
import { Star, Users, ChefHat, Bike, PartyPopper } from 'lucide-react';

export default function HomePage() {
  const navItems = [
    { name: "Home", href: "/" },
    { name: "Menu", href: "/menu" },
    { name: "Party & Events", href: "/events" },
    { name: "Gallery", href: "/gallery" },
    { name: "About Us", href: "/about" },
    { name: "Contact", href: "/contact" }
  ];

  const navbarProps = {
    brandName: "MRA Bakery & Restaurant",    navItems: navItems,
    button: {
      text: "Order Online",      href: "https://www.talabat.com/oman/mra-bakery-restaurant"
    },
    animateOnLoad: true
  };

  const footerProps = {
    logoText: "MRA Bakery & Restaurant",    leftLink: { text: "Privacy Policy", href: "#" },
    rightLink: { text: "Terms of Service", href: "#" }
  };

  return (
    <ThemeProvider
      defaultButtonVariant="elastic-effect"
      defaultTextAnimation="entrance-slide"
      borderRadius="pill"
      contentWidth="small"
      sizing="medium"
      background="none"
      cardStyle="inset"
      primaryButtonStyle="diagonal-gradient"
      secondaryButtonStyle="radial-glow"
      headingFontWeight="medium"
    >
      <div id="nav" data-section="nav">
        <NavbarLayoutFloatingInline {...navbarProps} />
      </div>

      <div id="hero" data-section="hero">
        <HeroLogo
          logoText="MRA Bakery & Restaurant"
          description="Where Great Food Brings Families Together. Experience authentic flavours, freshly baked delights, and warm Omani hospitality at MRA Bakery & Restaurant."
          buttons={[
            { text: "View Menu", href: "/menu" },
            { text: "Order Online", href: "https://www.talabat.com/oman/mra-bakery-restaurant" },
            { text: "Call Now", href: "tel:+96898907907" },
            { text: "Get Directions", href: "https://www.google.com/maps/dir/?api=1&destination=MRA+Bakery+%26+Restaurant+Muscat+112+Oman" }
          ]}
          imageSrc="http://img.b2bpic.net/free-photo/woman-pours-plain-youghurt-greens-kutab-pomegranate-side-view_141793-3237.jpg"
          imageAlt="arabic restaurant food spread family"
          showDimOverlay={true}
          useInvertedBackground={true}
        />
      </div>

      <div id="featured-specialities" data-section="featured-specialities">
        <ProductCardOne
          title="Our Featured Specialities"
          description="Savor the essence of Omani culinary traditions and our most loved dishes, prepared with authentic flavors and the freshest ingredients."
          products={[
            { id: "chicken-biryani", name: "Chicken Biryani", price: "OMR 3.500", imageSrc: "http://img.b2bpic.net/free-photo/delicious-rice-with-chicken-indian-recipe_23-2148294956.jpg", imageAlt: "steaming chicken biryani plate" },
            { id: "chicken-mandi", name: "Chicken Mandi", price: "OMR 4.000", imageSrc: "http://img.b2bpic.net/free-photo/rice-garnish-with-nuts-dry-fruits-inside-white-plate_114579-3428.jpg", imageAlt: "authentic chicken mandi platter" },
            { id: "king-fish-fry", name: "King Fish Fry", price: "OMR 2.800", imageSrc: "http://img.b2bpic.net/free-photo/stir-fried-pumpkin-with-salted-egg-thai-food_1258-97105.jpg", imageAlt: "crispy king fish fry plate" },
            { id: "masala-dosa", name: "Masala Dosa", price: "OMR 1.200", imageSrc: "http://img.b2bpic.net/free-photo/delicious-indian-dosa-composition_23-2149086051.jpg", imageAlt: "masala dosa with sambar chutney" },
            { id: "chai", name: "Karak Chai", price: "OMR 0.500", imageSrc: "http://img.b2bpic.net/free-photo/elegant-tea-cup_23-2148107170.jpg", imageAlt: "warm karak chai cup" },
            { id: "bakery-delights", name: "Fresh Bakery Delights", price: "From OMR 0.800", imageSrc: "http://img.b2bpic.net/free-photo/woman-selecting-packed-food-food-counter_107420-63658.jpg", imageAlt: "assorted arabian sweets pastries" }
          ]}
          gridVariant="bento-grid"
          animationType="slide-up"
          useInvertedBackground={false}
        />
      </div>

      <div id="why-choose-mra" data-section="why-choose-mra">
        <FeatureBento
          title="Why Choose MRA?"
          description="More than just a meal, it's an experience built on quality, care, and community. Discover why MRA is Muscat's beloved destination."
          features={[
            { title: "Nearly 2,000 Happy Reviews", description: "Our commitment to quality food and service shines through the incredible feedback from our cherished guests.", bentoComponent: "reveal-icon", icon: <Star /> },
            { title: "Family-Friendly Atmosphere", description: "A welcoming space where families can create lasting memories over delicious meals and warm conversations.", bentoComponent: "reveal-icon", icon: <Users /> },
            { title: "Freshly Prepared Food", description: "Every dish is crafted with the freshest ingredients, ensuring authentic flavors and a delightful culinary experience.", bentoComponent: "reveal-icon", icon: <ChefHat /> },
            { title: "Fast Takeaway & Delivery", description: "Enjoy your MRA favorites at home with our efficient takeaway and convenient no-contact delivery services.", bentoComponent: "reveal-icon", icon: <Bike /> },
            { title: "Dedicated Party Hall", description: "Host your special gatherings in our private upstairs party hall, perfect for any celebration.", bentoComponent: "reveal-icon", icon: <PartyPopper /> }
          ]}
          textboxLayout="default"
          animationType="slide-up"
          useInvertedBackground={true}
        />
      </div>

      <div id="customer-testimonials" data-section="customer-testimonials">
        <TestimonialCardTen
          title="What Our Guests Say"
          description="Hear from families and friends who've made MRA their favourite spot for authentic flavours and memorable gatherings."
          testimonials={[
            { id: "testimonial-1", title: "Incredible Flavours!", quote: "The Chicken Mandi at MRA is simply divine – tender, flavourful, and perfectly cooked every time. A true taste of Oman!", name: "Ahmed Al-Mansoori", role: "Regular Customer", imageSrc: "http://img.b2bpic.net/free-photo/medium-shot-smiley-woman-with-food_23-2149293983.jpg", imageAlt: "smiling middle eastern woman enjoying meal" },
            { id: "testimonial-2", title: "Exceptional Service", quote: "The staff here are incredibly attentive and friendly. They made our family gathering so special with their warm hospitality.", name: "Fatima Zahra", role: "Event Host", imageSrc: "http://img.b2bpic.net/free-photo/delicious-dish-restaurant_23-2148018796.jpg", imageAlt: "family enjoying dinner at restaurant" },
            { id: "testimonial-3", title: "Our Go-To Family Spot", quote: "MRA is our absolute favourite restaurant for family dinners. The food is consistently excellent, and the atmosphere is so welcoming.", name: "Mohammed & Ayesha", role: "Local Residents", imageSrc: "http://img.b2bpic.net/free-photo/couple-enjoying-food-restaurant_23-2149269174.jpg", imageAlt: "couple hosting event at restaurant" },
            { id: "testimonial-4", title: "Delicious Bakery & Chai", quote: "You can't leave without trying their fresh bakery items and the karak chai! It's the perfect way to end a meal.", name: "Sara Khan", role: "Bakery Enthusiast", imageSrc: "http://img.b2bpic.net/free-photo/medium-shot-man-eating-potato_23-2148899058.jpg", imageAlt: "man enjoying chicken mandi at restaurant" },
            { id: "testimonial-5", title: "Perfect for Celebrations", quote: "We hosted our son's birthday in their party hall, and everything was flawless. Fantastic food and impeccable service!", name: "Khalid Al-Hashemi", role: "Happy Parent", imageSrc: "http://img.b2bpic.net/free-photo/networking-by-breakfast_1098-15426.jpg", imageAlt: "woman with family in restaurant" }
          ]}
          textboxLayout="default"
          useInvertedBackground={false}
        />
      </div>

      <div id="about" data-section="about">
        <TextAbout
          title="Our Story: A Taste of Oman"
          description="MRA Bakery & Restaurant has been a cherished culinary landmark in Muscat, bringing together the rich tapestry of authentic Omani and Indian flavours with warm hospitality. We are dedicated to creating memorable dining experiences for families, friends, and visitors alike, using only the freshest ingredients and time-honoured recipes. For nearly two decades, MRA has been more than just a restaurant; it’s a place where communities connect, traditions are celebrated, and every guest feels like family. Join us to discover a place where every dish tells a story, and every moment is savored."
          useInvertedBackground={true}
        />
      </div>

      <div id="footer" data-section="footer">
        <FooterLogoReveal {...footerProps} />
      </div>
    </ThemeProvider>
  );
}