import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, ArrowDown } from "lucide-react";
import { AthleteGuide } from "./athlete-guide";

const eventUrl = "https://competitioncorner.net/events/23397";
const instagram = "https://www.instagram.com/thecanvasclassic/";
const logo = "/assets/canvas-classic-2027.png";
const socialImage = {
  url: "/assets/canvas-classic-2027-social.jpg",
  width: 1200,
  height: 630,
  alt: "Canvas Classic, July 9–11, 2027 in Caldwell, Idaho. Petar Arbov celebrates on the competition floor.",
};
const title = "Canvas Classic 2027 | July 9–11 in Caldwell, Idaho";
const description =
  "Compete at CrossFit Canvas in teams of two or four. Compare all 17 divisions, prices, competition days and athlete guidelines for the inaugural Canvas Classic.";

export const metadata: Metadata = {
  title,
  description,
  keywords: [
    "Canvas Classic",
    "CrossFit Canvas",
    "Caldwell",
    "Team competition",
  ],
  openGraph: { title, description, url: "/classic", images: [socialImage] },
  twitter: {
    card: "summary_large_image",
    title,
    description,
    images: [socialImage],
  },
};

function Register() {
  return (
    <a
      href={eventUrl}
      className="inline-flex items-center justify-center gap-3 bg-amber-400 px-6 py-4 text-sm font-bold uppercase tracking-wide text-black transition-colors hover:bg-white"
    >
      Register your team <ArrowUpRight size={20} aria-hidden />
    </a>
  );
}

export default function Classic() {
  return (
    <div className="min-h-screen selection:bg-amber-300 selection:text-black [&_p]:text-pretty [&_a]:underline-offset-4 bg-[#101010] text-[#faf8f2] [&_h2]:font-heading [&_h2]:text-5xl [&_h2]:leading-none md:[&_h2]:text-7xl">
      <header className="sticky top-0 z-20 bg-black">
        <nav
          aria-label="Canvas Classic"
          className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-5 px-5 text-sm font-bold uppercase tracking-wide"
        >
          <Link
            href="/"
            className="mr-auto font-heading text-2xl tracking-wide"
          >
            CrossFit Canvas
          </Link>
          <a className="hidden hover:text-amber-400 sm:block" href="#divisions">
            Divisions
          </a>
          <a
            className="hidden hover:text-amber-400 sm:block"
            href="#guidelines"
          >
            Guidelines
          </a>
          <a className="hidden hover:text-amber-400 md:block" href="#venue">
            Venue
          </a>
          <a href="#registration" className="text-amber-400 hover:underline">
            Registration
          </a>
        </nav>
      </header>
      <main>
        <section className="bg-black">
          <div className="relative mx-auto max-w-6xl">
            <div className="relative h-[clamp(20rem,90vw,32rem)] md:absolute md:inset-y-0 md:right-0 md:h-auto md:w-1/2">
              {/* Photo from https://www.instagram.com/petar.arbov/p/Deu8HmylGPF/ */}
              <Image
                src="/assets/classic-petar-arbov.jpg"
                priority
                fill
                alt="Petar Arbov celebrating on the competition floor"
                sizes="(min-width: 768px) 50vw, 100vw"
                className="object-cover object-top"
              />
              <div className="absolute inset-0 bg-linear-to-t from-black via-transparent md:bg-linear-to-r md:from-black md:via-transparent" />
              <Image
                src={logo}
                width={144}
                height={144}
                alt=""
                className="absolute top-4 left-4 w-20 rounded-full sm:w-24 md:top-auto md:bottom-6 md:w-28"
              />
            </div>
            <div className="relative -mt-12 px-5 pb-12 md:mt-0 md:w-1/2 md:py-20">
              <h1 className="font-heading text-[clamp(5rem,12vw,9rem)] leading-[0.85] italic">
                Canvas <br />
                <span className="text-amber-400">Classic</span>
              </h1>
              <p className="mt-6 font-heading text-4xl sm:text-5xl">
                July 9–11, 2027
              </p>
              <p className="mb-7 text-base sm:text-lg">
                CrossFit Canvas, Caldwell, Idaho
              </p>
              <div className="flex flex-wrap items-center gap-x-6 gap-y-4">
                <Register />
                <a
                  href="#divisions"
                  className="inline-flex items-center gap-2 font-bold hover:text-amber-400"
                >
                  Find your division <ArrowDown size={18} aria-hidden />
                </a>
              </div>
            </div>
          </div>
        </section>
        <AthleteGuide />
        <section
          id="registration"
          className="mx-auto grid max-w-6xl scroll-mt-16 gap-10 px-5 py-16 md:grid-cols-2 md:py-24"
        >
          <div>
            <h2>Registration</h2>
            <p className="mb-6 mt-4 max-w-md">
              Check availability, review the event policies and sign up on
              Competition Corner.
            </p>
            <Register />
          </div>
          <div className="space-y-6 [&_h3]:font-heading [&_h3]:text-3xl [&_h3]:text-amber-400">
            <div>
              <h3>December 28–31, 2026</h3>
              <p>
                Early access for returning MWFC athletes. Look for the December
                27 email with your code. Missing yours?{" "}
                <a href={instagram} className="underline">
                  Message the organizers
                </a>
                .
              </p>
            </div>
            <div>
              <h3>January 1, 2027</h3>
              <p>All remaining spots open to the public.</p>
            </div>
            <div>
              <h3>June 12, 2027</h3>
              <p>
                Registration closes at 7 a.m. Caldwell time or when your
                division fills.
              </p>
            </div>
            <details className="border-y border-white/25 py-4">
              <summary className="cursor-pointer font-bold">
                Refunds, teammate changes and insurance
              </summary>
              <p className="mt-3">
                Entry fees are generally nonrefundable. Contact the organizers
                about teammate changes or transfers at least one month before
                the event. Optional registration insurance is available at
                checkout. Review the{" "}
                <a href={eventUrl} className="underline">
                  full policy on Competition Corner
                </a>{" "}
                before registering.
              </p>
            </details>
          </div>
        </section>
        <section
          id="venue"
          className="grid scroll-mt-16 bg-black md:grid-cols-2"
        >
          <div className="relative min-h-64">
            <Image
              src="/assets/canvas-gym-shot.png"
              sizes="(min-width: 768px) 50vw, 100vw"
              fill
              alt="The competition floor and pull-up rigs at CrossFit Canvas"
              className="object-cover"
            />
          </div>
          <div className="max-w-xl space-y-6 px-5 py-16 md:p-14">
            <h2>Back in the gym</h2>
            <p>
              After six years of the Mountain West Fitness Championship, we’re
              bringing competition home to our 12,000-square-foot gym in
              Caldwell for the first Canvas Classic.
            </p>
            <address className="not-italic">
              <strong>CrossFit Canvas</strong>
              <br />
              4611 Enterprise Way
              <br />
              Caldwell, ID 83605
            </address>
            <a
              className="inline-block font-bold text-amber-400 hover:underline"
              href="https://www.google.com/maps/dir/?api=1&destination=4611+Enterprise+Way+Caldwell+ID+83605"
            >
              Get directions{" "}
              <ArrowUpRight size={18} className="inline" aria-hidden />
            </a>
          </div>
        </section>
      </main>
      <footer className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-6 px-5 py-10">
        <p>
          For workouts, heat times and event updates, follow{" "}
          <a className="text-amber-400 underline" href={instagram}>
            @thecanvasclassic
          </a>
          .
        </p>
      </footer>
    </div>
  );
}
