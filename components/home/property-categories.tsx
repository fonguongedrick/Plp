import Link from "next/link";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Building2, Chrome as Home, TreePine, ArrowRight } from "lucide-react";

const categories = [
  {
    name: "Hotels",
    description: "Luxury hotels and comfortable accommodations for your perfect stay",
    icon: Building2,
    href: "/search?type=hotel",
    gradient: "from-brand-purple to-brand-pink",
    stats: "2,500+ properties",
  },
  {
    name: "Houses",
    description: "Beautiful homes and apartments for rent or purchase",
    icon: Home,
    href: "/search?type=house", 
    gradient: "from-brand-pink to-brand-yellow",
    stats: "5,000+ properties",
  },
  {
    name: "Land",
    description: "Prime land opportunities for investment and development",
    icon: TreePine,
    href: "/search?type=land",
    gradient: "from-brand-yellow to-brand-purple",
    stats: "1,200+ plots",
  },
];

export function PropertyCategories() {
  return (
    <section className="py-16 sm:py-24 bg-gray-50 dark:bg-gray-900">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-3xl font-bold tracking-tight text-gray-900 dark:text-white sm:text-4xl">
            Explore Property Types
          </h2>
          <p className="mt-4 text-lg leading-8 text-gray-600 dark:text-gray-300">
            Whether you're looking for a vacation rental, your dream home, or investment land,
            we have the perfect property waiting for you.
          </p>
        </div>
        
        <div className="mx-auto mt-16 grid max-w-2xl grid-cols-1 gap-8 sm:mt-20 lg:mx-0 lg:max-w-none lg:grid-cols-3">
          {categories.map((category) => {
            const Icon = category.icon;
            return (
              <Card key={category.name} className="relative overflow-hidden hover-lift group">
                <div className={`absolute inset-0 bg-gradient-to-br ${category.gradient} opacity-5 group-hover:opacity-10 transition-opacity`} />
                <CardContent className="relative p-8">
                  <div className="flex items-center justify-between mb-6">
                    <div className={`flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br ${category.gradient}`}>
                      <Icon className="h-6 w-6 text-white" />
                    </div>
                    <span className="text-sm font-medium text-muted-foreground">
                      {category.stats}
                    </span>
                  </div>
                  
                  <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-3">
                    {category.name}
                  </h3>
                  <p className="text-gray-600 dark:text-gray-300 mb-6">
                    {category.description}
                  </p>
                  
                  <Button asChild variant="ghost" className="w-full justify-between group">
                    <Link href={category.href}>
                      Explore {category.name}
                      <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                    </Link>
                  </Button>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
}