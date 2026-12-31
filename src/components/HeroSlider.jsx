"use client";

import Image from "next/image";
import Link from "next/link";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, EffectFade, Pagination } from "swiper/modules";

import "swiper/css";
import "swiper/css/effect-fade";
import "swiper/css/pagination";

const slides = [
  {
    image: "/hero-1.jpg",
    title: "Find Your Next Favorite Book",
    text: "Thousands of stories are waiting for you on our shelves.",
  },
  {
    image: "/hero-2.jpg",
    title: "Borrow and Share with Readers",
    text: "Lend the books you love and borrow from people near you.",
  },
  {
    image: "/hero-3.jpg",
    title: "Build Your Own Library",
    text: "Add your books and keep track of everything you read.",
  },
];

export default function HeroSlider() {
  return (
    <section className="relative h-[70vh] min-h-[380px] w-full overflow-hidden">
      {/* Layer 1: slider with image and text in each slide */}
      <div className="absolute inset-0">
        <Swiper
          modules={[Autoplay, EffectFade, Pagination]}
          effect="fade"
          fadeEffect={{ crossFade: true }}
          autoplay={{ delay: 4000, disableOnInteraction: false }}
          pagination={{ clickable: true }}
          loop
          speed={1000}
          style={{ height: "100%", width: "100%" }}
        >
          {slides.map((slide, index) => (
            <SwiperSlide key={slide.image}>
              <div className="relative h-full w-full">
                <Image
                  src={slide.image}
                  alt={slide.title}
                  fill
                  priority={index === 0}
                  className="object-cover"
                />

                {/* Dark overlay inside the slide */}
                <div className="absolute inset-0 bg-black/50" />

                {/* Changing text: sits in the upper part, above the button */}
                <div className="absolute inset-x-0 top-0 z-10 flex h-[58%] flex-col items-center justify-end gap-3 px-4 text-center sm:gap-4 sm:px-6">
                  <h1 className="font-heading text-3xl sm:text-4xl md:text-6xl text-white">
                    {slide.title}
                  </h1>
                  <p className="font-sans max-w-xl text-base sm:text-lg text-[#E5E5E5]">
                    {slide.text}
                  </p>
                </div>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>

      {/* Layer 2: fixed button, always in the same place */}
      <div className="pointer-events-none absolute inset-x-0 top-[58%] z-20 flex justify-center pt-6">
        <Link
          href="/all-books"
          className="pointer-events-auto rounded-full bg-[#6d78e6] px-8 py-3 font-sans text-lg text-white transition-colors hover:bg-[#4338CA] focus:outline-none focus:ring-2 focus:ring-[#4338CA] focus:ring-offset-2"
        >
          Browse Books
        </Link>
      </div>
    </section>
  );
}
