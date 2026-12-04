"use client";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

export default function Newsletter() {
  const handleSubmit = (e) => {
    e.preventDefault();
  
  };

  return (
    <div>
      <h3 className="font-bold text-lg">
        BE THE FIRST TO KNOW
      </h3>

      <p className="text-sm text-white/60 mt-2 leading-relaxed">
        One email when a new colour lands, a day before
        everyone else. No more than twice a month.
      </p>

      <form
        onSubmit={handleSubmit}
        className="flex items-center bg-white rounded-full p-1 mt-4"
      >
        <Input
          type="email"
          placeholder="Email address"
          required
          className="border-0 shadow-none text-black focus-visible:ring-0"
        />

        <Button
          type="submit"
          className="rounded-full bg-[#101010] text-white hover:bg-[#ff4939] shrink-0"
        >
          Sign up
        </Button>
      </form>
    </div>
  );
}
