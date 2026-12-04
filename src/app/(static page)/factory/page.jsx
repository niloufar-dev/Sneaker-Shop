import FactoriesHero from "@/app/feature/factory/component/FactoriesHero";
import FactoryStats from "@/app/feature/factory/component/FactoryStats";
import HowItsMade from "@/app/feature/factory/component/HowItsMade";
import MadeByFamily from "@/app/feature/factory/component/MadeByFamily";
import Built from "@/app/feature/factory/component/Built";
import Reveal from "@/app/feature/motion/Reveal";

export const metadata = { title: "Our factories" };

export default function FactoriesPage() {
  return (
    <main className="bg-[#f7f7f5]">
      <Reveal y={20}>
        <FactoriesHero />
      </Reveal>

      <Reveal y={40} amount={0.1}>
        <FactoryStats />
      </Reveal>

      <Reveal y={40} amount={0.1}>
        <HowItsMade />
      </Reveal>

      <Reveal y={40} amount={0.1}>
        <MadeByFamily />
      </Reveal>

      <Reveal y={40} amount={0.1}>
        <Built />
      </Reveal>
    </main>
  );
}