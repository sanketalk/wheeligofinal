"use client";

import { useState, useEffect, useRef } from "react";
import { Vehicle, VehicleCategory } from "@/data/vehicles";
import { Plus, Trash2, Edit2, Loader2, Car, Upload } from "lucide-react";
import { formatPrice } from "@/data/vehicles";

export default function AdminClient() {
  const [vehicles, setVehicles] = useState<Vehicle[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingVehicle, setEditingVehicle] = useState<Vehicle | null>(null);
  const [isDeleting, setIsDeleting] = useState<string | null>(null);

  useEffect(() => {
    fetchVehicles();
  }, []);

  const fetchVehicles = async () => {
    try {
      const res = await fetch("/api/vehicles");
      if (!res.ok) throw new Error("Failed to fetch vehicles");
      const data = await res.json();
      setVehicles(data);
    } catch (error) {
      console.error(error);
      alert("Failed to load vehicles");
    } finally {
      setIsLoading(false);
    }
  };

  const handleDelete = async (id: string) => {
    if (!window.confirm("Are you sure you want to delete this vehicle?")) return;
    
    setIsDeleting(id);
    try {
      const res = await fetch(`/api/vehicles?id=${id}`, { method: "DELETE" });
      if (!res.ok) throw new Error("Failed to delete vehicle");
      
      setVehicles(vehicles.filter((v) => v.id !== id));
    } catch (error) {
      console.error(error);
      alert("Failed to delete vehicle");
    } finally {
      setIsDeleting(null);
    }
  };

  const handleEdit = (vehicle: Vehicle) => {
    setEditingVehicle(vehicle);
    setIsFormOpen(true);
  };

  const handleAdd = () => {
    setEditingVehicle(null);
    setIsFormOpen(true);
  };

  if (isLoading) {
    return (
      <div className="flex items-center justify-center h-64">
        <Loader2 className="w-8 h-8 animate-spin text-blue-500" />
      </div>
    );
  }

  return (
    <div className="space-y-8">
      {/* Action Bar */}
      <div className="flex justify-end">
        <button
          onClick={() => isFormOpen ? setIsFormOpen(false) : handleAdd()}
          className="flex items-center gap-2 bg-blue-600 hover:bg-blue-500 text-white px-4 py-2 rounded-xl transition-colors"
        >
          <Plus size={18} className={isFormOpen ? "rotate-45 transition-transform" : "transition-transform"} />
          {isFormOpen ? "Cancel" : "Add New Vehicle"}
        </button>
      </div>

      {/* Form */}
      {isFormOpen && (
        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6">
          <h2 className="text-xl font-bold mb-4">
            {editingVehicle ? "Edit Vehicle" : "Add New Vehicle"}
          </h2>
          <VehicleForm 
            initialData={editingVehicle}
            onSuccess={() => {
              setIsFormOpen(false);
              fetchVehicles();
            }} 
          />
        </div>
      )}

      {/* Vehicles Table */}
      <div className="bg-slate-900 border border-slate-800 rounded-2xl overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead className="bg-slate-800/50 text-slate-400 text-sm">
              <tr>
                <th className="p-4 font-medium">Vehicle</th>
                <th className="p-4 font-medium">Category</th>
                <th className="p-4 font-medium">Price/Day</th>
                <th className="p-4 font-medium text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800/50">
              {vehicles.map((vehicle) => (
                <tr key={vehicle.id} className="hover:bg-white/5 transition-colors">
                  <td className="p-4">
                    <div className="flex items-center gap-3">
                      <div className="w-12 h-12 bg-slate-800 rounded-lg flex items-center justify-center shrink-0">
                        {vehicle.images?.[0] ? (
                          <img src={vehicle.images[0]} alt={vehicle.name} className="w-full h-full object-cover rounded-lg" />
                        ) : (
                          <Car className="text-slate-500" size={24} />
                        )}
                      </div>
                      <div>
                        <div className="font-semibold text-white flex items-center gap-2">
                          {vehicle.name}
                          {vehicle.isPopular && (
                            <span className="px-2 py-0.5 bg-amber-500/10 text-amber-500 border border-amber-500/20 text-[10px] uppercase rounded-full font-bold">Featured</span>
                          )}
                        </div>
                        <div className="text-xs text-slate-400">{vehicle.brand} • {vehicle.specs.fuelType}</div>
                      </div>
                    </div>
                  </td>
                  <td className="p-4 text-slate-300 capitalize">
                    {vehicle.category}
                  </td>
                  <td className="p-4 font-medium text-blue-400">
                    {formatPrice(vehicle.pricing.perDay)}
                  </td>
                  <td className="p-4">
                    <div className="flex justify-end gap-2">
                      <button
                        onClick={() => handleEdit(vehicle)}
                        className="p-2 text-blue-400 hover:bg-blue-400/10 rounded-lg transition-colors"
                      >
                        <Edit2 className="w-4 h-4" />
                      </button>
                      <button
                        onClick={() => handleDelete(vehicle.id)}
                        disabled={isDeleting === vehicle.id}
                        className="p-2 text-red-400 hover:bg-red-400/10 rounded-lg transition-colors disabled:opacity-50"
                      >
                        {isDeleting === vehicle.id ? (
                          <Loader2 className="w-4 h-4 animate-spin" />
                        ) : (
                          <Trash2 className="w-4 h-4" />
                        )}
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
              {vehicles.length === 0 && (
                <tr>
                  <td colSpan={4} className="p-8 text-center text-slate-400">
                    No vehicles found in the fleet.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

function VehicleForm({ initialData, onSuccess }: { initialData: Vehicle | null, onSuccess: () => void }) {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [imagePreview, setImagePreview] = useState<string | null>(initialData?.images?.[0] || null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const url = URL.createObjectURL(file);
      setImagePreview(url);
    }
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      const formData = new FormData(e.currentTarget);
      
      // Handle image upload first if a new file is selected
      let finalImageUrl = initialData?.images?.[0] || "";
      const imageFile = formData.get("image") as File;
      
      if (imageFile && imageFile.size > 0) {
        const uploadData = new FormData();
        uploadData.append("image", imageFile);
        
        const uploadRes = await fetch("/api/upload", {
          method: "POST",
          body: uploadData,
        });
        
        if (!uploadRes.ok) throw new Error("Image upload failed");
        const { url } = await uploadRes.json();
        finalImageUrl = url;
      }

      // Prepare vehicle data
      const vehicleData: Partial<Vehicle> = {
        id: initialData?.id || `v${Date.now()}`,
        slug: initialData?.slug || (formData.get("name") as string).toLowerCase().replace(/[^a-z0-9]+/g, '-'),
        name: formData.get("name") as string,
        brand: formData.get("brand") as string,
        category: formData.get("category") as VehicleCategory,
        tagline: initialData?.tagline || "A great vehicle",
        description: formData.get("description") as string,
        images: finalImageUrl ? [finalImageUrl, ...(initialData?.images?.slice(1) || [])] : (initialData?.images || []),
        specs: {
          ...initialData?.specs,
          seatingCapacity: Number(formData.get("seatingCapacity")),
          transmission: formData.get("transmission") as any,
          fuelType: formData.get("fuelType") as any,
          airbags: Number(formData.get("airbags")),
          // Default fallbacks for new vehicles
          engineCapacity: initialData?.specs?.engineCapacity || "1.5L",
          power: initialData?.specs?.power || "100 BHP",
          mileage: initialData?.specs?.mileage || "15 km/l",
          bootSpace: initialData?.specs?.bootSpace || "400 L",
          groundClearance: initialData?.specs?.groundClearance || "170 mm",
          driveType: initialData?.specs?.driveType || "FWD",
        },
        features: initialData?.features || { safety: [], comfort: [], technology: [], exterior: [] },
        pricing: {
          ...initialData?.pricing,
          perDay: Number(formData.get("pricePerDay")),
          perWeek: Number(formData.get("pricePerDay")) * 6,
          perMonth: Number(formData.get("pricePerDay")) * 20,
          // Defaults
          securityDeposit: initialData?.pricing?.securityDeposit || 5000,
          excessKmCharge: initialData?.pricing?.excessKmCharge || 10,
          freeKmPerDay: initialData?.pricing?.freeKmPerDay || 250,
        },
        policies: initialData?.policies || {
          fuelPolicy: "Same-to-same fuel level",
          insuranceIncluded: true,
          insuranceDetails: "Basic included",
          cancellationPolicy: "Free up to 24h",
          lateFeePerHour: 300,
          minimumAge: 21,
          documentsRequired: ["License", "ID"],
        },
        rating: initialData?.rating || 5.0,
        reviewCount: initialData?.reviewCount || 0,
        isPopular: formData.get("isPopular") === "on",
        isNew: initialData ? initialData.isNew : true,
        year: initialData?.year || new Date().getFullYear(),
      };

      // Save vehicle
      const res = await fetch("/api/vehicles", {
        method: initialData ? "PUT" : "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(vehicleData),
      });

      if (!res.ok) throw new Error("Failed to save vehicle");
      
      onSuccess();
    } catch (error) {
      console.error(error);
      alert("An error occurred while saving the vehicle.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      
      {/* Image Upload Area */}
      <div className="flex flex-col md:flex-row gap-6">
        <div 
          className="w-full md:w-1/3 aspect-video md:aspect-square bg-slate-950 border border-slate-800 rounded-xl flex flex-col items-center justify-center relative overflow-hidden group cursor-pointer hover:border-slate-600 transition-colors"
          onClick={() => fileInputRef.current?.click()}
        >
          {imagePreview ? (
            <>
              <img src={imagePreview} alt="Preview" className="w-full h-full object-cover" />
              <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 flex items-center justify-center transition-opacity">
                <span className="text-white text-sm font-medium flex items-center gap-2"><Upload size={16}/> Change Image</span>
              </div>
            </>
          ) : (
            <div className="text-center text-slate-500">
              <Upload className="w-8 h-8 mx-auto mb-2 opacity-50" />
              <span className="text-sm font-medium">Click to upload image</span>
            </div>
          )}
          <input 
            ref={fileInputRef}
            type="file" 
            name="image" 
            accept="image/*" 
            className="hidden" 
            onChange={handleImageChange}
            required={!initialData} // Only required if adding a new car
          />
        </div>
        
        {/* Core Details */}
        <div className="w-full md:w-2/3 grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm text-slate-400 mb-1">Vehicle Name *</label>
            <input required defaultValue={initialData?.name} name="name" className="w-full bg-slate-950 border border-slate-800 rounded-lg p-2 text-white focus:ring-2 focus:ring-blue-500 focus:outline-none" placeholder="e.g. Hyundai Creta" />
          </div>
          <div>
            <label className="block text-sm text-slate-400 mb-1">Brand *</label>
            <input required defaultValue={initialData?.brand} name="brand" className="w-full bg-slate-950 border border-slate-800 rounded-lg p-2 text-white focus:ring-2 focus:ring-blue-500 focus:outline-none" placeholder="e.g. Hyundai" />
          </div>
          <div>
            <label className="block text-sm text-slate-400 mb-1">Category *</label>
            <select required defaultValue={initialData?.category || "suv"} name="category" className="w-full bg-slate-950 border border-slate-800 rounded-lg p-2 text-white focus:ring-2 focus:ring-blue-500 focus:outline-none">
              <option value="suv">SUV</option>
              <option value="sedan">Sedan</option>
              <option value="hatchback">Hatchback</option>
              <option value="luxury">Luxury</option>
              <option value="ev">EV</option>
            </select>
          </div>
          <div>
            <label className="block text-sm text-slate-400 mb-1">Price Per Day (₹) *</label>
            <input required defaultValue={initialData?.pricing.perDay} type="number" name="pricePerDay" className="w-full bg-slate-950 border border-slate-800 rounded-lg p-2 text-white focus:ring-2 focus:ring-blue-500 focus:outline-none" placeholder="e.g. 2500" />
          </div>
        </div>
      </div>

      {/* Specifications */}
      <div>
        <h3 className="text-lg font-semibold mb-3 border-b border-slate-800 pb-2">Specifications</h3>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <div>
            <label className="block text-sm text-slate-400 mb-1">Seats *</label>
            <input required defaultValue={initialData?.specs.seatingCapacity || 5} type="number" name="seatingCapacity" className="w-full bg-slate-950 border border-slate-800 rounded-lg p-2 text-white focus:ring-2 focus:ring-blue-500 focus:outline-none" />
          </div>
          <div>
            <label className="block text-sm text-slate-400 mb-1">Transmission *</label>
            <select required defaultValue={initialData?.specs.transmission || "Automatic"} name="transmission" className="w-full bg-slate-950 border border-slate-800 rounded-lg p-2 text-white focus:ring-2 focus:ring-blue-500 focus:outline-none">
              <option value="Automatic">Automatic</option>
              <option value="Manual">Manual</option>
              <option value="iMT">iMT</option>
            </select>
          </div>
          <div>
            <label className="block text-sm text-slate-400 mb-1">Fuel Type *</label>
            <select required defaultValue={initialData?.specs.fuelType || "Petrol"} name="fuelType" className="w-full bg-slate-950 border border-slate-800 rounded-lg p-2 text-white focus:ring-2 focus:ring-blue-500 focus:outline-none">
              <option value="Petrol">Petrol</option>
              <option value="Diesel">Diesel</option>
              <option value="Electric">Electric</option>
              <option value="Hybrid">Hybrid</option>
            </select>
          </div>
          <div>
            <label className="block text-sm text-slate-400 mb-1">Airbags *</label>
            <input required defaultValue={initialData?.specs.airbags || 2} type="number" name="airbags" className="w-full bg-slate-950 border border-slate-800 rounded-lg p-2 text-white focus:ring-2 focus:ring-blue-500 focus:outline-none" />
          </div>
        </div>
      </div>

      {/* Description */}
      <div>
        <label className="block text-sm text-slate-400 mb-1">Description *</label>
        <textarea 
          required 
          defaultValue={initialData?.description || ""} 
          name="description" 
          rows={3}
          className="w-full bg-slate-950 border border-slate-800 rounded-lg p-3 text-white focus:ring-2 focus:ring-blue-500 focus:outline-none resize-none" 
          placeholder="Detailed description of the vehicle..."
        />
      </div>

      {/* Featured Toggle */}
      <div className="flex items-center gap-4 bg-slate-950 border border-slate-800 p-4 rounded-xl">
        <input 
          type="checkbox" 
          id="isPopular" 
          name="isPopular" 
          defaultChecked={initialData?.isPopular} 
          className="w-5 h-5 rounded bg-slate-900 border-slate-700 text-blue-600 focus:ring-blue-500 focus:ring-offset-slate-950 cursor-pointer"
        />
        <div>
          <label htmlFor="isPopular" className="font-medium text-white cursor-pointer block">Show in Featured Fleet</label>
          <p className="text-xs text-slate-400 mt-0.5">Toggle to display this car on the homepage carousel.</p>
        </div>
      </div>
      
      <div className="flex justify-end pt-2">
        <button 
          type="submit" 
          disabled={isSubmitting}
          className="bg-emerald-600 hover:bg-emerald-500 text-white px-8 py-3 rounded-xl font-medium transition-colors disabled:opacity-50 flex items-center gap-2 shadow-lg shadow-emerald-500/20"
        >
          {isSubmitting && <Loader2 className="w-4 h-4 animate-spin" />}
          {initialData ? "Save Changes" : "Create Vehicle"}
        </button>
      </div>
    </form>
  );
}
