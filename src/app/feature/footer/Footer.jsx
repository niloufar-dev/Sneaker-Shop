import { Button } from "@/components/ui/button";
import { FaInstagram, FaYoutube, FaTiktok, FaPinterestP } from "react-icons/fa";
import Newsletter from "./NewsLetter";
import Link from "next/link";

const benefits = [
  ["Free shipping over $75", "Standard, 2 to 5 working days"],
  ["60-day returns", "Worn or not, on us"],
  ["Free size swaps", "Free both ways, sent the same day"],
  ["Resole your Court 78", "$45, back in about two weeks"],
];

const sections = [
  { title: "SHOP", links: ["All shoes", "Everyday", "Running", "Trail", "Kids"] },
  { title: "HELP", links: ["Find your size", "Shipping", "Returns", "Care"] },
  { title: "COMPANY", links: ["Our factories", "Resole a Court 78", "Contact"] },
];

const socials = [
  [FaInstagram, "Instagram"],
  [FaYoutube, "YouTube"],
  [FaTiktok, "TikTok"],
  [FaPinterestP, "Pinterest"],
];

export default function Footer() {
  return (
    <footer className="bg-[#101010] px-5 text-white md:px-10">
      
      <div className="grid grid-cols-2 border-b border-white/10 lg:grid-cols-4">
        {benefits.map(([title, description], index) => (
          <div
            key={title}
            className={`flex gap-3 border-white/10 py-5 lg:py-7 lg:pl-7 ${
              index % 2 === 1 ? "border-l pl-4" : "pr-4"
            } ${index < 2 ? "border-b lg:border-b-0" : ""} ${
              index !== 0 ? "lg:border-l" : ""
            }`}
          >
            <span className="mt-1.5 size-1.5 shrink-0 rounded-full bg-[#ff4939]" />
            <div>
              <h4 className="text-sm font-semibold">{title}</h4>
              <p className="mt-1.5 text-xs text-white/50 lg:mt-2">{description}</p>
            </div>
          </div>
        ))}
      </div>

    
      <div className="grid grid-cols-2 gap-x-6 gap-y-10 py-10 sm:grid-cols-3 lg:grid-cols-[1.4fr_0.9fr_0.9fr_0.9fr_1.5fr] lg:gap-10 lg:py-14">
      
        <div className="col-span-2 sm:col-span-3 lg:col-span-1">
          <h2 className="text-2xl font-bold">
            amble<span className="text-[#ff4939]">.</span>
          </h2>

          <p className="mt-4 max-w-64 text-sm leading-relaxed text-white/60">
            Everyday sneakers, runners and trail shoes, made in Elche, Spain.
          </p>

          <div className="mt-5 space-y-3 text-sm text-white/80">
            <p>(503) 555-0148</p>
            <p>hello@amblefootwear.com</p>
            <p className="text-xs text-white/40">Mon to Fri, 8 to 6 PT</p>
          </div>

          <div className="mt-5 flex gap-2">
            {socials.map(([Icon, label]) => (
              <Button
                key={label}
                variant="outline"
                size="icon"
                aria-label={label}
                className="size-10 rounded-full border-white/15 bg-transparent text-white hover:bg-white hover:text-black"
              >
                <Icon size={17} />
              </Button>
            ))}
          </div>
        </div>

        
        {sections.map((section) => (
          <div key={section.title}>
            <h4 className="mb-4 text-xs text-white/40 lg:mb-5">{section.title}</h4>
            <ul className="space-y-3">
              {section.links.map((link) => (
                <li key={link}>
                  <Link
                    href="#"
                    className="text-sm text-white/80 transition-colors hover:text-[#ff4939]"
                  >
                    {link}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}

        {/* خبرنامه */}
        <div className="col-span-2 sm:col-span-3 lg:col-span-1">
          <Newsletter />
        </div>
      </div>

    
      <div className="flex flex-col justify-between gap-6 border-t border-white/10 py-6 lg:flex-row">
        <div>
          <p className="text-xs text-white/40">
            © 2026 Amble Footwear Co. Designed in Portland. Made in Elche, Spain.
          </p>
          <div className="mt-4 flex flex-wrap gap-x-5 gap-y-2 text-xs text-white/40">
            <a href="#">Privacy</a>
            <a href="#">Terms</a>
            <a href="#">United States (USD $)</a>
          </div>
        </div>

        <div className="flex items-center flex-wrap gap-2">
          {["Visa", "Mastercard", "Amex", "Apple Pay"].map((item) => (
            <span
              key={item}
              className="rounded-md border border-white/15 px-3 py-1.5 text-xs text-white/60"
            >
              {item}
            </span>
          ))}
        </div>
      </div>
    </footer>
  );
}