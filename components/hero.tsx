"use client";

import * as React from "react";
import Image from "next/image";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
  type CarouselApi,
} from "@/components/ui/carousel";
import Autoplay from "embla-carousel-autoplay";

export function Hero() {
  const [api, setApi] = React.useState<CarouselApi>();
  const [current, setCurrent] = React.useState(0);
  const [count, setCount] = React.useState(0);

  const plugin = React.useRef(
    Autoplay({ delay: 5000, stopOnInteraction: false, stopOnMouseEnter: true })
  );

  React.useEffect(() => {
    if (!api) return;
    setCount(api.scrollSnapList().length);
    setCurrent(api.selectedScrollSnap() + 1);
    api.on("select", () => {
      setCurrent(api.selectedScrollSnap() + 1);
    });
  }, [api]);

  const heroSlides = [
    {
      image: "/banner image.jpeg",
      title: "Bangladesh Child Neurology Society (BCNS)",
      objectPosition: "50% 62%",
    },
    {
      image: "/banner-1.jpeg",
      objectPosition: "50% 50%",
    },
    {
      image: "/banner-2.jpeg",
      objectPosition: "50% 50%",
    },
  ];

  return (
    <section className="w-full bg-slate-50/70 py-3 sm:py-4 md:py-5">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="relative overflow-hidden rounded-xl sm:rounded-2xl bg-slate-900 shadow-lg border border-slate-200/80">
          <Carousel
            setApi={setApi}
            className="w-full"
            opts={{ align: "start", loop: true }}
            plugins={[plugin.current]}
            onMouseEnter={plugin.current.stop}
            onMouseLeave={plugin.current.reset}
          >
            <CarouselContent className="ml-0">
              {heroSlides.map((slide, index) => (
                <CarouselItem key={index} className="pl-0">
                  <div className="relative aspect-video w-full">
                    <Image
                      src={slide.image}
                      alt={typeof slide.title === "string" ? slide.title : "BCNS Banner Image"}
                      fill
                      className="object-cover"
                      style={{ objectPosition: slide.objectPosition }}
                      priority={index === 0}
                      quality={85}
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 92vw, (max-width: 1536px) 1280px, 1472px"
                    />
                    {slide.title && (
                      <>
                        <div className="absolute inset-0 bg-linear-to-t from-black/75 via-black/15 to-transparent pointer-events-none" />
                        <div className="absolute inset-x-0 bottom-0 px-4 sm:px-6 md:px-8 py-4 sm:py-6">
                          <h1 className="text-lg xs:text-xl sm:text-2xl md:text-3xl lg:text-4xl font-extrabold text-white leading-tight tracking-tight drop-shadow-md text-center sm:text-left">
                            {slide.title}
                          </h1>
                        </div>
                      </>
                    )}
                  </div>
                </CarouselItem>
              ))}
            </CarouselContent>
            <CarouselPrevious className="left-2 sm:left-4 bg-black/35 hover:bg-black/55 border-white/30 text-white hidden sm:inline-flex" />
            <CarouselNext className="right-2 sm:right-4 bg-black/35 hover:bg-black/55 border-white/30 text-white hidden sm:inline-flex" />
          </Carousel>

          <div className="absolute bottom-2 sm:bottom-3 left-1/2 -translate-x-1/2 flex space-x-2 z-20 lg:hidden">
            {Array.from({ length: count }).map((_, index) => (
              <button
                key={index}
                className={`w-2 h-2 rounded-full transition-all duration-300 cursor-pointer ${current === index + 1
                    ? "bg-white scale-125"
                    : "bg-white/50 hover:bg-white/75"
                  }`}
                onClick={() => api?.scrollTo(index)}
                aria-label={`Go to slide ${index + 1}`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
