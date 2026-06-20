import { useEffect, useState, lazy, Suspense } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useForm } from "react-hook-form";
import { X, CheckCircle2, Loader2, CopyCheck, Phone, MapPin, MessageCircle } from "lucide-react";
import { submitBooking, type BookingPayload } from "@/lib/booking";
import { useLanguage } from "../lib/i18n";

const LocationPicker = lazy(() =>
  import("./LocationPicker").then((mod) => ({ default: mod.LocationPicker }))
);

const today = () => {
  const d = new Date();
  d.setHours(0, 0, 0, 0);
  return d.toISOString().split("T")[0];
};

export function BookingModal({ open, onClose }: { open: boolean; onClose: () => void }) {
  const { t } = useLanguage();
  const {
    register,
    handleSubmit,
    reset,
    setValue,
    formState: { errors, isSubmitting },
  } = useForm<BookingPayload>({ defaultValues: { unit: "Acres", tankMixRequired: "No", serviceType: "Standard" } });
  const [done, setDone] = useState<{ id: string } | null>(null);
  const [err, setErr] = useState<string | null>(null);
  const [locLoading, setLocLoading] = useState(false);
  const [mapPos, setMapPos] = useState<{ lat: number; lng: number } | null>(null);
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    setIsMounted(true);
  }, []);

  const unitOptions = [
    { value: "Acres", label: t("unit_acres") },
    { value: "Cent", label: t("unit_cents") },
    { value: "Hectare", label: t("unit_hectare") },
    { value: "Tank", label: t("unit_tank") },
  ];

  useEffect(() => {
    if (!open) return;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  const fetchAddressFromCoords = async (lat: number, lon: number) => {
    setValue("latitude", lat.toString());
    setValue("longitude", lon.toString());
    setMapPos({ lat, lng: lon });
    try {
      setLocLoading(true);
      const res = await fetch(
        `https://nominatim.openstreetmap.org/reverse?format=json&lat=${lat}&lon=${lon}`,
      );
      const data = await res.json();
      if (data && data.address) {
        const addr = data.address;
        setValue("village", addr.village || addr.suburb || addr.town || addr.city || "");
        setValue("taluk", addr.county || addr.state_district || "");
        setValue("district", addr.state_district || addr.county || "");
        setValue("farmAddress", data.display_name || "");
      }
    } catch (e) {
      console.warn("Reverse geocoding failed", e);
      setErr("Location fetched, but could not retrieve address details.");
    } finally {
      setLocLoading(false);
    }
  };

  const handleUseLocation = () => {
    if (!navigator.geolocation) {
      setErr("Location services are not supported by your browser.");
      return;
    }
    setLocLoading(true);
    setErr(null);
    navigator.geolocation.getCurrentPosition(
      (pos) => fetchAddressFromCoords(pos.coords.latitude, pos.coords.longitude),
      (error) => {
        setLocLoading(false);
        if (error.code === error.PERMISSION_DENIED) {
          setErr("Location permission denied. Please enable it in your device settings.");
        } else {
          setErr("Failed to get current location. Please ensure GPS is turned on.");
        }
      },
      { enableHighAccuracy: true, timeout: 10000, maximumAge: 0 },
    );
  };

  const handleMapChange = (lat: number, lng: number) => {
    fetchAddressFromCoords(lat, lng);
  };

  const onSubmit = async (data: BookingPayload) => {
    setErr(null);
    try {
      const res = await submitBooking(data);
      if (res.success && res.bookingId) {
        setDone({ id: res.bookingId });
        reset();
      } else setErr(res.message ?? "Submission failed. Try again.");
    } catch (e: any) {
      setErr(e?.message ?? "Network error. Please try again.");
    }
  };

  const close = () => {
    setDone(null);
    setErr(null);
    reset();
    onClose();
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="fixed inset-0 z-[100] flex items-end justify-center bg-black/60 backdrop-blur-sm sm:items-center sm:p-4"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={close}
        >
          <motion.div
            initial={{ y: 60, opacity: 0, scale: 0.98 }}
            animate={{ y: 0, opacity: 1, scale: 1 }}
            exit={{ y: 60, opacity: 0 }}
            transition={{ type: "spring", damping: 24, stiffness: 240 }}
            onClick={(e) => e.stopPropagation()}
            className="relative max-h-[92vh] w-full max-w-2xl overflow-y-auto rounded-t-3xl bg-background shadow-glow sm:rounded-3xl"
          >
            <div className="sticky top-0 z-10 flex items-center justify-between border-b border-border bg-background/95 px-6 py-4 backdrop-blur">
              <div>
                <div className="text-xs font-semibold uppercase tracking-widest text-primary">
                  Vayal Vimani
                </div>
                <h3 className="font-display text-xl font-extrabold text-foreground">
                  {t("booking_title")}
                </h3>
              </div>
              <button
                onClick={close}
                className="grid h-10 w-10 place-items-center rounded-full border border-border hover:bg-muted"
                aria-label="Close"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {done ? (
              <Success id={done.id} onClose={close} />
            ) : (
              <form onSubmit={handleSubmit(onSubmit)} className="space-y-5 px-6 py-6">
                <Row>
                  <Field label={t("booking_name")} error={errors.farmerName?.message}>
                    <input
                      {...register("farmerName", { required: t("validation_required") })}
                      className={inp}
                      placeholder={t("booking_name_placeholder")}
                    />
                  </Field>
                  <Field label={t("booking_phone")} error={errors.phone?.message}>
                    <input
                      type="tel"
                      inputMode="numeric"
                      {...register("phone", {
                        required: t("validation_required"),
                        pattern: {
                          value: /^[6-9]\d{9}$/,
                          message: t("validation_phone"),
                        },
                      })}
                      className={inp}
                      placeholder={t("booking_phone_placeholder")}
                    />
                  </Field>
                </Row>

                <Field label={t("booking_email")} error={errors.email?.message}>
                  <input
                    type="email"
                    {...register("email", {
                      pattern: { value: /^\S+@\S+\.\S+$/, message: t("validation_email") },
                    })}
                    className={inp}
                    placeholder="you@example.com"
                  />
                </Field>

                <div className="flex items-center justify-between border-b border-border/50 pb-2">
                  <h4 className="text-sm font-bold text-foreground">{t("booking_location")}</h4>
                  <button
                    type="button"
                    onClick={handleUseLocation}
                    disabled={locLoading}
                    className="inline-flex items-center gap-1.5 rounded-full bg-primary/10 px-3 py-1.5 text-xs font-semibold text-primary transition hover:bg-primary/20 disabled:opacity-50"
                  >
                    {locLoading ? (
                      <Loader2 className="h-3.5 w-3.5 animate-spin" />
                    ) : (
                      <MapPin className="h-3.5 w-3.5" />
                    )}
                    {t("booking_use_location")}
                  </button>
                </div>

                {isMounted && mapPos && (
                  <div className="mt-2">
                    <p className="mb-2 text-xs text-muted-foreground">
                      {t("booking_map_tip")}
                    </p>
                    <Suspense fallback={<div className="h-[250px] w-full bg-muted flex items-center justify-center rounded-lg border border-border text-xs text-muted-foreground">Loading map...</div>}>
                      <LocationPicker lat={mapPos.lat} lng={mapPos.lng} onChange={handleMapChange} />
                    </Suspense>
                  </div>
                )}

                <Row>
                  <Field label={t("booking_village")} error={errors.village?.message}>
                    <input {...register("village", { required: t("validation_required") })} className={inp} />
                  </Field>
                  <Field label={t("booking_taluk")} error={errors.taluk?.message}>
                    <input {...register("taluk", { required: t("validation_required") })} className={inp} />
                  </Field>
                  <Field label={t("booking_district")} error={errors.district?.message}>
                    <input {...register("district", { required: t("validation_required") })} className={inp} />
                  </Field>
                </Row>

                <Field label={t("booking_farm_address")} error={errors.farmAddress?.message}>
                  <textarea
                    {...register("farmAddress", { required: t("validation_required") })}
                    rows={2}
                    className={inp}
                    placeholder={t("booking_address_placeholder")}
                  />
                </Field>

                <Row>
                  <Field label={t("booking_crop_type")} error={errors.cropType?.message}>
                    <input
                      {...register("cropType", { required: t("validation_required") })}
                      className={inp}
                      placeholder={t("booking_crop_placeholder")}
                    />
                  </Field>
                  <Field label={t("booking_farm_area")} error={errors.farmArea?.message}>
                    <input
                      type="number"
                      step="0.1"
                      min="0"
                      {...register("farmArea", { required: t("validation_required") })}
                      className={inp}
                      placeholder="e.g. 2.5"
                    />
                  </Field>
                  <Field label={t("booking_unit")}>
                    <select {...register("unit", { required: true })} className={inp}>
                      {unitOptions.map((opt) => (
                        <option key={opt.value} value={opt.value}>
                          {opt.label}
                        </option>
                      ))}
                    </select>
                  </Field>
                </Row>

                <Row>
                  <Field label={t("booking_service_type")}>
                    <select {...register("serviceType")} className={inp}>
                      <option value="Standard">{t("service_type_standard")}</option>
                      <option value="Precision">{t("service_type_precision")}</option>
                    </select>
                  </Field>
                  <Field label={t("booking_tank_mix")}>
                    <select {...register("tankMixRequired", { required: true })} className={inp}>
                      <option value="No">{t("option_no")}</option>
                      <option value="Yes">{t("option_yes")}</option>
                    </select>
                  </Field>
                  <Field label={t("booking_date")} error={errors.preferredDate?.message}>
                    <input
                      type="date"
                      min={today()}
                      {...register("preferredDate", {
                        required: t("validation_required"),
                        validate: (v) => v >= today() || t("validation_date"),
                      })}
                      className={inp}
                    />
                  </Field>
                </Row>

                <Row>
                  <Field label={t("booking_time")} error={errors.preferredTime?.message}>
                    <input
                      type="time"
                      {...register("preferredTime", { required: t("validation_required") })}
                      className={inp}
                    />
                  </Field>
                </Row>

                <Field label={t("booking_notes")}>
                  <textarea
                    {...register("notes")}
                    rows={2}
                    className={inp}
                    placeholder={t("booking_notes_placeholder")}
                  />
                </Field>

                {err && (
                  <div className="relative rounded-2xl bg-destructive/10 px-4 py-3 text-sm text-destructive pr-10">
                    {err}
                    <button
                      type="button"
                      onClick={() => setErr(null)}
                      className="absolute right-2 top-2 rounded-full p-1 hover:bg-destructive/20"
                      aria-label="Clear error"
                    >
                      <X className="h-4 w-4" />
                    </button>
                  </div>
                )}

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="btn-primary flex w-full items-center justify-center gap-2 rounded-full px-6 py-3.5 text-sm font-bold disabled:opacity-60"
                >
                  {isSubmitting ? (
                    <>
                      <Loader2 className="h-4 w-4 animate-spin" /> {t("booking_submitting")}
                    </>
                  ) : (
                    t("booking_confirm")
                  )}
                </button>
                <p className="text-center text-xs text-muted-foreground">
                  {t("booking_consent")}
                </p>
              </form>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

const inp =
  "w-full rounded-xl border border-input bg-white px-4 py-2.5 text-sm text-foreground outline-none transition focus:border-primary focus:ring-4 focus:ring-primary/15";

function Row({ children }: { children: React.ReactNode }) {
  return <div className="grid gap-4 sm:grid-cols-3">{children}</div>;
}
function Field({
  label,
  error,
  children,
}: {
  label: string;
  error?: string;
  children: React.ReactNode;
}) {
  return (
    <label className="block">
      <span className="mb-1.5 block text-xs font-semibold text-foreground/80">{label}</span>
      {children}
      {error && <span className="mt-1 block text-xs text-destructive">{error}</span>}
    </label>
  );
}

function Success({ id, onClose }: { id: string; onClose: () => void }) {
  const [copied, setCopied] = useState(false);
  const { t } = useLanguage();
  const copy = async () => {
    await navigator.clipboard.writeText(id);
    setCopied(true);
    setTimeout(() => setCopied(false), 1500);
  };
  return (
    <motion.div
      initial={{ scale: 0.95, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      className="px-6 py-10 text-center"
    >
      <motion.div
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ type: "spring", damping: 14 }}
        className="mx-auto grid h-20 w-20 place-items-center rounded-full bg-primary-soft text-primary"
      >
        <CheckCircle2 className="h-12 w-12" />
      </motion.div>
      <h3 className="mt-5 font-display text-2xl font-extrabold text-foreground">
        {t("success_title")}
      </h3>
      <p className="mt-2 text-sm text-muted-foreground">
        {t("success_desc")}
      </p>
      <div className="mx-auto mt-6 max-w-xs rounded-2xl border border-border bg-cream p-4">
        <div className="text-xs font-semibold uppercase tracking-widest text-primary">
          {t("success_id")}
        </div>
        <div className="mt-1 font-mono text-2xl font-extrabold text-foreground">{id}</div>
        <button
          onClick={copy}
          className="mt-3 inline-flex items-center gap-2 rounded-full bg-primary px-4 py-1.5 text-xs font-semibold text-primary-foreground"
        >
          <CopyCheck className="h-3.5 w-3.5" /> {copied ? t("copied") : t("copy_id")}
        </button>
      </div>
      <div className="mt-6 flex flex-wrap justify-center gap-3">
        <a
          href="tel:+918667676987"
          className="inline-flex items-center gap-2 rounded-full border border-border bg-background px-5 py-2.5 text-sm font-semibold"
        >
          <Phone className="h-4 w-4" /> {t("success_call")}
        </a>
        <a
          href="https://wa.me/918667676987"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 rounded-full border border-[#25D366] bg-green-50/30 hover:bg-green-50 px-5 py-2.5 text-sm font-semibold text-green-600 transition"
        >
          <MessageCircle className="h-4 w-4 text-[#25D366]" /> WhatsApp
        </a>
        <button
          onClick={onClose}
          className="btn-primary rounded-full px-6 py-2.5 text-sm font-semibold"
        >
          {t("success_done")}
        </button>
      </div>
    </motion.div>
  );
}
