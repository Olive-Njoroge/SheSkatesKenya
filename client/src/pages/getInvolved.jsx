
import {
  Users,
  Handshake,
  ArrowUpRight,
  Sparkles,
} from "lucide-react";

const joinForm =
  "https://docs.google.com/forms/d/e/1FAIpQLSfXJsdXVAkY5qP7RBvUznfSZd5kJvmAeWPrYYaWTeeL5XwKpQ/viewform";

const partnershipMessage = `Hello She Skates Kenya!

I'm interested in exploring a partnership with She Skates Kenya.

My name / organisation:
What I'd like to collaborate on:
How I envision contributing:

I'd love to discuss possible opportunities to work together.

Thank you!`;

const whatsappLink = `https://wa.me/254701030244?text=${encodeURIComponent(
  partnershipMessage
)}`;

const opportunities = [
  {
    number: "01",
    tag: "GIRLS & YOUNG WOMEN",
    title: "Join the community.",
    description:
      "Find your people, discover skateboarding and grow alongside a community that supports you.",
    action: "Join She Skates",
    href: joinForm,
    icon: Users,
    accent: "#CDB5E5",
  },
  {
    number: "02",
    tag: "ORGANISATIONS & BRANDS",
    title: "Let's collaborate.",
    description:
      "Have an idea or opportunity? Let's work together to create meaningful change through skateboarding.",
    action: "Talk to our team",
    href: whatsappLink,
    icon: Handshake,
    accent: "#F4D323",
  },
];

function OpportunityCard({ item }) {
  const Icon = item.icon;

  return (
    <a
      href={item.href}
      target="_blank"
      rel="noopener noreferrer"
      className="group relative flex min-h-[245px] flex-col overflow-hidden rounded-2xl border border-[#351653]/10 bg-white p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl sm:p-7"
    >
      {/* TOP ACCENT */}
      <div
        className="absolute left-0 top-0 h-1.5 w-full"
        style={{ backgroundColor: item.accent }}
      />

      <div className="flex items-center justify-between">
        <span className="text-[11px] font-black tracking-[0.2em] text-[#5B2A86]/60">
          {item.number} / 02
        </span>

        <div
          className="flex h-11 w-11 items-center justify-center rounded-xl text-[#351653]"
          style={{ backgroundColor: item.accent }}
        >
          <Icon size={22} strokeWidth={1.8} />
        </div>
      </div>

      <div className="mt-6">
        <p className="mb-2 text-[10px] font-black tracking-[0.18em] text-[#5B2A86]">
          {item.tag}
        </p>

        <h3 className="text-2xl font-black leading-tight tracking-tight text-[#351653] sm:text-[28px]">
          {item.title}
        </h3>

        <p className="mt-3 max-w-md text-sm leading-6 text-gray-600">
          {item.description}
        </p>
      </div>

      <div className="mt-auto flex items-center justify-between border-t border-[#351653]/10 pt-5 mt-6">
        <span className="text-sm font-bold text-[#5B2A86] transition-colors group-hover:text-[#351653]">
          {item.action}
        </span>

        <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[#351653] text-white transition-all duration-300 group-hover:rotate-45 group-hover:bg-[#5B2A86]">
          <ArrowUpRight size={18} />
        </span>
      </div>
    </a>
  );
}

export default function GetInvolved() {
  return (
    <section
      id="get-involved"
      className="bg-[#F4D323] px-5 py-14 sm:px-8 md:py-16"
    >
      <div className="mx-auto max-w-6xl">

        {/* SECTION INTRO */}
        <div className="mb-8 flex flex-col justify-between gap-4 md:mb-9 md:flex-row md:items-end">
          <div>
            <div className="mb-3 flex items-center gap-2">
              <Sparkles size={15} className="text-[#5B2A86]" />

              <p className="text-[11px] font-black uppercase tracking-[0.22em] text-[#5B2A86]">
                Get Involved
              </p>
            </div>

            <h2 className="max-w-xl text-4xl font-black uppercase leading-[0.95] tracking-tight text-[#351653] sm:text-5xl">
              There's a place
              <span className="block text-[#5B2A86]">
                for you here.
              </span>
            </h2>
          </div>

          <p className="max-w-sm text-sm leading-6 text-[#351653]/75 md:pb-1">
            Two ways to connect, contribute and become part of the
            She Skates Kenya movement.
          </p>
        </div>

        {/* OPPORTUNITY CARDS */}
        <div className="grid gap-5 md:grid-cols-2">
          {opportunities.map((item) => (
            <OpportunityCard key={item.number} item={item} />
          ))}
        </div>

        {/* SMALL FOOTER */}
        <div className="mt-7 flex flex-wrap items-center justify-between gap-2 border-t border-[#351653]/20 pt-4">
          <p className="text-xs font-semibold text-[#351653]/70">
            Come as you are. Be part of the movement.
          </p>

          <span className="text-[10px] font-black uppercase tracking-[0.2em] text-[#351653]">
            SHE SKATES KENYA
          </span>
        </div>
      </div>
    </section>
  );
}
