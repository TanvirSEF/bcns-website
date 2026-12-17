"use client";

import { useEffect, useState } from "react";
import { Calendar, Clock, MapPin, ArrowRight, ExternalLink } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { api } from "@/lib/api";
import type { Event } from "@/types/api";

const FEATURED_EVENT_END_MS = new Date("2027-01-10T13:00:00+06:00").getTime();

const FEATURED_UPCOMING_EVENT: Event = {
  id: "cme-advances-paediatric-neurology-jan-2027",
  title:
    "CME on Advances in Paediatric Neurology: Cerebral Palsy, Neurorehabilitation and Neurometabolic Disorders",
  description:
    "CME on Advances in Paediatric Neurology: Cerebral Palsy, Neurorehabilitation and Neurometabolic Disorders organized by Bangladesh Child Neurology Society (BCNS).",
  date: "2027-01-10T03:00:00.000Z",
  time: "09:00 AM - 01:00 PM",
  category: "program",
  location:
    "Conference Hall, 2nd Floor, National Institute of Neurosciences & Hospital (NINS&H), Dhaka-1207",
  imageUrl: "/images/cme-january-2027.jpg",
  eventImages: ["/images/cme-january-2027.jpg"],
  registrationUrl:
    "https://docs.google.com/forms/d/e/1FAIpQLSeNa7aHtHrNTHjleij5s7zqhDZyFeflZMDo2rX7gcws6OEz8Q/viewform?usp=dialog",
  isRegistered: false,
  createdAt: "2026-12-17T05:00:00.000Z",
  updatedAt: "2026-12-17T05:00:00.000Z",
};

function formatDisplayDate(dateStr: string): string {
  const d = new Date(dateStr);
  if (Number.isNaN(d.getTime())) return dateStr;
  return d.toLocaleDateString("en-US", { day: "numeric", month: "long", year: "numeric" });
}

// An event stays visible until its scheduled end time (or end of its event day)
function getEventEndTime(event: Event): number {
  if (event.id === FEATURED_UPCOMING_EVENT.id) {
    return FEATURED_EVENT_END_MS;
  }
  const d = new Date(event.date);
  if (Number.isNaN(d.getTime())) return 0;
  return new Date(d.getFullYear(), d.getMonth(), d.getDate() + 1).getTime();
}

function daysRemaining(dateStr: string): number {
  const diff = new Date(dateStr).getTime() - Date.now();
  return Math.max(0, Math.ceil(diff / (1000 * 60 * 60 * 24)));
}

export function UpcomingEventHighlight() {
  const [event, setEvent] = useState<Event | null>(null);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    let active = true;
    const now = Date.now();
    const fallback = FEATURED_EVENT_END_MS > now ? FEATURED_UPCOMING_EVENT : null;

    (async () => {
      try {
        const events = await api.events.getEvents(undefined, 50);
        if (!active) return;

        const apiUpcoming = Array.isArray(events)
          ? events
              .filter((e) => getEventEndTime(e) > Date.now())
              .sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime())
          : [];

        setEvent(apiUpcoming[0] ?? fallback);
      } catch (err) {
        console.error("Failed to load upcoming event:", err);
        if (active) setEvent(fallback);
      } finally {
        if (active) setReady(true);
      }
    })();

    return () => {
      active = false;
    };
  }, []);

  // Nothing to promote (or past events filtered out) — section auto-removes
  if (!ready || !event || getEventEndTime(event) <= Date.now()) return null;

  const banner = event.eventImages?.[0] ?? event.imageUrl;
  const days = daysRemaining(event.date);

  return (
    <section className="w-full py-8 md:py-10">
      <div className="container mx-auto px-6">
        <div className="overflow-hidden rounded-2xl border border-gray-200 shadow-lg bg-white">
          <div className="grid md:grid-cols-[420px_1fr] lg:grid-cols-[480px_1fr] items-stretch">
            {/* Event image */}
            {banner && (
              <div className="relative aspect-2/1 md:aspect-auto md:min-h-[240px] bg-linear-to-br from-blue-50 via-white to-blue-50 border-b md:border-b-0 md:border-r border-gray-100">
                <Image
                  src={banner}
                  alt={event.title}
                  fill
                  sizes="(max-width: 768px) 100vw, 480px"
                  className="object-contain p-2"
                />
              </div>
            )}

            {/* Details */}
            <div className="p-5 md:p-7">
              <div className="flex flex-wrap items-center gap-2 mb-3">
                <span className="inline-flex items-center bg-blue-600 text-white text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wide">
                  Upcoming Event
                </span>
                {days > 0 ? (
                  <span className="inline-flex items-center bg-blue-50 text-blue-700 text-xs font-semibold px-3 py-1 rounded-full">
                    {days} {days === 1 ? "day" : "days"} to go
                  </span>
                ) : (
                  <span className="inline-flex items-center bg-rose-50 text-rose-600 text-xs font-semibold px-3 py-1 rounded-full">
                    Happening Today
                  </span>
                )}
              </div>

              <h2 className="text-xl md:text-2xl lg:text-3xl font-bold leading-snug mb-3 text-gray-900">
                {event.title}
              </h2>

              <div className="flex flex-col sm:flex-row sm:flex-wrap gap-x-6 gap-y-2 text-sm md:text-base text-gray-600 mb-5">
                <span className="inline-flex items-center gap-2">
                  <Calendar className="h-4 w-4 shrink-0 text-blue-600" />
                  {formatDisplayDate(event.date)}
                </span>
                {event.time && (
                  <span className="inline-flex items-center gap-2">
                    <Clock className="h-4 w-4 shrink-0 text-blue-600" />
                    {event.time}
                  </span>
                )}
                {event.location && (
                  <span className="inline-flex items-center gap-2">
                    <MapPin className="h-4 w-4 shrink-0 text-blue-600" />
                    {event.location}
                  </span>
                )}
              </div>

              {(event.registrationUrl || event.slug) && (
                <div className="flex flex-wrap items-center gap-3">
                  {event.registrationUrl && (
                    <a
                      href={event.registrationUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-5 py-2.5 bg-blue-600 text-white rounded-lg font-bold text-sm hover:bg-blue-700 transition-colors shadow-sm cursor-pointer"
                    >
                      Register Now
                      <ExternalLink className="h-4 w-4" />
                    </a>
                  )}
                  {event.slug && (
                    <Link
                      href={`/events/${event.slug}`}
                      className="inline-flex items-center gap-2 px-5 py-2.5 border border-blue-600 text-blue-600 rounded-lg font-bold text-sm hover:bg-blue-50 transition-colors cursor-pointer"
                    >
                      View Details
                      <ArrowRight className="h-4 w-4" />
                    </Link>
                  )}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
