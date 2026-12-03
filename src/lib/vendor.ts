export type VendorPayload = {
  businessName: string;
  ownerName: string;
  phone: string;
  address?: string;
  licenseNo: string;
  idProofType?: "AADHAAR" | "PAN" | "VOTER_ID" | "OTHER";
  idProofNumber?: string;
  licenseDocument?: File;
  drones?: {
    model: string;
    uavId: string;
    capacityLiters?: number;
  }[];
  districtId?: string;
  blockId?: string;
  villageId?: string;
};

export type VendorResponse = {
  success: boolean;
  vendorId?: string;
  message?: string;
};

export type LocationHierarchy = {
  id: string;
  name: string;
  blocks: {
    id: string;
    name: string;
    villages: { id: string; name: string; pincode?: string }[];
  }[];
};

const API_BASE_URL =
  (import.meta.env.VITE_API_BASE_URL as string | undefined)?.replace(/\/$/, "") ??
  "https://vayal-vimani-api.onrender.com";

export async function getLocationHierarchy(): Promise<LocationHierarchy[]> {
  const response = await fetch(`${API_BASE_URL}/api/location/hierarchy`);
  if (!response.ok) {
    throw new Error(`Could not load locations (HTTP ${response.status}).`);
  }
  return response.json();
}

export async function submitVendor(data: VendorPayload): Promise<VendorResponse> {
  const phone = `+91${data.phone}`;
  const registration = {
    phone,
    name: data.ownerName.trim(),
    password: `${data.phone.slice(-4)}${data.ownerName.trim().slice(0, 4)}`,
    ...(data.districtId ? { districtId: data.districtId } : {}),
    ...(data.blockId ? { blockId: data.blockId } : {}),
    ...(data.villageId ? { villageId: data.villageId } : {}),
    vendorProfile: {
      businessName: data.businessName.trim(),
      ownerName: data.ownerName.trim(),
      phone,
      ...(data.address?.trim() ? { address: data.address.trim() } : {}),
    },
    ...(data.drones?.length
      ? {
          drones: data.drones.map((drone) => ({
            model: drone.model.trim(),
            uavId: drone.uavId.trim(),
            ...(drone.capacityLiters !== undefined ? { capacityLiters: drone.capacityLiters } : {}),
          })),
        }
      : {}),
    license: {
      droneLicenseNumber: data.licenseNo.trim(),
      ...(data.idProofType ? { idProofType: data.idProofType } : {}),
      ...(data.idProofNumber?.trim() ? { idProofNumber: data.idProofNumber.trim() } : {}),
    },
  };
  const body = new FormData();
  body.append("registration", JSON.stringify(registration));
  if (data.licenseDocument) {
    body.append("licenseDocument", data.licenseDocument);
  }

  const response = await fetch(`${API_BASE_URL}/api/users/vendor-registration`, {
    method: "POST",
    body,
  });

  const result = await response.json().catch(() => null);
  if (!response.ok) {
    const message =
      result?.message ??
      (Array.isArray(result?.message) ? result.message.join(", ") : null) ??
      `Registration failed (HTTP ${response.status}).`;
    throw new Error(message);
  }

  const vendorId = result?.vendorProfile?.id?.toString() ?? result?.id?.toString();

  return {
    success: true,
    vendorId,
  };
}
