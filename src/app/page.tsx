"use client"

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import NavbarLayoutFloatingInline from '@/components/navbar/NavbarLayoutFloatingInline';
import HeroBillboardCarousel from '@/components/sections/hero/HeroBillboardCarousel';
import TextAbout from '@/components/sections/about/TextAbout';
import ProductCardTwo from '@/components/sections/product/ProductCardTwo';
import BlogCardOne from '@/components/sections/blog/BlogCardOne';
import TestimonialCardTwo from '@/components/sections/testimonial/TestimonialCardTwo';
import ContactSplit from '@/components/sections/contact/ContactSplit';
import FooterSocial from '@/components/sections/footer/FooterSocial';
import { Trophy, Beer, Zap, Star, Bell, Facebook, Instagram, Twitter, Youtube } from "lucide-react";

export default function GameDayPage() {
  return (
    <ThemeProvider
      defaultButtonVariant="icon-arrow"
      defaultTextAnimation="background-highlight"
      borderRadius="sharp"
      contentWidth="large"
      sizing="large"
      background="none"
      cardStyle="gradient-bordered"
      primaryButtonStyle="diagonal-gradient"
      secondaryButtonStyle="outline"
      showBlurBottom={true}
    >
      <div id="nav" data-section="nav">
        <NavbarLayoutFloatingInline
          brandName="Game Week"
          navItems={[
            { name: "Home", id: "hero" },
            { name: "About", id: "about" },
            { name: "Drinks", id: "products" },
            { name: "Events", id: "events" },
            { name: "Contact", id: "contact" }
          ]}
          button={{ text: "Book Now", href: "contact" }}
          className=""
        />
      </div>

      <div id="hero" data-section="hero">
        <HeroBillboardCarousel
          title="Your Ultimate Sports Mood Experience"
          description="Watch live matches, place bets, enjoy premium beers and unforgettable moments with friends"
          tag="Game Day"
          tagIcon={Trophy}
          buttons={[
            { text: "Explore Menu", href: "products" },
            { text: "View Events", href: "events" }
          ]}
          mediaItems={[
            { imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_34Qgyh3s7JYDSgc82AIVt5yiftd/uploaded-1764063963797-svw7if1e.jpg", imageAlt: "Football match stadium action" },
            { imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_34Qgyh3s7JYDSgc82AIVt5yiftd/uploaded-1764063966854-z748xupk.jpg", imageAlt: "Beer bar interior sports" },
            { imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_34Qgyh3s7JYDSgc82AIVt5yiftd/uploaded-1764063968133-bkl0t854.jpg", imageAlt: "Sports bar crowd watching" },
            { imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_34Qgyh3s7JYDSgc82AIVt5yiftd/uploaded-1764063969325-5c2jv6sz.jpg", imageAlt: "Football live broadcast screen" },
            { imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_34Qgyh3s7JYDSgc82AIVt5yiftd/uploaded-1764063970592-4046xyld.jpg", imageAlt: "Sports betting odds display" }
          ]}
        />
      </div>

      <div id="about" data-section="about">
        <TextAbout
          title="We are the epicenter of sports passion, cold beer, and brotherhood. Where every goal matters, every score is celebrated, and every fan belongs."
          buttons={[
            { text: "Check Hours", href: "contact" },
            { text: "Call Us", href: "https://example.com" }
          ]}
        />
      </div>

      <div id="products" data-section="products">
        <ProductCardTwo
          title="Premium Drink Selection"
          description="Handpicked beers and drinks perfect for game day"
          tag="Beverages"
          tagIcon={Beer}
          textboxLayout="default"
          animationType="slide-up"
          gridVariant="three-columns-all-equal-width"
          products={[
            {
              id: "1",
              brand: "Local Brewery",
              name: "Golden Lager",
              price: "5.99",
              rating: 5,
              reviewCount: "842",
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_34Qgyh3s7JYDSgc82AIVt5yiftd/uploaded-1764063972850-hklzqqlq.jpg",
              imageAlt: "Golden beer glass"
            },
            {
              id: "2",
              brand: "Craft Masters",
              name: "IPA Champion",
              price: "6.99",
              rating: 5,
              reviewCount: "1.2k",
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_34Qgyh3s7JYDSgc82AIVt5yiftd/uploaded-1764063974190-xrm1nboy.jpg",
              imageAlt: "Cold beer mug"
            },
            {
              id: "3",
              brand: "Premium Import",
              name: "Dark Stout",
              price: "7.49",
              rating: 5,
              reviewCount: "956",
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_34Qgyh3s7JYDSgc82AIVt5yiftd/uploaded-1764063975739-mhcfuwhv.jpg",
              imageAlt: "Beer selection variety"
            }
          ]}
        />
      </div>

      <div id="events" data-section="events">
        <BlogCardOne
          title="Upcoming Matches"
          description="Don't miss these epic football events happening at Game Day"
          tag="Live Events"
          tagIcon={Zap}
          textboxLayout="default"
          animationType="blur-reveal"
          carouselMode="buttons"
          blogs={[
            {
              id: "1",
              category: "Premier League",
              title: "Manchester vs Liverpool",
              excerpt: "The classic rivalry. Saturday 3:00 PM. Unbeatable atmosphere guaranteed.",
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_34Qgyh3s7JYDSgc82AIVt5yiftd/uploaded-1764063977490-ngiaecdm.jpg",
              imageAlt: "Football championship match",
              authorName: "Game Day Events",
              authorAvatar: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_34Qgyh3s7JYDSgc82AIVt5yiftd/uploaded-1764063977490-ngiaecdm.jpg",
              date: "Feb 15, 2025"
            },
            {
              id: "2",
              category: "Champions League",
              title: "Real Madrid vs PSG",
              excerpt: "European elite clash. Wednesday 8:00 PM. Get your tickets early.",
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_34Qgyh3s7JYDSgc82AIVt5yiftd/uploaded-1764063979485-7awlayv6.jpg",
              imageAlt: "Sports playoff game",
              authorName: "Game Day Events",
              authorAvatar: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_34Qgyh3s7JYDSgc82AIVt5yiftd/uploaded-1764063979485-7awlayv6.jpg",
              date: "Feb 19, 2025"
            },
            {
              id: "3",
              category: "League Cup",
              title: "Final Showdown",
              excerpt: "Two teams, one trophy. Sunday 4:30 PM. Be part of history.",
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_34Qgyh3s7JYDSgc82AIVt5yiftd/uploaded-1764063977490-ngiaecdm.jpg",
              imageAlt: "Football championship",
              authorName: "Game Day Events",
              authorAvatar: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_34Qgyh3s7JYDSgc82AIVt5yiftd/uploaded-1764063977490-ngiaecdm.jpg",
              date: "Feb 22, 2025"
            }
          ]}
        />
      </div>

      <div id="testimonials" data-section="testimonials">
        <TestimonialCardTwo
          title="What Our Fans Say"
          description="Real stories from real sports enthusiasts who've made Game Day their home"
          tag="Reviews"
          tagIcon={Star}
          textboxLayout="default"
          animationType="opacity"
          testimonials={[
            {
              id: "1",
              name: "Marcus Johnson",
              role: "Regular Customer",
              testimonial: "Best place to watch football in town. The atmosphere is incredible and the beer selection is top-notch. Can't imagine watching a match anywhere else.",
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_34Qgyh3s7JYDSgc82AIVt5yiftd/uploaded-1764063980714-rdp6ajsf.jpg",
              imageAlt: "Marcus Johnson"
            },
            {
              id: "2",
              name: "Sarah Mitchell",
              role: "Sports Fan",
              testimonial: "Game Day is where the magic happens. Cold beers, hot takes, and passionate fans. The energy here is unmatched during big matches.",
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_34Qgyh3s7JYDSgc82AIVt5yiftd/uploaded-1764063982237-pxukhob3.jpg",
              imageAlt: "Sarah Mitchell"
            },
            {
              id: "3",
              name: "David Chen",
              role: "Betting Enthusiast",
              testimonial: "Great odds, excellent service, and the staff really knows their sports. This is the only place I place my bets and watch the results come in.",
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_34Qgyh3s7JYDSgc82AIVt5yiftd/uploaded-1764063983803-mzisdrig.jpg",
              imageAlt: "David Chen"
            },
            {
              id: "4",
              name: "Jessica Rodriguez",
              role: "Regular",
              testimonial: "Brought my whole friend group here and we're hooked. The vibe, the screens, the drinks - everything is perfect. Game Day is the best.",
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_34Qgyh3s7JYDSgc82AIVt5yiftd/uploaded-1764063985397-xpkcozkr.jpg",
              imageAlt: "Jessica Rodriguez"
            }
          ]}
        />
      </div>

      <div id="contact" data-section="contact">
        <ContactSplit
          tag="Join Our Club"
          title="Stay Updated on Game Day"
          description="Get the latest match schedules, special offers, and exclusive events delivered straight to your inbox"
          imageSrc="https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_34Qgyh3s7JYDSgc82AIVt5yiftd/uploaded-1764063987163-ji21yzfj.jpg"
          imageAlt="Game Day bar counter"
          mediaPosition="right"
          tagIcon={Bell}
          inputPlaceholder="Enter your email"
          buttonText="Subscribe"
          termsText="We respect your privacy. Unsubscribe anytime from our mailing list."
        />
      </div>

      <div id="footer" data-section="footer">
        <FooterSocial
          logoText="Game Day"
          columns={[
            {
              title: "About",
              items: [
                { label: "Our Story", href: "about" },
                { label: "Team", href: "#" },
                { label: "Careers", href: "#" }
              ]
            },
            {
              title: "Services",
              items: [
                { label: "Drink Menu", href: "products" },
                { label: "Events", href: "events" },
                { label: "Betting Guide", href: "#" }
              ]
            },
            {
              title: "Connect",
              items: [
                { label: "Contact Us", href: "contact" },
                { label: "Reservations", href: "#" },
                { label: "Hours", href: "#" }
              ]
            },
            {
              title: "Legal",
              items: [
                { label: "Terms of Service", href: "#" },
                { label: "Privacy Policy", href: "#" },
                { label: "Cookie Policy", href: "#" }
              ]
            }
          ]}
          socialLinks={[
            { icon: Facebook, href: "https://facebook.com", ariaLabel: "Facebook" },
            { icon: Instagram, href: "https://instagram.com", ariaLabel: "Instagram" },
            { icon: Twitter, href: "https://twitter.com", ariaLabel: "Twitter" },
            { icon: Youtube, href: "https://youtube.com", ariaLabel: "YouTube" }
          ]}
          copyrightText="© Game Day Sports Bar, Inc. 2025. All rights reserved."
        />
      </div>
    </ThemeProvider>
  );
}