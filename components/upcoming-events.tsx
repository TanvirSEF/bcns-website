"use client";

import { useEffect, useState } from "react";
import { Heart, Users, Award, Calendar, MapPin, ExternalLink } from "lucide-react";
import Link from "next/link";

const UPCOMING_CME_EVENT = {
  title:
    "CME on Advances in Paediatric Neurology: Cerebral Palsy, Neurorehabilitation and Neurometabolic Disorders",
  dateDisplay: "10 Jan 2027",
  timeDisplay: "08:00 AM - 02:00 PM",
  location:
    "Conference Hall, 2nd Floor, National Institute of Neurosciences & Hospital (NINS&H), Dhaka-1207",
  registrationUrl:
    "https://docs.google.com/forms/d/e/1FAIpQLSeNa7aHtHrNTHjleij5s7zqhDZyFeflZMDo2rX7gcws6OEz8Q/viewform?usp=dialog",
  endMs: new Date("2027-01-10T14:00:00+06:00").getTime(),
};

export function UpcomingEvents() {
  const [isEventActive, setIsEventActive] = useState(
    () => Date.now() < UPCOMING_CME_EVENT.endMs
  );

  useEffect(() => {
    const remaining = UPCOMING_CME_EVENT.endMs - Date.now();
    if (remaining <= 0) {
      setIsEventActive(false);
      return;
    }
    const timer = setTimeout(() => setIsEventActive(false), Math.min(remaining, 2147483647));
    return () => clearTimeout(timer);
  }, []);

  const marqueeContent = (
    <div className="flex items-center gap-x-3 shrink-0 whitespace-nowrap pr-8">
      {isEventActive && (
        <>
          <span className="bg-amber-400 text-gray-950 font-extrabold text-[10px] sm:text-xs uppercase tracking-wider px-2 py-0.5 rounded-sm shrink-0">
            Upcoming CME
          </span>
          <span className="font-bold text-xs sm:text-sm text-white">
            {UPCOMING_CME_EVENT.title}
          </span>
          <span className="text-white/60">•</span>
          <span className="inline-flex items-center gap-1.5 text-xs sm:text-sm text-blue-100 font-medium">
            <Calendar className="h-3.5 w-3.5 text-amber-300 shrink-0" />
            <span>
              {UPCOMING_CME_EVENT.dateDisplay}, {UPCOMING_CME_EVENT.timeDisplay}
            </span>
          </span>
          <span className="text-white/60">•</span>
          <span className="inline-flex items-center gap-1.5 text-xs sm:text-sm text-blue-100">
            <MapPin className="h-3.5 w-3.5 text-emerald-300 shrink-0" />
            <span>{UPCOMING_CME_EVENT.location}</span>
          </span>
          <span className="text-white/60">•</span>
          <a
            href={UPCOMING_CME_EVENT.registrationUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 text-xs sm:text-sm bg-linear-to-r from-pink-500 to-rose-500 hover:from-pink-600 hover:to-rose-600 text-white px-3 py-0.5 rounded-full font-bold shadow-sm transition-transform hover:scale-105 cursor-pointer"
          >
            <span>Register Now</span>
            <ExternalLink className="h-3 w-3" />
          </a>
          <span className="text-white/60">•</span>
        </>
      )}

      {/* BCNS Welcome Info */}
      <Heart className="h-4 w-4 text-pink-300 animate-pulse shrink-0" />
      <span className="font-semibold text-xs sm:text-sm text-white">
        Welcome to Bangladesh Child Neurology Society (BCNS)
      </span>
      <span className="hidden sm:inline text-white/70">•</span>
      <Users className="h-4 w-4 text-green-300 shrink-0" />
      <span className="text-xs sm:text-sm text-blue-50">
        Advancing Child Neurology in Bangladesh
      </span>
      <span className="hidden sm:inline text-white/70">•</span>
      <Award className="h-4 w-4 text-yellow-300 shrink-0" />
      <span className="text-xs sm:text-sm text-blue-50">
        Professional Development • Research • Collaboration
      </span>
      <span className="hidden sm:inline text-white/70">•</span>
      <Link
        href="/membership"
        className="text-xs sm:text-sm bg-linear-to-r from-pink-500 to-purple-500 hover:from-pink-600 hover:to-purple-600 text-white px-2.5 py-0.5 rounded-full font-medium shadow-xs transition-transform hover:scale-105 cursor-pointer"
      >
        Join Our Community
      </Link>
    </div>
  );

  return (
    <section className="w-full bg-linear-to-r from-blue-700 via-blue-800 to-blue-700 text-white py-2 sm:py-2.5 relative overflow-hidden border-b border-blue-600/40">
      {/* Background Pattern */}
      <div className="absolute inset-0 bg-linear-to-r from-blue-600/20 via-blue-700/20 to-blue-600/20 pointer-events-none"></div>
      <div
        className="absolute inset-0 opacity-20 pointer-events-none"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='0.08'%3E%3Ccircle cx='30' cy='30' r='1'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
        }}
      ></div>

      <div className="container mx-auto px-3 sm:px-4 md:px-6 relative z-10">
        <div className="flex items-center gap-3 sm:gap-4">
          {/* Label */}
          <div className="hidden sm:flex items-center space-x-2 bg-white/95 backdrop-blur-sm text-blue-800 px-3 py-1 rounded-full font-extrabold text-xs uppercase tracking-wide shrink-0 shadow-sm">
            <div
              className={`w-2 h-2 rounded-full ${
                isEventActive ? "bg-rose-500 animate-ping" : "bg-blue-600 animate-pulse"
              }`}
            ></div>
            <span>{isEventActive ? "UPCOMING" : "WELCOME"}</span>
          </div>

          {/* Marquee Content */}
          <div className="w-full sm:flex-1 overflow-hidden">
            <div className="marquee-track">
              {marqueeContent}
              {/* Duplicate for seamless looping */}
              <div aria-hidden="true">
                {marqueeContent}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Marquee Animation */}
      <style jsx>{`
        .marquee-track {
          display: inline-flex;
          width: max-content;
          gap: 2rem;
          animation: marquee 35s linear infinite;
        }
        .marquee-track:hover {
          animation-play-state: paused;
        }
        @keyframes marquee {
          0% {
            transform: translateX(0);
          }
          100% {
            transform: translateX(-50%);
          }
        }
        @media (prefers-reduced-motion: reduce) {
          .marquee-track {
            animation: none;
          }
        }
      `}</style>
    </section>
  );
}
