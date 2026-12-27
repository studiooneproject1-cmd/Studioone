"use client";

import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/pagination";
import "swiper/css/autoplay";
import { Pagination, Autoplay } from "swiper/modules";
import ArrowButton from "../arrowButton";
import { faFacebookF, faInstagram } from "@fortawesome/free-brands-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import type { slidersData } from "@/types/index";
import Image from "next/image";
import { Link } from "@/i18n/navigation";

export default function SwiperWithSidebar({
  Sliderdata,
}: {
  Sliderdata: slidersData[];
}) {
  return (
    <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-center justify-between min-h-[85vh] md:min-h-[550px] lg:min-h-[620px] py-8 md:py-12 gap-6 md:gap-8">
      {/* Social Sidebar */}
      <div className="hidden md:flex w-12 lg:w-16 flex-col items-center justify-center text-white shrink-0">
        <div className="w-px bg-[#e1b261] h-16 rounded-full mb-6 opacity-80" />
        <Link
          href="https://web.facebook.com/Studioone.jo"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Facebook"
        >
          <FontAwesomeIcon
            icon={faFacebookF}
            className="mb-4 text-base cursor-pointer hover:text-[#e1b261] duration-300 transition-all no-flip opacity-80 hover:opacity-100"
          />
        </Link>
        <Link
          href="https://www.instagram.com/studio.1.design"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Instagram"
        >
          <FontAwesomeIcon
            icon={faInstagram}
            className="mb-4 text-base cursor-pointer hover:text-[#e1b261] duration-300 transition-all no-flip opacity-80 hover:opacity-100"
          />
        </Link>
      </div>

      {/* Main Swiper */}
      <div className="flex-1 w-full min-w-0 relative">
        <Swiper
          pagination={{ clickable: true }}
          autoplay={{
            delay: 4000,
            disableOnInteraction: false,
          }}
          loop={true}
          modules={[Pagination, Autoplay]}
          className="w-full h-full pb-10 md:pb-12"
        >
          {Sliderdata.map((slide, index) => (
            <SwiperSlide key={index}>
              <div className="flex flex-col md:flex-row items-center justify-between w-full h-full gap-6 md:gap-8 lg:gap-12 pb-6 md:pb-0">
                {/* Text Section */}
                <div className="w-full md:w-5/12 flex flex-col justify-center items-center md:items-start text-center md:text-start text-white order-2 md:order-1 px-2 sm:px-4 md:px-0">
                  <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-[40px] xl:text-[46px] font-bold text-center md:text-start leading-snug md:leading-[1.25] text-white break-words">
                    {slide.title}
                  </h2>
                  <p className="text-sm sm:text-base md:text-base lg:text-lg text-gray-300 font-normal opacity-90 text-center md:text-start leading-relaxed max-w-xl my-3 md:my-4 line-clamp-3 md:line-clamp-4">
                    {slide.description}
                  </p>
                  {slide.button_name && (
                    <div className="mt-2 md:mt-3">
                      <Link href={slide.button_link || "#"}>
                        <ArrowButton>{slide.button_name}</ArrowButton>
                      </Link>
                    </div>
                  )}
                </div>

                {/* Image Section */}
                <div className="w-full md:w-7/12 order-1 md:order-2">
                  <div className="relative w-full h-[260px] sm:h-[340px] md:h-[400px] lg:h-[460px] xl:h-[500px]">
                    <Image
                      src={slide.image}
                      alt={slide.title}
                      title={slide.title}
                      fill
                      sizes="(max-width: 768px) 100vw, 60vw"
                      priority={index === 0}
                      className="object-contain rounded-xl"
                    />
                  </div>
                </div>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>

        <style jsx global>{`
          .swiper-pagination {
            bottom: 0px !important;
            display: flex !important;
            justify-content: center !important;
          }
          @media (min-width: 768px) {
            .swiper-pagination {
              justify-content: flex-start !important;
            }
          }
          .swiper-pagination-bullet {
            background-color: #e1b261 !important;
            opacity: 0.4 !important;
            transition: all 0.3s ease !important;
            width: 10px !important;
            height: 10px !important;
          }
          .swiper-pagination-bullet-active {
            opacity: 1 !important;
            width: 26px !important;
            border-radius: 9999px !important;
          }
        `}</style>
      </div>
    </div>
  );
}
