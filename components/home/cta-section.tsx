import Link from "next/link";
import { Button } from "@/components/ui/button";
import { CirclePlus as PlusCircle, Search } from "lucide-react";

export function CTASection() {
  return (
    <section className="py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="mx-auto max-w-4xl">
          <div className="relative isolate overflow-hidden bg-gradient-to-br from-brand-purple via-brand-pink to-brand-yellow px-6 py-16 text-center shadow-2xl sm:rounded-3xl sm:px-16">
            <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
              Ready to Find Your Perfect Property?
            </h2>
            <p className="mx-auto mt-6 max-w-xl text-lg leading-8 text-white/90">
              Join thousands of satisfied customers who found their dream properties through our platform. 
              Start your journey today.
            </p>
            <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row sm:gap-6">
              <Button 
                asChild 
                size="lg" 
                className="bg-white text-brand-purple hover:bg-gray-100 font-bold min-w-[200px]"
              >
                <Link href="/search">
                  <Search className="mr-2 h-5 w-5" />
                  Browse Properties
                </Link>
              </Button>
              <Button 
                asChild 
                size="lg" 
                variant="outline" 
                className="border-white text-white hover:bg-white hover:text-brand-purple font-bold min-w-[200px]"
              >
                <Link href="/dashboard/owner/properties/new">
                  <PlusCircle className="mr-2 h-5 w-5" />
                  List Your Property
                </Link>
              </Button>
            </div>
            
            {/* Background decoration */}
            <svg
              viewBox="0 0 1024 1024"
              className="absolute left-1/2 top-1/2 -z-10 h-[64rem] w-[64rem] -translate-x-1/2 -translate-y-1/2 [mask-image:radial-gradient(closest-side,white,transparent)]"
              aria-hidden="true"
            >
              <circle cx={512} cy={512} r={512} fill="url(#827591b1-ce8c-4110-b064-7cb85a0b1217)" fillOpacity="0.7" />
              <defs>
                <radialGradient id="827591b1-ce8c-4110-b064-7cb85a0b1217">
                  <stop stopColor="#FFB43B" />
                  <stop offset={1} stopColor="#390058" />
                </radialGradient>
              </defs>
            </svg>
          </div>
        </div>
      </div>
    </section>
  );
}