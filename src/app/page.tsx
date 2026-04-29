"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import ReactLenis from "lenis/react";
import ContactSplit from '@/components/sections/contact/ContactSplit';
import FaqSplitText from '@/components/sections/faq/FaqSplitText';
import FeatureBento from '@/components/sections/feature/FeatureBento';
import FooterBaseReveal from '@/components/sections/footer/FooterBaseReveal';
import HeroBillboardScroll from '@/components/sections/hero/HeroBillboardScroll';
import MetricCardTwo from '@/components/sections/metrics/MetricCardTwo';
import NavbarLayoutFloatingInline from '@/components/navbar/NavbarLayoutFloatingInline';
import SocialProofOne from '@/components/sections/socialProof/SocialProofOne';
import TestimonialCardThirteen from '@/components/sections/testimonial/TestimonialCardThirteen';
import TextAbout from '@/components/sections/about/TextAbout';

export default function LandingPage() {
  return (
    <ThemeProvider
        defaultButtonVariant="text-stagger"
        defaultTextAnimation="background-highlight"
        borderRadius="pill"
        contentWidth="mediumLarge"
        sizing="mediumLarge"
        background="fluid"
        cardStyle="gradient-radial"
        primaryButtonStyle="gradient"
        secondaryButtonStyle="layered"
        headingFontWeight="light"
    >
      <ReactLenis root>
  <div id="nav" data-section="nav">
      <NavbarLayoutFloatingInline
      navItems={[
        {
          name: "About",
          id: "#about",
        },
        {
          name: "Services",
          id: "#features",
        },
        {
          name: "Testimonials",
          id: "#testimonials",
        },
        {
          name: "Contact",
          id: "#contact",
        },
      ]}
      brandName="UP Tech"
      button={{
        text: "Get Started",
        href: "#contact",
      }}
    />
  </div>

  <div id="hero" data-section="hero">
      <HeroBillboardScroll
      background={{
        variant: "gradient-bars",
      }}
      title="Architecting the Future of Engineering"
      description="At UP Tech Engineering, we blend innovative software and robust hardware to deliver world-class solutions for complex industrial challenges."
      tag="Excellence in Innovation"
      imageSrc="http://img.b2bpic.net/free-photo/3d-render-modern-technology-background-with-flowing-particles_1048-13424.jpg?_wi=1"
    />
  </div>

  <div id="about" data-section="about">
      <TextAbout
      useInvertedBackground={true}
      title="Empowering Progress Through Precision Engineering"
    />
  </div>

  <div id="features" data-section="features">
      <FeatureBento
      animationType="slide-up"
      textboxLayout="split"
      useInvertedBackground={false}
      features={[
        {
          title: "Data Analytics",
          description: "Leverage actionable insights from your operations.",
          bentoComponent: "media-stack",
          items: [
            {
              imageSrc: "http://img.b2bpic.net/free-photo/man-with-augmented-reality_1134-137.jpg",
            },
            {
              imageSrc: "http://img.b2bpic.net/free-photo/cyber-security-expert-working-with-technology-neon-lights_23-2151645689.jpg",
            },
            {
              imageSrc: "http://img.b2bpic.net/free-photo/determined-ceo-works-office-analyzing-infographics-setting-business-goals_482257-123120.jpg",
            },
          ],
          imageSrc: "http://img.b2bpic.net/free-photo/3d-render-modern-technology-background-with-flowing-particles_1048-13424.jpg?_wi=2",
          imageAlt: "software dashboard analytics UI",
        },
        {
          title: "Precision Hardware",
          description: "Robust, reliable, and advanced hardware components.",
          bentoComponent: "media-stack",
          items: [
            {
              imageSrc: "http://img.b2bpic.net/free-photo/top-view-measuring-tools-still-life_23-2150440961.jpg",
            },
            {
              imageSrc: "http://img.b2bpic.net/free-photo/3d-render-particle-design-with-motion-blur-effect_1048-12685.jpg",
            },
            {
              imageSrc: "http://img.b2bpic.net/free-photo/office-supplies-white_171337-13092.jpg",
            },
          ],
          imageSrc: "http://img.b2bpic.net/free-photo/futuristic-dj-using-virtual-reality-glasses-headline-party-play-music_23-2151418306.jpg",
          imageAlt: "software dashboard analytics UI",
        },
        {
          title: "AI Integration",
          description: "Automate processes with sophisticated neural networks.",
          bentoComponent: "media-stack",
          items: [
            {
              imageSrc: "http://img.b2bpic.net/free-photo/abstract-techno-background_1048-8572.jpg",
            },
            {
              imageSrc: "http://img.b2bpic.net/free-photo/out-focus-bokeh-city_1353-311.jpg",
            },
            {
              imageSrc: "http://img.b2bpic.net/free-photo/future-visions-business-technology-concept_23-2151893457.jpg",
            },
          ],
          imageSrc: "http://img.b2bpic.net/free-photo/technician-making-sure-high-tech-facility-data-center-is-appropriately-equipped_482257-94430.jpg?_wi=1",
          imageAlt: "software dashboard analytics UI",
        },
      ]}
      title="Integrated Tech Ecosystems"
      description="Our core competencies drive growth and scalability across industrial sectors."
    />
  </div>

  <div id="metrics" data-section="metrics">
      <MetricCardTwo
      textboxLayout="default"
      gridVariant="bento-grid"
      useInvertedBackground={true}
      metrics={[
        {
          id: "1",
          value: "150+",
          description: "Successful Projects Delivered",
        },
        {
          id: "2",
          value: "98%",
          description: "Client Satisfaction Rate",
        },
        {
          id: "3",
          value: "25",
          description: "Countries Served Globally",
        },
      ]}
      title="Proven Impact"
      description="Driving tangible results for our global partners."
    />
  </div>

  <div id="socialproof" data-section="socialproof">
      <SocialProofOne
      textboxLayout="default"
      useInvertedBackground={false}
      names={[
        "TechCorp",
        "InnovateLab",
        "GrowthCo",
        "StartupXYZ",
        "GlobalEng",
        "SkySystems",
        "QuantumNodes",
      ]}
      title="Trusted by Leaders"
      description="Collaborating with industry giants to shape tomorrow."
    />
  </div>

  <div id="testimonials" data-section="testimonials">
      <TestimonialCardThirteen
      animationType="scale-rotate"
      textboxLayout="default"
      useInvertedBackground={true}
      testimonials={[
        {
          id: "1",
          name: "Sarah Johnson",
          handle: "@sarahj",
          testimonial: "Exceptional precision and innovation in every project.",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/technician-making-sure-high-tech-facility-data-center-is-appropriately-equipped_482257-94430.jpg?_wi=2",
        },
        {
          id: "2",
          name: "Michael Chen",
          handle: "@mchen",
          testimonial: "Their engineering prowess is truly unmatched globally.",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/smiling-businesswoman-with-laptop-street_23-2147787705.jpg",
        },
        {
          id: "3",
          name: "Emily Rodriguez",
          handle: "@emilyrod",
          testimonial: "UP Tech transformed our complex systems efficiently.",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/close-up-smiley-man-library_23-2149204750.jpg",
        },
        {
          id: "4",
          name: "David Kim",
          handle: "@dkim",
          testimonial: "Reliable partner for high-scale tech projects.",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/architect-smiling-while-posing-office_23-2148242943.jpg",
        },
        {
          id: "5",
          name: "Alex Smith",
          handle: "@asmith",
          testimonial: "Professional, technical, and always on time.",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/smiling-mechanic-standing-repair-shop_1170-1349.jpg",
        },
      ]}
      showRating={true}
      title="Partners Speak Out"
      description="What industry leaders say about our engineering solutions."
    />
  </div>

  <div id="faq" data-section="faq">
      <FaqSplitText
      useInvertedBackground={false}
      faqs={[
        {
          id: "1",
          title: "How do you handle project scoping?",
          content: "We follow a discovery-driven approach involving stakeholder interviews.",
        },
        {
          id: "2",
          title: "Do you offer post-launch support?",
          content: "Yes, we provide 24/7 technical assistance and maintenance.",
        },
        {
          id: "3",
          title: "Are your solutions scalable?",
          content: "All our designs are built with modularity and scalability in mind.",
        },
      ]}
      sideTitle="Common Questions"
      sideDescription="Clear answers to your technical and operational queries."
      faqsAnimation="slide-up"
    />
  </div>

  <div id="contact" data-section="contact">
      <ContactSplit
      useInvertedBackground={true}
      background={{
        variant: "plain",
      }}
      tag="Let's Connect"
      title="Start Your Engineering Journey"
      description="Ready to transform your industrial processes? Our experts are here to assist."
      imageSrc="http://img.b2bpic.net/free-photo/3d-data-technology-background-with-flowing-waves_1048-18540.jpg"
      mediaAnimation="opacity"
    />
  </div>

  <div id="footer" data-section="footer">
      <FooterBaseReveal
      logoText="UP Tech"
      columns={[
        {
          title: "Company",
          items: [
            {
              label: "About Us",
              href: "#about",
            },
            {
              label: "Services",
              href: "#features",
            },
          ],
        },
        {
          title: "Legal",
          items: [
            {
              label: "Privacy Policy",
              href: "#",
            },
            {
              label: "Terms of Use",
              href: "#",
            },
          ],
        },
      ]}
    />
  </div>
      </ReactLenis>
    </ThemeProvider>
  );
}
