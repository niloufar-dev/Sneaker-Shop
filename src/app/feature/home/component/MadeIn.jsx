import Image from "next/image";
import Link from "next/link";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { buttonVariants } from "@/components/ui/button";
import Reveal from "../../motion/Reveal";

const photos = [
  { src: "/stitching-room.avif", label: "The stitching room" },
  { src: "/resole.avif", label: "A Court 78 back for its new sole" },
];

const stats = [
  { value: "2", label: "family factories", text: "One cuts and stitches uppers, the other moulds soles and lasts every pair." },
  { value: "11 min", label: "between them", text: "Uppers cross town by van twice a day, so nothing sits waiting." },
  { value: "$45", label: "to resole a Court 78", text: "Send them back and the same room stitches on a new sole." },
];

export default function MadeIn() {
  return (
    <section className="px-4 py-16 lg:px-9">
      <Reveal className="mb-14 flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
        <h2 className="text-[clamp(2.5rem,4.5vw,4rem)] font-extrabold uppercase leading-[0.95] tracking-tight">
          Made in <br />
          <span className="text-[#a3a7aa]">Elche, Spain</span>
        </h2>
        <p className="max-w-md text-neutral-600">
          Elche has made shoes for a hundred years. Our two family-run factories
          sit eleven minutes apart and cut, stitch and last every pair we sell.
        </p>
      </Reveal>

      <Reveal delay={0.15} y={60}>
        <Card className="grid gap-2 rounded-[28px]! border-0 bg-white p-2 shadow-none ring-0 lg:grid-cols-[2fr_1fr_1fr]">
          {photos.map((photo) => (
            <div key={photo.src} className="relative h-72 overflow-hidden rounded-[20px] md:h-[470px]">
              <Image
                src={photo.src}
                alt={photo.label}
                fill
                sizes="(min-width: 1024px) 50vw, 100vw"
                className="object-cover"
              />
              <Badge className="absolute left-4 top-4 h-auto bg-white/80 px-3 py-1.5 text-neutral-900">
                {photo.label}
              </Badge>
            </div>
          ))}

          <div className="flex flex-col p-4 lg:px-6 lg:pt-8">
            {stats.map((stat, i) => (
              <div key={stat.label}>
                {i > 0 && <Separator className="my-4" />}
                <div className="flex items-baseline gap-3">
                  <span className="text-4xl font-semibold tracking-tight">{stat.value}</span>
                  <span className="text-sm font-medium underline underline-offset-4">{stat.label}</span>
                </div>
                <p className="mt-2 max-w-xs text-sm text-neutral-500">{stat.text}</p>
              </div>
            ))}

            <Link
              href="/factory"
              className={buttonVariants({
                className:
                  "mt-8 h-14 w-full justify-between! rounded-xl! bg-black! pl-6 pr-2 text-white hover:bg-[#f0492a]! lg:mt-auto",
              })}
            >
              Meet the factories
              <span className="rounded-full bg-white px-4 py-2 text-black">Elche, ES</span>
            </Link>
          </div>
        </Card>
      </Reveal>
    </section>
  );
}