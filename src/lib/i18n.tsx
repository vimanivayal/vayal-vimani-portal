import React, { createContext, useContext, useState, useEffect } from "react";

export type Language = "en" | "ta";

export type TranslationKey =
  | "nav_home"
  | "nav_about"
  | "nav_services"
  | "nav_book_now"
  | "nav_vendor"
  | "hero_eyebrow_1"
  | "hero_title_1"
  | "hero_sub_1"
  | "hero_eyebrow_2"
  | "hero_title_2"
  | "hero_sub_2"
  | "hero_eyebrow_3"
  | "hero_title_3"
  | "hero_sub_3"
  | "hero_btn_book"
  | "hero_btn_services"
  | "about_badge"
  | "about_title"
  | "about_desc_1"
  | "about_desc_2"
  | "stat_water_saved_k"
  | "stat_water_saved_v"
  | "stat_pesticide_cut_k"
  | "stat_pesticide_cut_v"
  | "stat_avg_time_k"
  | "stat_avg_time_v"
  | "stat_pilots_k"
  | "stat_pilots_v"
  | "service_badge"
  | "service_title"
  | "service_desc"
  | "service_price"
  | "service_specs"
  | "benefit_water_title"
  | "benefit_water_desc"
  | "benefit_coverage_title"
  | "benefit_coverage_desc"
  | "benefit_speed_title"
  | "benefit_speed_desc"
  | "benefit_safety_title"
  | "benefit_safety_desc"
  | "benefit_yield_title"
  | "benefit_yield_desc"
  | "benefit_cost_title"
  | "benefit_cost_desc"
  | "cta_title"
  | "cta_desc"
  | "booking_title"
  | "booking_name"
  | "booking_name_placeholder"
  | "booking_phone"
  | "booking_phone_placeholder"
  | "booking_email"
  | "booking_location"
  | "booking_use_location"
  | "booking_map_tip"
  | "booking_village"
  | "booking_taluk"
  | "booking_district"
  | "booking_farm_address"
  | "booking_address_placeholder"
  | "booking_crop_type"
  | "booking_crop_placeholder"
  | "booking_farm_area"
  | "booking_unit"
  | "booking_tank_mix"
  | "booking_date"
  | "booking_time"
  | "booking_notes"
  | "booking_notes_placeholder"
  | "booking_confirm"
  | "booking_submitting"
  | "booking_consent"
  | "success_title"
  | "success_desc"
  | "success_id"
  | "success_call"
  | "success_done"
  | "footer_desc"
  | "footer_links"
  | "footer_contact"
  | "footer_rights"
  | "option_yes"
  | "option_no"
  | "unit_acres"
  | "unit_cents"
  | "unit_hectare"
  | "unit_tank"
  | "booking_service_type"
  | "service_type_standard"
  | "service_type_precision"
  | "validation_required"
  | "validation_phone"
  | "validation_email"
  | "validation_date";

