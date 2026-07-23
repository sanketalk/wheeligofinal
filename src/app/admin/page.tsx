import AdminClient from './AdminClient';
import { Vehicle } from '@/data/vehicles';

export const metadata = {
  title: 'Admin Dashboard | Wheeligo',
  description: 'Manage Wheeligo fleet cars',
};

async function getVehicles() {
  try {
    // In dev, we can hit our API or just read the JSON file directly server-side
    // But since it's a server component and we want the latest data, let's fetch it from our API.
    // However, fetch with full URL might be tricky during build, so let's just render the client component
    // and let it fetch the data on mount.
  } catch (error) {
    console.error(error);
  }
}

export default function AdminPage() {
  return (
    <div className="min-h-screen bg-slate-950 text-white pt-24 pb-20">
      <div className="container mx-auto px-4">
        <div className="flex justify-between items-center mb-8">
          <div>
            <h1 className="text-3xl font-bold">Admin Dashboard</h1>
            <p className="text-slate-400 mt-1">Manage your fleet inventory</p>
          </div>
        </div>
        
        <AdminClient />
      </div>
    </div>
  );
}
