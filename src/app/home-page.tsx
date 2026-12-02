"use client";
import YachuHairOilBenefits from "@/components/home/YachuHairOilBenefits";
import YachuHairOilHowToUse from "@/components/home/YachuHairOilHowToUse";
import FAQ from "@/components/contact/FAQ";
import HeroSection from "@/components/home/hero-section/hero-section";
import BeforeAfter from "@/components/home/BeforeAfter";
import VideoStories from "@/components/home/VideoStories";
import Ingredients from "@/components/home/Ingredients";
import Story from "@/components/home/Story";
import Commercial from "@/components/home/Commercial";
import ContactSection from "@/components/home/ContactSection";
import ProductShowcase from "@/components/product/product-showcase";

import { useProducts } from "@/hooks/use-products";

import { useQuickOrder } from "@/hooks/use-quick-order";
import StickyOrderBar from "@/components/home/StickyOrderBar";
import SectionHeading from "@/components/home/SectionHeading";
import { CheckoutModal } from "@/components/popover/CheckoutModal";

export default function HomePage({ latestPosts }: { latestPosts: React.ReactNode }) {
  const { handleOrder, checkoutOpen, setCheckoutOpen } = useQuickOrder();

  const {
    data: products,
    isLoading: productsLoading,
    error: productsError,
  } = useProducts();

  return (
    <div className="flex flex-col">
      <HeroSection onOrder={handleOrder} />
      <YachuHairOilHowToUse />
      <BeforeAfter onOrder={handleOrder} />
      <VideoStories />
      <ProductShowcase
        products={products}
        isLoading={productsLoading}
        error={productsError}
      />
      <Ingredients />
      <YachuHairOilBenefits onOrder={handleOrder} />
      <Story />
      <Commercial />
      {latestPosts}
      <section id="faq" className="relative py-20 md:py-28">
        <div className="mx-auto max-w-4xl px-6">
          <SectionHeading eyebrow="Good questions" title="Frequently asked" />
          <FAQ />
        </div>
      </section>
      <ContactSection />
      <StickyOrderBar onOrder={handleOrder} />
      <CheckoutModal isOpen={checkoutOpen} setIsOpen={setCheckoutOpen} />
    </div>
  );
}
