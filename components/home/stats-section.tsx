"use client";

import { useEffect, useState } from "react";
import { Building2, Users, MapPin, Award } from "lucide-react";

const stats = [
  {
    name: "Properties Listed",
    value: 8700,
    suffix: "+",
    icon: Building2,
    description: "Active listings across all categories",
  },
  {
    name: "Happy Customers", 
    value: 25000,
    suffix: "+",
    icon: Users,
    description: "Successful bookings and transactions",
  },
  {
    name: "Cities Covered",
    value: 15,
    suffix: "",
    icon: MapPin,
    description: "Major cities across Cameroon",
  },
  {
    name: "Years Experience",
    value: 5,
    suffix: "+", 
    icon: Award,
    description: "Trusted expertise in property services",
  },
];

function AnimatedCounter({ value, duration = 2000 }: { value: number; duration?: number }) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    let startTime: number;
    let animationFrame: number;

    const updateCount = (timestamp: number) => {
      if (!startTime) startTime = timestamp;
      const progress = Math.min((timestamp - startTime) / duration, 1);
      
      setCount(Math.floor(progress * value));
      
      if (progress < 1) {
        animationFrame = requestAnimationFrame(updateCount);
      }
    };

    animationFrame = requestAnimationFrame(updateCount);
    
    return () => {
      if (animationFrame) {
        cancelAnimationFrame(animationFrame);
      }
    };
  }, [value, duration]);

  return <span>{count.toLocaleString()}</span>;
}

export function StatsSection() {
  return (
    <section className="py-16 sm:py-24 bg-gradient-to-br from-brand-purple via-brand-pink to-brand-yellow">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
            Trusted by Thousands
          </h2>
          <p className="mt-4 text-lg leading-8 text-white/90">
            Our platform connects property owners with customers across Cameroon, 
            creating successful transactions every day.
          </p>
        </div>

        <div className="mx-auto mt-16 grid max-w-2xl grid-cols-1 gap-8 sm:mt-20 sm:grid-cols-2 lg:mx-0 lg:max-w-none lg:grid-cols-4">
          {stats.map((stat) => {
            const Icon = stat.icon;
            return (
              <div key={stat.name} className="flex flex-col items-center text-center">
                <div className="flex h-16 w-16 items-center justify-center rounded-full bg-white/20 backdrop-blur-sm mb-4">
                  <Icon className="h-8 w-8 text-white" />
                </div>
                <div className="text-4xl font-bold text-white sm:text-5xl">
                  <AnimatedCounter value={stat.value} />
                  {stat.suffix}
                </div>
                <div className="mt-2 text-xl font-semibold text-white">
                  {stat.name}
                </div>
                <div className="mt-2 text-sm text-white/80 max-w-xs">
                  {stat.description}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}