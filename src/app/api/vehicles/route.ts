import { NextResponse } from 'next/server';
import fs from 'fs/promises';
import path from 'path';

const dataFilePath = path.join(process.cwd(), 'src', 'data', 'vehicles.json');

export async function GET() {
  try {
    const data = await fs.readFile(dataFilePath, 'utf8');
    return NextResponse.json(JSON.parse(data));
  } catch (error) {
    console.error('Error reading vehicles:', error);
    return NextResponse.json({ error: 'Failed to fetch vehicles' }, { status: 500 });
  }
}

export async function POST(request: Request) {
  try {
    const newVehicle = await request.json();
    const data = await fs.readFile(dataFilePath, 'utf8');
    const vehicles = JSON.parse(data);
    
    // Add the new vehicle
    vehicles.push(newVehicle);
    
    // Save back to file
    await fs.writeFile(dataFilePath, JSON.stringify(vehicles, null, 2));
    
    return NextResponse.json({ success: true, vehicle: newVehicle });
  } catch (error) {
    console.error('Error adding vehicle:', error);
    return NextResponse.json({ error: 'Failed to add vehicle' }, { status: 500 });
  }
}

export async function DELETE(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const id = searchParams.get('id');
    
    if (!id) {
      return NextResponse.json({ error: 'Vehicle ID is required' }, { status: 400 });
    }
    
    const data = await fs.readFile(dataFilePath, 'utf8');
    let vehicles = JSON.parse(data);
    
    // Filter out the vehicle to delete
    vehicles = vehicles.filter((v: any) => v.id !== id);
    
    // Save back to file
    await fs.writeFile(dataFilePath, JSON.stringify(vehicles, null, 2));
    
    return NextResponse.json({ success: true });
  } catch (error) {
    console.error('Error deleting vehicle:', error);
    return NextResponse.json({ error: 'Failed to delete vehicle' }, { status: 500 });
  }
}

export async function PUT(request: Request) {
  try {
    const updatedVehicle = await request.json();
    const data = await fs.readFile(dataFilePath, 'utf8');
    let vehicles = JSON.parse(data);
    
    // Find and update the vehicle
    const index = vehicles.findIndex((v: any) => v.id === updatedVehicle.id);
    if (index === -1) {
      return NextResponse.json({ error: 'Vehicle not found' }, { status: 404 });
    }
    
    vehicles[index] = { ...vehicles[index], ...updatedVehicle };
    
    // Save back to file
    await fs.writeFile(dataFilePath, JSON.stringify(vehicles, null, 2));
    
    return NextResponse.json({ success: true, vehicle: vehicles[index] });
  } catch (error) {
    console.error('Error updating vehicle:', error);
    return NextResponse.json({ error: 'Failed to update vehicle' }, { status: 500 });
  }
}
