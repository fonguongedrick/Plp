"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Heart, MapPin, Star, Bed, Bath, Maximize } from "lucide-react";
import { Property } from "@/lib/store/property-store";

// Mock data - in real app this would come from API
const featuredProperties: Property[] = [
  {
    id: "1",
    title: "Luxury Hilton Hotel Yaounde",
    description: "Premium hotel with world-class amenities in the heart of Cameroon's capital",
    type: "hotel",
    price: 150,
    currency: "USD",
    location: {
      address: "Avenue Kennedy",
      city: "Yaounde",
      country: "Cameroon",
      coordinates: [11.5174, 3.8480],
    },
    images: [
      "https://images.pexels.com/photos/164595/pexels-photo-164595.jpeg?auto=compress&cs=tinysrgb&w=800"
    ],
    amenities: ["WiFi", "Pool", "Gym", "Restaurant", "Spa"],
    specifications: {
      bedrooms: 1,
      bathrooms: 1,
      area: 45,
      areaUnit: "sqm",
    },
    availability: {
      available: true,
    },
    owner: {
      id: "owner1",
      name: "Hilton Hotels",
      verified: true,
    },
    rating: 4.8,
    reviews: 248,
    featured: true,
    createdAt: new Date(),
    updatedAt: new Date(),
  },
  {
    id: "2", 
    title: "Modern Villa Douala",
    description: "Stunning 4-bedroom villa with ocean views and modern amenities",
    type: "house",
    price: 2500,
    currency: "USD",
    location: {
      address: "Bonanjo District",
      city: "Douala",
      country: "Cameroon", 
      coordinates: [9.7089, 4.0511],
    },
    images: [
      "https://images.pexels.com/photos/1396132/pexels-photo-1396132.jpeg?auto=compress&cs=tinysrgb&w=800"
    ],
    amenities: ["Ocean View", "Garden", "Parking", "Security"],
    specifications: {
      bedrooms: 4,
      bathrooms: 3,
      area: 350,
      areaUnit: "sqm",
    },
    availability: {
      available: true,
    },
    owner: {
      id: "owner2",
      name: "Marie Nkomo",
      verified: true,
    },
    rating: 4.9,
    reviews: 67,
    featured: true,
    createdAt: new Date(),
    updatedAt: new Date(),
  },
  {
    id: "3",
    title: "Prime Commercial Land Bamenda",
    description: "Strategic location for development with all utilities available",
    type: "land",
    price: 50000,
    currency: "USD",
    location: {
      address: "Commercial Avenue",
      city: "Bamenda",
      country: "Cameroon",
      coordinates: [10.1632, 5.9631],
    },
    images: [
      "https://images.pexels.com/photos/1595108/pexels-photo-1595108.jpeg?auto=compress&cs=tinysrgb&w=800"
    ],
    amenities: ["Utilities", "Road Access", "Title Deed"],
    specifications: {
      area: 1000,
      areaUnit: "sqm",
    },
    availability: {
      available: true,
    },
    owner: {
      id: "owner3",
      name: "Paul Biya Jr.",
      verified: true,
    },
    rating: 4.7,
    reviews: 23,
    featured: true,
    createdAt: new Date(),
    updatedAt: new Date(),
  },
];

export function FeaturedProperties() {
  const [favorites, setFavorites] = useState<string[]>([]);

  const toggleFavorite = (propertyId: string) => {
    setFavorites(prev => 
      prev.includes(propertyId) 
        ? prev.filter(id => id !== propertyId)
        : [...prev, propertyId]
    );
  };

  const formatPrice = (price: number, currency: string, type: Property['type']) => {
    const formatter = new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: currency,
      maximumFractionDigits: 0,
    });

    const formattedPrice = formatter.format(price);
    
    if (type === 'hotel') return `${formattedPrice}/night`;
    if (type === 'house') return `${formattedPrice}/month`;
    return formattedPrice;
  };

  return (
    <section className="py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-3xl font-bold tracking-tight text-gray-900 dark:text-white sm:text-4xl">
            Featured Properties
          </h2>
          <p className="mt-4 text-lg leading-8 text-gray-600 dark:text-gray-300">
            Discover our hand-picked selection of premium properties across Cameroon
          </p>
        </div>

        <div className="mx-auto mt-16 grid max-w-2xl grid-cols-1 gap-8 sm:mt-20 lg:mx-0 lg:max-w-none lg:grid-cols-3">
          {featuredProperties.map((property) => (
            <Card key={property.id} className="overflow-hidden hover-lift group">
              <div className="relative">
                <Image
                  src={property.images[0]}
                  alt={property.title}
                  width={400}
                  height={250}
                  className="aspect-video w-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
                <div className="absolute top-4 left-4">
                  <Badge variant="secondary" className="bg-white/90 text-brand-purple font-medium">
                    {property.type.charAt(0).toUpperCase() + property.type.slice(1)}
                  </Badge>
                </div>
                <Button
                  variant="ghost"
                  size="sm"
                  className="absolute top-4 right-4 h-8 w-8 rounded-full bg-white/90 hover:bg-white"
                  onClick={(e) => {
                    e.preventDefault();
                    toggleFavorite(property.id);
                  }}
                >
                  <Heart
                    className={`h-4 w-4 ${
                      favorites.includes(property.id)
                        ? "fill-brand-pink text-brand-pink"
                        : "text-gray-600"
                    }`}
                  />
                </Button>
              </div>

              <CardContent className="p-6">
                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center gap-1">
                    <Star className="h-4 w-4 fill-brand-yellow text-brand-yellow" />
                    <span className="text-sm font-medium">{property.rating}</span>
                    <span className="text-sm text-gray-500">({property.reviews})</span>
                  </div>
                  {property.owner.verified && (
                    <Badge variant="outline" className="text-xs">
                      Verified
                    </Badge>
                  )}
                </div>

                <h3 className="font-bold text-lg mb-2 group-hover:text-brand-purple transition-colors">
                  <Link href={`/property/${property.id}`}>
                    {property.title}
                  </Link>
                </h3>

                <div className="flex items-center text-sm text-gray-500 mb-3">
                  <MapPin className="h-4 w-4 mr-1" />
                  {property.location.city}, {property.location.country}
                </div>

                <p className="text-sm text-gray-600 dark:text-gray-300 mb-4 line-clamp-2">
                  {property.description}
                </p>

                {/* Property specs */}
                <div className="flex items-center gap-4 mb-4 text-sm text-gray-500">
                  {property.specifications.bedrooms && (
                    <div className="flex items-center gap-1">
                      <Bed className="h-4 w-4" />
                      {property.specifications.bedrooms}
                    </div>
                  )}
                  {property.specifications.bathrooms && (
                    <div className="flex items-center gap-1">
                      <Bath className="h-4 w-4" />
                      {property.specifications.bathrooms}
                    </div>
                  )}
                  <div className="flex items-center gap-1">
                    <Maximize className="h-4 w-4" />
                    {property.specifications.area} {property.specifications.areaUnit}
                  </div>
                </div>

                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-2xl font-bold text-brand-purple">
                      {formatPrice(property.price, property.currency, property.type)}
                    </p>
                  </div>
                  <Button asChild size="sm" className="bg-brand-purple hover:bg-brand-purple/90">
                    <Link href={`/property/${property.id}`}>
                      View Details
                    </Link>
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="mt-16 text-center">
          <Button asChild size="lg" variant="outline" className="border-brand-purple text-brand-purple hover:bg-brand-purple hover:text-white">
            <Link href="/search">
              View All Properties
            </Link>
          </Button>
        </div>
      </div>
    </section>
  );
}