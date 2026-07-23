// src/app/fleet/[slug]/page.tsx
import { notFound } from "next/navigation";
import { getVehicleBySlug } from "@/data/vehicles";
import VehicleDetailClient from "@/components/vehicle/vehicle-detail-client";

type Params = Promise<{ slug: string }>;

export async function generateMetadata({ params }: { params: Params }) {
  const { slug } = await params;
  const vehicle = getVehicleBySlug(slug);
  
  if (!vehicle) {
    return { title: 'Vehicle Not Found' };
  }
  
  return {
    title: `${vehicle.brand} ${vehicle.name} | Wheeligo`,
    description: `Rent the ${vehicle.name}, a premium ${vehicle.brand} category. Starting from ₹${vehicle.pricing.perDay}/day.`,
  };
}

export default async function VehicleDetailPage({ params }: { params: Params }) {
  const { slug } = await params;
  const vehicle = getVehicleBySlug(slug);
  
  if (!vehicle) {
    notFound();
  }
  
  return <VehicleDetailClient vehicle={vehicle} />;
}
