"use client";

import Image from "next/image";

export function LogoBanner() {
  return (
    <section className="relative flex w-full items-center overflow-hidden bg-linear-to-r from-[#d8eefc] via-[#f7fbff] to-[#d8eefc] min-h-[76px] sm:min-h-[112px] md:min-h-[132px] lg:min-h-[148px] xl:min-h-[164px] py-2 sm:py-3 shadow-md border-b border-blue-200/90">
      {/* Full-Width Bangladeshi Cultural Panorama Wings */}
      <div
        aria-hidden="true"
        className="pointer-events-none select-none absolute inset-0"
      >
        <div className="relative mx-auto flex h-full w-full max-w-[1920px] items-stretch justify-between">
          {/* Left Panoramic Wing: Shaheed Minar, Jatiyo Smriti Soudho, Shapla & Nouka */}
          <div className="relative h-full shrink-0">
            <Image
              src="/images/bcns-banner-left.jpg"
              alt=""
              width={1220}
              height={535}
              priority
              sizes="(max-width: 640px) 180px, (max-width: 1024px) 320px, 420px"
              className="h-full w-auto object-cover object-left opacity-30 sm:opacity-90 lg:opacity-100"
              style={{
                maskImage: "linear-gradient(to right, black 78%, transparent 100%)",
                WebkitMaskImage:
                  "linear-gradient(to right, black 78%, transparent 100%)",
              }}
            />
          </div>

          {/* Right Panoramic Wing: Royal Bengal Tiger, Doyel, Krishnachura & Sangsad Bhaban */}
          <div className="relative h-full shrink-0">
            <Image
              src="/images/bcns-banner-right.jpg"
              alt=""
              width={1300}
              height={535}
              priority
              sizes="(max-width: 640px) 180px, (max-width: 1024px) 340px, 440px"
              className="h-full w-auto object-cover object-right opacity-30 sm:opacity-90 lg:opacity-100"
              style={{
                maskImage: "linear-gradient(to left, black 78%, transparent 100%)",
                WebkitMaskImage:
                  "linear-gradient(to left, black 78%, transparent 100%)",
              }}
            />
          </div>
        </div>

        {/* Soft luminous center halo so the official BCNS logo stays crystal clear at every width */}
        <div className="absolute inset-0 bg-linear-to-r from-transparent via-white/80 to-transparent lg:via-white/55" />
      </div>

      {/* Centered Official BCNS Logo */}
      <div className="container relative z-10 mx-auto px-3 sm:px-4 md:px-6 lg:px-8">
        <div className="flex items-center justify-center">
          <div className="rounded-2xl bg-white/65 sm:bg-white/55 lg:bg-white/40 px-3 py-1.5 sm:px-5 sm:py-2 backdrop-blur-[2px] shadow-[0_2px_18px_rgba(255,255,255,0.85)]">
            <Image
              src="/images/BCNS LOGO.png"
              alt="BCNS - Bangladesh Child Neurology Society"
              width={800}
              height={160}
              priority
              className="w-full h-auto max-w-[300px] xs:max-w-[340px] sm:max-w-[390px] md:max-w-[460px] lg:max-w-[540px] xl:max-w-[610px] 2xl:max-w-[660px] object-contain"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
