import { useEffect, useRef, useState, type FormEvent } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { useFieldArray, useForm, useWatch } from "react-hook-form";
import {
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  FileUp,
  Loader2,
  ShieldCheck,
  X,
} from "lucide-react";
import {
  getLocationHierarchy,
  submitVendor,
  type LocationHierarchy,
  type VendorPayload,
} from "@/lib/vendor";
import {
  LICENSE_DOCUMENT_TYPES,
  formatFileSize,
  normalizeIdProofNumber,
  resolveDocumentMimeType,
  validateBusinessAddress,
  validateBusinessName,
  validateCapacityLiters,
  validateDroneLicense,
  validateDroneModel,
  validateIdProof,
  validateIndianMobile,
  validateLicenseDocument,
  validateName,
  validateUavId,
} from "@/lib/validation";

/** Turns a validator's "" (valid) into true for react-hook-form. */
const rule = (message: string) => message || true;

export function VendorOnboardingModal({
  open,
  onClose,
  pageMode = false,
}: {
  open: boolean;
  onClose: () => void;
  pageMode?: boolean;
}) {
  const [done, setDone] = useState(false);
  const [step, setStep] = useState<0 | 1>(0);
  const [error, setError] = useState<string | null>(null);
  const [hierarchy, setHierarchy] = useState<LocationHierarchy[]>([]);
  const [locationsLoading, setLocationsLoading] = useState(true);
  const [selectedDocument, setSelectedDocument] = useState<File | null>(null);
  const [documentError, setDocumentError] = useState<string | null>(null);
  const formRef = useRef<HTMLFormElement>(null);
  const {
    register,
    handleSubmit,
    reset,
    setValue,
    getValues,
    trigger,
    clearErrors,
    control,
    formState: { errors, isSubmitting, isValidating },
  } = useForm<VendorPayload>({
    mode: "onTouched",
    defaultValues: {
      districtId: "",
      blockId: "",
      villageId: "",
      drones: [],
    },
  });
  const {
    fields: droneFields,
    append: appendDrone,
    remove: removeDrone,
  } = useFieldArray({
    control,
    name: "drones",
  });

  const phoneField = register("phone", {
    validate: (value) => rule(validateIndianMobile(value ?? "")),
  });
  const selectedIdProofType = useWatch({ control, name: "idProofType" });
  const selectedDistrictId = useWatch({ control, name: "districtId" });
  const selectedBlockId = useWatch({ control, name: "blockId" });
  const selectedDistrict = hierarchy.find((district) => district.id === selectedDistrictId);
  const selectedBlock = selectedDistrict?.blocks.find((block) => block.id === selectedBlockId);

  useEffect(() => {
    if (!open || pageMode) return;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open, pageMode]);

  useEffect(() => {
    if (!open) return;
    let cancelled = false;
    setLocationsLoading(true);
    getLocationHierarchy()
      .then((locations) => {
        if (cancelled) return;
        setHierarchy(locations);
      })
      .catch((locationError) => {
        if (!cancelled) {
          setError(
            locationError instanceof Error
              ? locationError.message
              : "Could not load location options.",
          );
        }
      })
      .finally(() => {
        if (!cancelled) setLocationsLoading(false);
      });
    return () => {
      cancelled = true;
    };
  }, [open, pageMode, setValue]);

  const close = () => {
    setDone(false);
    setStep(0);
    setError(null);
    setSelectedDocument(null);
    setDocumentError(null);
    reset();
    onClose();
  };

  const onSubmit = async (data: VendorPayload) => {
    setError(null);
    // Re-check step 1 in case it was edited and never re-validated.
    if (!(await trigger(STEP_ONE_FIELDS))) {
      changeStep(0);
      setError("Please fix the highlighted fields.");
      return;
    }
    if (documentError) {
      setError("Please fix the highlighted fields.");
      return;
    }
    try {
      const result = await submitVendor({
        ...data,
        licenseNo: data.licenseNo.trim().toUpperCase(),
        idProofNumber: data.idProofType
          ? normalizeIdProofNumber(data.idProofType, data.idProofNumber ?? "")
          : undefined,
        drones: data.drones?.map((drone) => ({
          ...drone,
          uavId: drone.uavId.trim().toUpperCase(),
        })),
        licenseDocument: selectedDocument ?? undefined,
      });
      if (result.success) {
        setDone(true);
        setSelectedDocument(null);
        reset();
      } else {
        setError(result.message ?? "Submission failed. Please try again.");
      }
    } catch (submissionError: unknown) {
      setError(
        submissionError instanceof Error
          ? submissionError.message
          : "Network error. Please try again.",
      );
    }
  };

  const goToDetails = async () => {
    if (await trigger(STEP_ONE_FIELDS)) {
      setError(null);
      changeStep(1);
    } else {
      setError("Please fix the highlighted fields.");
    }
  };

  const handleSubmitInvalid = () => setError("Please fix the highlighted fields.");

  const onDocumentChange = (file: File | null, input: HTMLInputElement) => {
    if (!file) {
      setSelectedDocument(null);
      setDocumentError(null);
      return;
    }
    const message = validateLicenseDocument({
      name: file.name,
      mimeType: resolveDocumentMimeType(file.name, file.type),
      size: file.size,
    });
    if (message) {
      input.value = "";
      setSelectedDocument(null);
      setDocumentError(message);
      return;
    }
    setDocumentError(null);
    setSelectedDocument(file);
  };

  const changeStep = (nextStep: 0 | 1) => {
    setStep(nextStep);
    requestAnimationFrame(() => formRef.current?.scrollTo({ top: 0, behavior: "smooth" }));
  };

  const handleFormSubmit = async (event: FormEvent<HTMLFormElement>) => {
    if (step === 0) {
      event.preventDefault();
      await goToDetails();
      return;
    }
    await handleSubmit(onSubmit, handleSubmitInvalid)(event);
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className={
            pageMode
              ? "mx-auto h-auto min-h-[70svh] w-full lg:h-full lg:min-h-0"
              : "fixed inset-0 z-[110] flex items-end justify-center bg-black/60 backdrop-blur-sm sm:items-center sm:p-4"
          }
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={pageMode ? undefined : close}
        >
          <motion.div
            initial={{ y: 60, opacity: 0, scale: 0.98 }}
            animate={{ y: 0, opacity: 1, scale: 1 }}
            exit={{ y: 60, opacity: 0 }}
            transition={{ type: "spring", damping: 24, stiffness: 240 }}
            onClick={(event) => event.stopPropagation()}
            className={
              pageMode
                ? "onboarding-page-surface relative mx-auto flex h-auto min-h-[70svh] w-full max-w-5xl flex-col overflow-visible lg:h-full lg:min-h-0 lg:overflow-hidden"
                : "relative max-h-[92vh] w-full max-w-3xl overflow-y-auto rounded-t-3xl bg-background shadow-glow sm:rounded-3xl"
            }
          >
            <div
              className={
                pageMode
                  ? "flex shrink-0 items-center justify-between border-b border-border bg-transparent px-5 py-4 sm:px-6"
                  : "sticky top-0 z-10 flex items-center justify-between border-b border-border bg-background/95 px-5 py-4 backdrop-blur sm:px-6"
              }
            >
              <div>
                <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-primary">
                  <ShieldCheck className="h-4 w-4" />
                  Drone partner
                </div>
                <h3 className="font-display text-xl font-extrabold text-foreground">
                  Vendor onboarding
                </h3>
              </div>
              {!pageMode && (
                <button
                  type="button"
                  onClick={close}
                  className="grid h-10 w-10 place-items-center rounded-full border border-border hover:bg-muted"
                  aria-label="Close vendor onboarding"
                >
                  <X className="h-5 w-5" />
                </button>
              )}
            </div>

            {done ? (
              <div className="flex min-h-0 flex-1 flex-col items-center justify-center overflow-y-auto px-6 py-10 text-center">
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ type: "spring", damping: 14 }}
                  className="mx-auto grid h-20 w-20 place-items-center rounded-full bg-primary-soft text-primary"
                >
                  <CheckCircle2 className="h-12 w-12" />
                </motion.div>
                <h3 className="mt-5 font-display text-2xl font-extrabold text-foreground">
                  Application received
                </h3>
                <p className="mx-auto mt-2 max-w-md text-sm text-muted-foreground">
                  Our team will verify your DGCA details and call you to complete onboarding.
                </p>
                <button
                  type="button"
                  onClick={close}
                  className="btn-primary mt-6 rounded-full px-7 py-3 text-sm font-bold"
                >
                  Done
                </button>
              </div>
            ) : (
              <form
                ref={formRef}
                onSubmit={handleFormSubmit}
                className={`space-y-5 px-5 py-6 sm:px-6 ${
                  pageMode ? "min-h-0 flex-1 overflow-visible lg:overflow-y-auto" : ""
                }`}
              >
                <ol aria-label="Vendor application steps" className="grid grid-cols-2 gap-3">
                  {(["Personal & business", "License & drones"] as const).map((label, index) => {
                    const active = step === index;
                    const complete = step === 1 && index === 0;
                    return (
                      <li
                        key={label}
                        aria-current={active ? "step" : undefined}
                        className={`flex items-center gap-2 rounded-xl border px-3 py-2.5 ${
                          active
                            ? pageMode
                              ? "border-[#b7dc91] bg-white/10"
                              : "border-primary bg-primary-soft"
                            : pageMode
                              ? "border-white/20"
                              : "border-border"
                        }`}
                      >
                        <span
                          className={`grid h-7 w-7 shrink-0 place-items-center rounded-full text-xs font-bold ${
                            active || complete
                              ? pageMode
                                ? "bg-[#d6ecbf] text-[#193a27]"
                                : "bg-primary text-primary-foreground"
                              : pageMode
                                ? "bg-white/15 text-white"
                                : "bg-muted text-muted-foreground"
                          }`}
                        >
                          {complete ? <CheckCircle2 className="h-4 w-4" /> : index + 1}
                        </span>
                        <span
                          className={`text-xs font-bold sm:text-sm ${
                            pageMode ? "text-white" : "text-foreground"
                          }`}
                        >
                          {label}
                        </span>
                      </li>
                    );
                  })}
                </ol>

                {step === 0 && (
                  <>
                    <section className="space-y-4 rounded-2xl border border-border p-4 sm:p-5">
                      <div>
                        <h4 className="text-sm font-bold text-foreground">Personal details</h4>
                        <p className="mt-1 text-xs text-muted-foreground">
                          We’ll use these details to contact you about your application.
                        </p>
                      </div>
                      <div className="grid gap-4 sm:grid-cols-2">
                        <Field label="Owner / Operator Name *" error={errors.ownerName?.message}>
                          <input
                            {...register("ownerName", {
                              validate: (value) => {
                                const message = validateName(value ?? "");
                                if (message) return message;
                                // The initial password uses the first 4 characters of the name.
                                return (
                                  value.trim().length >= 4 ||
                                  "Owner name must be at least 4 characters."
                                );
                              },
                            })}
                            aria-invalid={errors.ownerName ? true : undefined}
                            autoComplete="name"
                            maxLength={150}
                            className={inputClass}
                            placeholder="Full name"
                          />
                        </Field>
                        <Field label="Phone Number *" error={errors.phone?.message}>
                          <div
                            data-input-group
                            className="flex overflow-hidden rounded-xl border border-input bg-white focus-within:border-primary focus-within:ring-4 focus-within:ring-primary/15"
                          >
                            <span className="flex items-center border-r border-input bg-muted px-4 text-sm font-semibold text-foreground">
                              +91
                            </span>
                            <input
                              type="tel"
                              inputMode="numeric"
                              autoComplete="tel-national"
                              aria-invalid={errors.phone ? true : undefined}
                              {...phoneField}
                              onChange={(event) => {
                                const input = event.currentTarget;
                                input.value = input.value
                                  .replace(/\D/g, "")
                                  .replace(/^91(?=\d{10}$)/, "")
                                  .slice(0, 10);
                                return phoneField.onChange(event);
                              }}
                              className="w-full px-4 py-2.5 text-sm text-foreground outline-none"
                              placeholder="10-digit mobile number"
                            />
                          </div>
                        </Field>
                      </div>
                      <p className="text-xs text-muted-foreground">
                        Initial password: last 4 digits of the phone number, followed by the first 4
                        characters of the owner name.
                      </p>
                    </section>

                    <section className="space-y-4 rounded-2xl border border-border p-4 sm:p-5">
                      <div>
                        <h4 className="text-sm font-bold text-foreground">Business profile</h4>
                        <p className="mt-1 text-xs text-muted-foreground">
                          Location can be left unassigned.
                        </p>
                      </div>
                      <Field label="Business / Fleet Name *" error={errors.businessName?.message}>
                        <input
                          {...register("businessName", {
                            validate: (value) => rule(validateBusinessName(value ?? "")),
                          })}
                          aria-invalid={errors.businessName ? true : undefined}
                          maxLength={200}
                          className={inputClass}
                          placeholder="AgriFly Virudhunagar Drones"
                        />
                      </Field>
                      <Field label="Business Address" error={errors.address?.message}>
                        <textarea
                          {...register("address", {
                            validate: (value) => rule(validateBusinessAddress(value ?? "")),
                          })}
                          aria-invalid={errors.address ? true : undefined}
                          maxLength={5000}
                          rows={2}
                          className={inputClass}
                          placeholder="Street address, landmark, or operating area"
                        />
                      </Field>
                      <div className="grid gap-4 sm:grid-cols-3">
                        <Field label="District">
                          <select
                            {...register("districtId", {
                              onChange: () => {
                                setValue("blockId", "");
                                setValue("villageId", "");
                              },
                            })}
                            className={inputClass}
                            disabled={locationsLoading}
                          >
                            <option value="">
                              {locationsLoading ? "Loading districts..." : "No district selected"}
                            </option>
                            {hierarchy.map((district) => (
                              <option key={district.id} value={district.id}>
                                {district.name}
                              </option>
                            ))}
                          </select>
                        </Field>
                        <Field label="Block">
                          <select
                            {...register("blockId", {
                              onChange: () => setValue("villageId", ""),
                            })}
                            className={inputClass}
                            disabled={!selectedDistrict}
                          >
                            <option value="">
                              {selectedDistrict ? "No block selected" : "Select a district first"}
                            </option>
                            {selectedDistrict?.blocks.map((block) => (
                              <option key={block.id} value={block.id}>
                                {block.name}
                              </option>
                            ))}
                          </select>
                        </Field>
                        <Field label="Village">
                          <select
                            {...register("villageId")}
                            className={inputClass}
                            disabled={!selectedBlock}
                          >
                            <option value="">
                              {selectedBlock ? "No village selected" : "Select a block first"}
                            </option>
                            {selectedBlock?.villages.map((village) => (
                              <option key={village.id} value={village.id}>
                                {village.name}
                              </option>
                            ))}
                          </select>
                        </Field>
                      </div>
                    </section>
                  </>
                )}

                {step === 1 && (
                  <>
                    <section className="space-y-4 rounded-2xl border border-border p-4 sm:p-5">
                      <div>
                        <h4 className="text-sm font-bold text-foreground">
                          Drone license and identity proof
                        </h4>
                        <p className="mt-1 text-xs text-muted-foreground">
                          The license starts as pending verification. Identity numbers are encrypted
                          before storage.
                        </p>
                      </div>
                      <Field label="Drone License Number *" error={errors.licenseNo?.message}>
                        <input
                          {...register("licenseNo", {
                            validate: (value) => rule(validateDroneLicense(value ?? "")),
                          })}
                          aria-invalid={errors.licenseNo ? true : undefined}
                          autoCapitalize="characters"
                          autoComplete="off"
                          maxLength={100}
                          className={`${inputClass} uppercase placeholder:normal-case`}
                          placeholder="DGCA / UIN number"
                        />
                      </Field>
                      <div className="grid gap-4 sm:grid-cols-2">
                        <Field label="Identity Proof Type *" error={errors.idProofType?.message}>
                          <select
                            {...register("idProofType", {
                              validate: (value) =>
                                rule(
                                  validateIdProof(value ?? "", getValues("idProofNumber") ?? "")
                                    .idProofType,
                                ),
                              onChange: () => {
                                setValue("idProofNumber", "");
                                clearErrors("idProofNumber");
                              },
                            })}
                            aria-invalid={errors.idProofType ? true : undefined}
                            className={inputClass}
                          >
                            <option value="">Select identity proof type</option>
                            <option value="AADHAAR">Aadhaar</option>
                            <option value="PAN">PAN</option>
                            <option value="VOTER_ID">Voter ID</option>
                            <option value="OTHER">Other</option>
                          </select>
                        </Field>
                        <Field
                          label="Identity Proof Number *"
                          error={errors.idProofNumber?.message}
                        >
                          <input
                            {...register("idProofNumber", {
                              validate: (value) =>
                                rule(
                                  validateIdProof(getValues("idProofType") ?? "", value ?? "")
                                    .idProofNumber,
                                ),
                            })}
                            aria-invalid={errors.idProofNumber ? true : undefined}
                            autoComplete="off"
                            disabled={!selectedIdProofType}
                            inputMode={selectedIdProofType === "AADHAAR" ? "numeric" : "text"}
                            maxLength={ID_PROOF_MAX_LENGTH[selectedIdProofType ?? ""] ?? 50}
                            className={`${inputClass} uppercase placeholder:normal-case disabled:cursor-not-allowed disabled:opacity-60`}
                            placeholder={
                              ID_PROOF_PLACEHOLDER[selectedIdProofType ?? ""] ??
                              "Select a type first"
                            }
                          />
                        </Field>
                      </div>
                      <Field label="License Document (optional)" error={documentError ?? undefined}>
                        <div className="space-y-2">
                          <label
                            data-input-group
                            className="flex cursor-pointer items-center justify-center gap-2 rounded-xl border border-dashed border-input bg-white px-4 py-4 text-sm font-semibold text-[#193a27] transition hover:border-primary hover:bg-primary-soft"
                          >
                            <FileUp className="h-5 w-5 text-primary" />
                            {selectedDocument ? "Choose a different file" : "Upload PDF or image"}
                            <input
                              type="file"
                              accept={LICENSE_DOCUMENT_TYPES.join(",")}
                              aria-invalid={documentError ? true : undefined}
                              className="sr-only"
                              onChange={(event) =>
                                onDocumentChange(event.target.files?.[0] ?? null, event.target)
                              }
                            />
                          </label>
                          {selectedDocument ? (
                            <div className="flex items-center justify-between gap-3 rounded-xl border border-border px-3 py-2">
                              <span className="min-w-0 truncate text-xs font-semibold text-foreground">
                                {selectedDocument.name}
                                <span className="ml-2 font-normal text-muted-foreground">
                                  {formatFileSize(selectedDocument.size)}
                                </span>
                              </span>
                              <button
                                type="button"
                                onClick={(event) => {
                                  event.preventDefault();
                                  setSelectedDocument(null);
                                  setDocumentError(null);
                                }}
                                className="shrink-0 text-xs font-semibold text-destructive hover:underline"
                              >
                                Remove
                              </button>
                            </div>
                          ) : (
                            <p className="text-xs text-muted-foreground">
                              PDF, JPG, PNG, or WebP. Maximum file size: 5 MB.
                            </p>
                          )}
                        </div>
                      </Field>
                      <p className="text-xs text-muted-foreground">
                        Identity numbers are encrypted on the server and are never returned in API
                        responses.
                      </p>
                    </section>

                    <section className="space-y-4 rounded-2xl border border-border p-4 sm:p-5">
                      <div className="flex items-start justify-between gap-3">
                        <div>
                          <h4 className="text-sm font-bold text-foreground">Drone fleet</h4>
                          <p className="mt-1 text-xs text-muted-foreground">
                            Optional. Add one or more drones now, or register them later.
                          </p>
                        </div>
                        <button
                          type="button"
                          onClick={() => appendDrone({ model: "", uavId: "" })}
                          className="shrink-0 rounded-full border border-primary px-4 py-2 text-xs font-bold text-primary transition hover:bg-primary-soft"
                        >
                          Add drone
                        </button>
                      </div>
                      {droneFields.map((drone, index) => (
                        <div
                          key={drone.id}
                          className="space-y-3 rounded-xl border border-border bg-white/70 p-3 sm:p-4"
                        >
                          <div className="flex items-center justify-between">
                            <h5 className="text-xs font-bold text-foreground">Drone {index + 1}</h5>
                            <button
                              type="button"
                              onClick={() => removeDrone(index)}
                              className="text-xs font-semibold text-destructive hover:underline"
                            >
                              Remove
                            </button>
                          </div>
                          <div className="grid gap-3 sm:grid-cols-2">
                            <Field
                              label="Drone Model *"
                              error={errors.drones?.[index]?.model?.message}
                            >
                              <input
                                {...register(`drones.${index}.model`, {
                                  validate: (value) => rule(validateDroneModel(value ?? "")),
                                })}
                                aria-invalid={errors.drones?.[index]?.model ? true : undefined}
                                maxLength={150}
                                className={inputClass}
                                placeholder="DJI Agras T40"
                              />
                            </Field>
                            <Field
                              label="UAV Registration ID *"
                              error={errors.drones?.[index]?.uavId?.message}
                            >
                              <input
                                {...register(`drones.${index}.uavId`, {
                                  validate: (value) =>
                                    rule(
                                      validateUavId(
                                        value ?? "",
                                        (getValues("drones") ?? [])
                                          .filter((_, other) => other < index)
                                          .map((other) => other.uavId),
                                      ),
                                    ),
                                })}
                                aria-invalid={errors.drones?.[index]?.uavId ? true : undefined}
                                autoCapitalize="characters"
                                autoComplete="off"
                                maxLength={100}
                                className={`${inputClass} uppercase placeholder:normal-case`}
                                placeholder="TN-UAV-05881"
                              />
                            </Field>
                          </div>
                          <Field
                            label="Tank Capacity (liters)"
                            error={errors.drones?.[index]?.capacityLiters?.message}
                          >
                            <input
                              type="number"
                              min="0"
                              max="999999.99"
                              step="0.01"
                              {...register(`drones.${index}.capacityLiters`, {
                                setValueAs: (value: string) =>
                                  value === "" ? undefined : Number(value),
                                validate: (value) => rule(validateCapacityLiters(value)),
                              })}
                              aria-invalid={
                                errors.drones?.[index]?.capacityLiters ? true : undefined
                              }
                              className={inputClass}
                              placeholder="Optional"
                            />
                          </Field>
                        </div>
                      ))}
                    </section>
                  </>
                )}

                {error && (
                  <div className="rounded-2xl bg-destructive/10 px-4 py-3 text-sm text-destructive">
                    {error}
                  </div>
                )}

                <div className="flex items-center justify-between gap-3 border-t border-border pt-4">
                  {step === 1 ? (
                    <button
                      type="button"
                      onClick={() => changeStep(0)}
                      className={`inline-flex min-h-11 items-center gap-1 rounded-full border px-4 text-sm font-semibold transition ${
                        pageMode
                          ? "border-white/30 text-white hover:bg-white/10"
                          : "border-border text-foreground hover:bg-muted"
                      }`}
                    >
                      <ChevronLeft className="h-4 w-4" />
                      Back
                    </button>
                  ) : (
                    <p className="text-xs text-muted-foreground">Fields marked * are required.</p>
                  )}
                  {step === 0 ? (
                    <button
                      type="button"
                      onClick={() => void goToDetails()}
                      disabled={isValidating}
                      className={`inline-flex min-h-11 items-center gap-2 rounded-full px-6 text-sm font-bold transition disabled:opacity-60 ${
                        pageMode ? "bg-[#d6ecbf] text-[#193a27] hover:bg-white" : "btn-primary"
                      }`}
                    >
                      Continue
                      <ChevronRight className="h-4 w-4" />
                    </button>
                  ) : (
                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className={`inline-flex min-h-11 items-center justify-center gap-2 rounded-full px-6 text-sm font-bold transition disabled:opacity-60 ${
                        pageMode ? "bg-[#d6ecbf] text-[#193a27] hover:bg-white" : "btn-primary"
                      }`}
                    >
                      {isSubmitting ? (
                        <>
                          <Loader2 className="h-4 w-4 animate-spin" />
                          Submitting…
                        </>
                      ) : (
                        "Submit Application"
                      )}
                    </button>
                  )}
                </div>
                {step === 1 && (
                  <p className="text-center text-xs text-muted-foreground">
                    By submitting, you confirm that the supplied DGCA information is accurate.
                  </p>
                )}
              </form>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

const STEP_ONE_FIELDS = ["ownerName", "phone", "businessName", "address"] as const;

const ID_PROOF_MAX_LENGTH: Record<string, number> = {
  AADHAAR: 14,
  PAN: 10,
  VOTER_ID: 10,
  OTHER: 50,
};

const ID_PROOF_PLACEHOLDER: Record<string, string> = {
  AADHAAR: "12-digit Aadhaar number",
  PAN: "ABCDE1234F",
  VOTER_ID: "ABC1234567",
  OTHER: "Identity proof number",
};

const inputClass =
  "w-full rounded-xl border border-input bg-white px-4 py-2.5 text-sm text-foreground outline-none transition focus:border-primary focus:ring-4 focus:ring-primary/15";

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
    <label className={`block ${error ? "vendor-field-invalid" : ""}`}>
      <span className="mb-1.5 block text-xs font-semibold text-foreground/80">{label}</span>
      {children}
      {error && (
        <span role="alert" className="mt-1 block text-xs text-destructive">
          {error}
        </span>
      )}
    </label>
  );
}