const translations: Record<Language, Record<TranslationKey, string>> = {
  en: {
    nav_home: "Home",
    nav_about: "About",
    nav_services: "Services",
    nav_book_now: "Book Now",
    nav_vendor: "Become a Vendor",
    hero_eyebrow_1: "Precision Agriculture",
    hero_title_1: "Spray smarter. Grow stronger.",
    hero_sub_1: "On-demand drone spraying that saves up to 90% water and 50%+ pesticide. Precision farming at ₹500/acre.",
    hero_eyebrow_2: "For Every Farmer",
    hero_title_2: "Modern drones, traditional care.",
    hero_sub_2: "Trained pilots and farmer-first service across every village we fly.",
    hero_eyebrow_3: "Faster than Manual",
    hero_title_3: "An acre in 7 minutes flat.",
    hero_sub_3: "Cover more land in less time — no labour shortages, no overspray.",
    hero_btn_book: "Book a Spray",
    hero_btn_services: "Our Services",
    about_badge: "About Vayal Vimani",
    about_title: "Bringing the sky to your vayal.",
    about_desc_1: "Vayal Vimani — literally \"field aircraft\" — is a farmer-first drone service helping growers spray better, save more, and grow with confidence. We pair certified pilots with modern agricultural drones to deliver precise, safe, and affordable crop care, right to your doorstep.",
    about_desc_2: "From paddy and sugarcane to cotton and pulses, we tailor every flight to your crop and your field — so every drop counts.",
    stat_water_saved_k: "90%",
    stat_water_saved_v: "Water saved",
    stat_pesticide_cut_k: "50%+",
    stat_pesticide_cut_v: "Pesticide cut off",
    stat_avg_time_k: "7 min",
    stat_avg_time_v: "Per acre avg.",
    stat_pilots_k: "DGCA",
    stat_pilots_v: "Certified pilots",
    service_badge: "Our Service",
    service_title: "Precision Crop Spraying",
    service_desc: "Drone-delivered pesticides, fungicides, and nutrient sprays — calibrated to your crop and field.",
    service_price: "From ₹400 / acre (Precision Farming ₹500 / acre)",
    service_specs: "10L tank · 1 acre in ~7 mins",
    benefit_water_title: "90% less water",
    benefit_water_desc: "Ultra-low-volume spraying uses a fraction of the water of manual methods.",
    benefit_coverage_title: "Uniform coverage",
    benefit_coverage_desc: "GPS-guided flight paths ensure every leaf gets an even, measured dose.",
    benefit_speed_title: "10× faster",
    benefit_speed_desc: "Cover 1 acre in 7 minutes — perfect for time-critical pest windows.",
    benefit_safety_title: "Safer for you",
    benefit_safety_desc: "No farmer exposure to chemicals. No walking through wet crops.",
    benefit_yield_title: "Better yields",
    benefit_yield_desc: "Precision dosing protects beneficial insects and improves crop health.",
    benefit_cost_title: "Lower costs",
    benefit_cost_desc: "Save on labour, water, and chemicals — pay only per acre flown.",
    cta_title: "Ready to spray your field?",
    cta_desc: "Book a slot in 60 seconds. We confirm by call within the hour.",
    booking_title: "Book a Drone Spray",
    booking_name: "Farmer Name *",
    booking_name_placeholder: "Your full name",
    booking_phone: "Phone Number *",
    booking_phone_placeholder: "10-digit mobile",
    booking_email: "Email (optional)",
    booking_location: "Farm Location",
    booking_use_location: "Use Current Location",
    booking_map_tip: "Tap on the map to adjust your farm location manually.",
    booking_village: "Village *",
    booking_taluk: "Taluk *",
    booking_district: "District *",
    booking_farm_address: "Farm Address *",
    booking_address_placeholder: "Landmark, survey no., directions",
    booking_crop_type: "Crop Type *",
    booking_crop_placeholder: "Paddy, Sugarcane…",
    booking_farm_area: "Farm Area *",
    booking_unit: "Unit *",
    booking_tank_mix: "Tank Mix Required *",
    booking_date: "Preferred Date *",
    booking_time: "Preferred Time *",
    booking_notes: "Additional Notes",
    booking_notes_placeholder: "Anything our pilot should know",
    booking_confirm: "Confirm Booking",
    booking_submitting: "Submitting…",
    booking_consent: "By submitting, you agree to be contacted by our team.",
    success_title: "Booking confirmed!",
    success_desc: "Our team will call you shortly to confirm the slot.",
    success_id: "Your Booking ID",
    success_call: "Call Us",
    success_done: "Done",
    footer_desc: "Farmer-first drone spraying. Modern technology, traditional care — for every field, every season.",
    footer_links: "Quick Links",
    footer_contact: "Contact",
    footer_rights: "Vayal Vimani. All rights reserved.",
    option_yes: "Yes",
    option_no: "No",
    unit_acres: "Acres",
    unit_cents: "Cent",
    unit_hectare: "Hectare",
    unit_tank: "Tank",
    booking_service_type: "Service Type *",
    service_type_standard: "Standard Spraying (From ₹400/acre)",
    service_type_precision: "Precision Farming (₹500/acre)",
    validation_required: "Required",
    validation_phone: "Enter a valid 10-digit number",
    validation_email: "Invalid email",
    validation_date: "Date cannot be in the past"
  },
  ta: {
    nav_home: "முகப்பு",
    nav_about: "எங்களைப் பற்றி",
    nav_services: "சேவைகள்",
    nav_book_now: "முன்பதிவு செய்ய",
    nav_vendor: "விற்பனையாளராகுங்கள்",
    hero_eyebrow_1: "துல்லிய விவசாயம்",
    hero_title_1: "புத்திசாலித்தனமாக தெளிக்கவும். வலுவாக வளரவும்.",
    hero_sub_1: "தேவைக்கேற்ப ட்ரோன் தெளிப்பு, 90% வரை நீர் மற்றும் 50%+ பூச்சிக்கொல்லியைச் சேமிக்கிறது. துல்லிய விவசாயம் ஏக்கருக்கு ₹500.",
    hero_eyebrow_2: "ஒவ்வொரு விவசாயிக்கும்",
    hero_title_2: "நவீன ட்ரோன்கள், பாரம்பரிய பராமரிப்பு.",
    hero_sub_2: "நாங்கள் பறக்கும் ஒவ்வொரு கிராமத்திலும் பயிற்சி பெற்ற பைலட்டுகள் மற்றும் விவசாயிகளுக்கு முன்னுரிமை அளிக்கும் சேவை.",
    hero_eyebrow_3: "கைமுறையை விட வேகமானது",
    hero_title_3: "வெறும் 7 நிமிடங்களில் ஒரு ஏக்கர்.",
    hero_sub_3: "குறுகிய காலத்தில் அதிக நிலப்பரப்பை தெளிக்கவும் — ஆட்கள் பற்றாக்குறை இல்லை, வீணாவதில்லை.",
    hero_btn_book: "முன்பதிவு செய்க",
    hero_btn_services: "எங்கள் சேவைகள்",
    about_badge: "வயல் விமானி பற்றி",
    about_title: "உங்கள் வயலுக்கு வானத்தைக் கொண்டு வருகிறோம்.",
    about_desc_1: "வயல் விமானி — அதாவது 'வயலில் பறக்கும் விமானம்' — விவசாயிகளுக்கு முன்னுரிமை அளிக்கும் ஒரு ட்ரோன் சேவையாகும். இது விவசாயிகள் சிறப்பாக தெளிக்கவும், அதிகமாக சேமிக்கவும், நம்பிக்கையுடன் வளரவும் உதவுகிறது. நாங்கள் சான்றளிக்கப்பட்ட பைலட்டுகளையும் நவீன விவசாய ட்ரோன்களையும் இணைத்து உங்கள் வீட்டு வாசலிலேயே துல்லியமான, பாதுகாப்பான மற்றும் மலிவான பயிர் பராமரிப்பை வழங்குகிறோம்.",
    about_desc_2: "நெல் மற்றும் கரும்பு முதல் பருத்தி மற்றும் பருப்பு வகைகள் வரை, உங்கள் பயிர் மற்றும் உங்கள் வயலுக்கு ஏற்ப ஒவ்வொரு விமானத்தையும் திட்டமிடுகிறோம் — இதனால் ஒவ்வொரு துளியும் பயனளிக்கும்.",
    stat_water_saved_k: "90%",
    stat_water_saved_v: "நீர் சேமிப்பு",
    stat_pesticide_cut_k: "50%+",
    stat_pesticide_cut_v: "பூச்சிக்கொல்லி குறைப்பு",
    stat_avg_time_k: "7 நிமிடம்",
    stat_avg_time_v: "ஏக்கருக்கு சராசரி நேரம்",
    stat_pilots_k: "DGCA",
    stat_pilots_v: "சான்றளிக்கப்பட்ட பைலட்டுகள்",
    service_badge: "எங்கள் சேவை",
    service_title: "துல்லியமான பயிர் தெளிப்பு",
    service_desc: "ட்ரோன் மூலம் தெளிக்கப்படும் பூச்சிக்கொல்லிகள், பூஞ்சைக் கொல்லிகள் மற்றும் ஊட்டச்சத்து தெளிப்புகள் — உங்கள் பயிர் மற்றும் வயலுக்கு ஏற்ப அளவிடப்படுகிறது.",
    service_price: "ஏக்கருக்கு ₹400 முதல் (துல்லிய விவசாயம் ஏக்கருக்கு ₹500)",
    service_specs: "10 லிட்டர் தொட்டி · ~7 நிமிடங்களில் 1 ஏக்கர்",
    benefit_water_title: "90% குறைவான நீர்",
    benefit_water_desc: "மிகக் குறைந்த அளவிலான தெளித்தல் கைமுறை முறைகளை விட மிகக் குறைந்த நீரையேப் பயன்படுத்துகிறது.",
    benefit_coverage_title: "சீரான பரவல்",
    benefit_coverage_desc: "ஜி.பி.எஸ்-வழிகாட்டப்பட்ட விமானப் பாதைகள் ஒவ்வொரு இலையும் சமமான, அளவிடப்பட்ட அளவைப் பெறுவதை உறுதி செய்கின்றன.",
    benefit_speed_title: "10 மடங்கு வேகமானது",
    benefit_speed_desc: "7 நிமிடங்களில் 1 ஏக்கர் தெளிக்கவும் — பூச்சி தாக்குதல் நேரங்களில் மிகவும் பயனுள்ளது.",
    benefit_safety_title: "உங்களுக்கு பாதுகாப்பானது",
    benefit_safety_desc: "விவசாயிகளுக்கு ரசாயனங்களின் பாதிப்பு இல்லை. ஈரமான பயிர்களில் நடக்க வேண்டிய அவசியமில்லை.",
    benefit_yield_title: "சிறந்த மகசூல்",
    benefit_yield_desc: "துல்லியமான அளவு நன்மை செய்யும் பூச்சிகளைப் பாதுகாக்கிறது மற்றும் பயிர் ஆரோக்கியத்தை மேம்படுத்துகிறது.",
    benefit_cost_title: "குறைந்த செலவுகள்",
    benefit_cost_desc: "கூலி, நீர் மற்றும் ரசாயனங்களைச் சேமிக்கவும் — பறந்த ஏக்கருக்கு மட்டுமே பணம் செலுத்துங்கள்.",
    cta_title: "உங்கள் வயலில் தெளிக்கத் தயாரா?",
    cta_desc: "60 வினாடிகளில் ஒரு நேரத்தை முன்பதிவு செய்யுங்கள். ஒரு மணி நேரத்திற்குள் தொலைபேசி மூலம் உறுதிப்படுத்துவோம்.",
    booking_title: "ட்ரோன் தெளிப்பை முன்பதிவு செய்க",
    booking_name: "விவசாயி பெயர் *",
    booking_name_placeholder: "உங்கள் முழு பெயர்",
    booking_phone: "தொலைபேசி எண் *",
    booking_phone_placeholder: "10-இலக்க மொபைல் எண்",
    booking_email: "மின்னஞ்சல் (விருப்பம்)",
    booking_location: "பண்ணை இருப்பிடம்",
    booking_use_location: "தற்போதைய இருப்பிடத்தைப் பயன்படுத்து",
    booking_map_tip: "வரைபடத்தில் தட்டி உங்கள் பண்ணை இருப்பிடத்தை கைமுறையாக மாற்றவும்.",
    booking_village: "கிராமம் *",
    booking_taluk: "தாலுகா *",
    booking_district: "மாவட்டம் *",
    booking_farm_address: "பண்ணை முகவரி *",
    booking_address_placeholder: "அடையாளம், சர்வே எண், வழிகள்",
    booking_crop_type: "பயிர் வகை *",
    booking_crop_placeholder: "நெல், கரும்பு...",
    booking_farm_area: "பண்ணை பரப்பளவு *",
    booking_unit: "அலகு *",
    booking_tank_mix: "டேங்க் மிக்ஸ் தேவையா *",
    booking_date: "விருப்பமான தேதி *",
    booking_time: "விருப்பமான நேரம் *",
    booking_notes: "கூடுதல் குறிப்புகள்",
    booking_notes_placeholder: "எங்கள் பைலட் தெரிந்து கொள்ள வேண்டியவை",
    booking_confirm: "முன்பதிவை உறுதி செய்",
    booking_submitting: "சமர்ப்பிக்கிறது...",
    booking_consent: "சமர்ப்பிப்பதன் மூலம், எங்கள் குழு உங்களைத் தொடர்பு கொள்ள ஒப்புக்கொள்கிறீர்கள்.",
    success_title: "முன்பதிவு உறுதி செய்யப்பட்டது!",
    success_desc: "நேரத்தை உறுதிப்படுத்த எங்கள் குழு விரைவில் உங்களை அழைக்கும்.",
    success_id: "உங்கள் முன்பதிவு ஐடி",
    success_call: "எங்களை அழைக்கவும்",
    success_done: "முடிந்தது",
    footer_desc: "விவசாயிகளுக்கு முன்னுரிமை அளிக்கும் ட்ரோன் தெளிப்பு. நவீன தொழில்நுட்பம், பாரம்பரிய பராமரிப்பு — ஒவ்வொரு வயலுக்கும், ஒவ்வொரு பருவத்திற்கும்.",
    footer_links: "விரைவு இணைப்புகள்",
    footer_contact: "தொடர்பு கொள்ள",
    footer_rights: "வயல் விமானி. அனைத்து உரிமைகளும் பாதுகாக்கப்பட்டவை.",
    option_yes: "ஆம்",
    option_no: "இல்லை",
    unit_acres: "ஏக்கர்",
    unit_cents: "சென்ட்",
    unit_hectare: "ஹெக்டேர்",
    unit_tank: "தொட்டி",
    booking_service_type: "சேவை வகை *",
    service_type_standard: "சாதாரண தெளிப்பு (ஏக்கருக்கு ₹400 முதல்)",
    service_type_precision: "துல்லிய விவசாயம் (ஏக்கருக்கு ₹500)",
    validation_required: "தேவை",
    validation_phone: "சரியான 10-இலக்க எண்ணை உள்ளிடவும்",
    validation_email: "தவறான மின்னஞ்சல் முகவரி",
    validation_date: "தேதி கடந்த காலமாக இருக்க முடியாது"
  }
};

interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: (key: TranslationKey) => string;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const [language, setLanguageState] = useState<Language>("en");

  useEffect(() => {
    const saved = localStorage.getItem("vayal_vimani_lang") as Language;
    if (saved === "en" || saved === "ta") {
      setLanguageState(saved);
    }
  }, []);

  const setLanguage = (lang: Language) => {
    setLanguageState(lang);
    localStorage.setItem("vayal_vimani_lang", lang);
  };

  const t = (key: TranslationKey): string => {
    return translations[language][key] || translations["en"][key] || key;
  };

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error("useLanguage must be used within a LanguageProvider");
  }
  return context;
}
