import axios from "axios";

export type BookingPayload = {
  farmerName: string;
  phone: string;
  email?: string;
  village: string;
  taluk: string;
  district: string;
  farmAddress: string;
  cropType: string;
  farmArea: string;
  unit: "Acres" | "Cent" | "Hectare" | "Tank";
  tankMixRequired: "Yes" | "No";
  preferredDate: string;
  preferredTime: string;
  notes?: string;
  latitude?: string;
  longitude?: string;
  serviceType?: string;
};

export type BookingResponse = { success: boolean; bookingId?: string; message?: string };

const ENDPOINT = import.meta.env.VITE_APPS_SCRIPT_URL as string | undefined;

export async function submitBooking(data: BookingPayload): Promise<BookingResponse> {
  if (!ENDPOINT) {
    // Friendly fallback so the UI works before the Apps Script URL is configured.
    await new Promise((r) => setTimeout(r, 800));
    const bookingId = `VV-${Date.now().toString(36).toUpperCase()}`;
    console.warn("VITE_APPS_SCRIPT_URL not set. Returning mock booking:", bookingId, data);
    return { success: true, bookingId, message: "Mock (configure VITE_APPS_SCRIPT_URL)." };
  }

  // Use native fetch instead of Axios for better Google Apps Script CORS handling
  const res = await fetch(ENDPOINT, {
    method: "POST",
    body: JSON.stringify(data),
    headers: {
      "Content-Type": "text/plain;charset=utf-8",
    },
  });

  if (!res.ok) {
    throw new Error(`HTTP error! status: ${res.status}`);
  }

  const result = await res.json();
  return result;
}
