import FactoriesHero from "@/app/feature/factory/component/FactoriesHero";
import FactoryStats from "@/app/feature/factory/component/FactoryStats";
import HowItsMade from "@/app/feature/factory/component/HowItsMade";
import MadeByFamily from "@/app/feature/factory/component/MadeByFamily";
import Built from "@/app/feature/factory/component/Built";
import ProductSkeleton from "@/app/feature/products/component/Skeleton";

export const metadata = { title: "Our factories" };

export default function FactoriesPage() {
  return (
    <main className="bg-[#f7f7f5]">
      <FactoriesHero />
      <FactoryStats />
      <HowItsMade />
      <MadeByFamily />
      <Built />
    
    </main>
  );
}