import { useState, type FormEvent } from 'react';
import { CheckCircle2, MapPin, MessageCircle, PhoneCall, X } from 'lucide-react';
import { BUSINESS_INFO, CATEGORIES } from '../data/services';
import {
  buildPhoneUrl,
  validateTripInquiry,
  type TripInquiryValidationResult,
} from '../utils/booking';

interface TripPlannerFormProps {
  selectedTripItems: string[];
  onRemoveTripItem: (title: string) => void;
  onClearTripItems: () => void;
}

export function TripPlannerForm({
  selectedTripItems,
  onRemoveTripItem,
  onClearTripItems,
}: TripPlannerFormProps) {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [travelDate, setTravelDate] = useState('');
  const [guests, setGuests] = useState('2');
  const [selectedCategories, setSelectedCategories] = useState<string[]>([
    'Sightseeing',
    'Desert Camp',
  ]);
  const [notes, setNotes] = useState('');
  const [errors, setErrors] = useState<TripInquiryValidationResult['errors']>({});
  const [submittedWhatsappUrl, setSubmittedWhatsappUrl] = useState<string | null>(null);

  const toggleCategory = (categoryName: string) => {
    setSelectedCategories((prev) =>
      prev.includes(categoryName)
        ? prev.filter((item) => item !== categoryName)
        : [...prev, categoryName]
    );
    setErrors((prev) => ({ ...prev, categories: undefined }));
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const result = validateTripInquiry({
      name,
      phone,
      travelDate,
      guests,
      categories: selectedCategories,
      selectedItems: selectedTripItems,
      notes,
    });

    if (!result.valid) {
      setErrors(result.errors);
      setSubmittedWhatsappUrl(null);
      return;
    }

    setErrors({});
    setSubmittedWhatsappUrl(result.whatsappUrl ?? null);
  };

  const handleReset = () => {
    setName('');
    setPhone('');
    setTravelDate('');
    setGuests('2');
    setSelectedCategories(['Sightseeing', 'Desert Camp']);
    setNotes('');
    setErrors({});
    setSubmittedWhatsappUrl(null);
  };

  return (
    <section id="plan-trip" className="scroll-mt-20 sm:scroll-mt-24 py-12 sm:py-18">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="soft-card rounded-[32px] p-7 sm:p-10 lg:p-12 grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* Left Guidance & Direct Desk Details */}
          <div className="lg:col-span-5">
            <p className="text-xs font-medium text-[#8E5B13] tracking-wide mb-2">
              Custom Jaisalmer &amp; Rajasthan Itinerary
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#1E1A16] tracking-tight [text-wrap:balance]">
              Tell us your dates and we will craft your desert plan.
            </h2>
            <p className="mt-3 text-sm sm:text-base text-[#5C5247] leading-relaxed">
              Combine any Jaisalmer landmarks, desert camps, Pan-Rajasthan cities, or chauffeur-driven
              vehicles into one transparent local quote from Shekhawat Tours and Travels.
            </p>

            <div className="mt-8 pt-6 border-t border-[#ECE4D8] space-y-4 text-sm text-[#5C5247]">
              <div>
                <p className="text-xs font-medium text-[#7C7165]">Direct Phone &amp; WhatsApp</p>
                <p className="mt-1 text-base font-semibold text-[#1E1A16] tabular-nums">
                  {BUSINESS_INFO.phoneDisplay}
                </p>
              </div>
              <div>
                <p className="text-xs font-medium text-[#7C7165]">Jaisalmer Office</p>
                <p className="mt-1 text-[#1E1A16]">{BUSINESS_INFO.address}</p>
              </div>
              <div>
                <p className="text-xs font-medium text-[#7C7165]">Desk Hours</p>
                <p className="mt-1 text-[#1E1A16]">{BUSINESS_INFO.hours}</p>
              </div>
            </div>

            <div className="mt-7 flex flex-wrap gap-3">
              <a
                href={buildPhoneUrl()}
                className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-[#1E1A16] bg-[#EFE9DF] hover:bg-[#E4DACB] rounded-xl transition-colors whitespace-nowrap"
              >
                <PhoneCall className="w-4 h-4 text-[#8E5B13]" aria-hidden="true" />
                <span>Call Desk Directly</span>
              </a>
            </div>
          </div>

          {/* Right Form or Confirmed WhatsApp Summary */}
          <div className="lg:col-span-7">
            {submittedWhatsappUrl ? (
              <div
                role="status"
                aria-live="polite"
                className="rounded-3xl bg-[#F4EFE5] p-7 sm:p-9 text-left"
              >
                <div className="inline-flex items-center gap-2 text-[#15803D] font-semibold text-sm">
                  <CheckCircle2 className="w-5 h-5" aria-hidden="true" />
                  <span>Your Jaisalmer Trip Summary Is Ready</span>
                </div>
                <h3 className="mt-3 font-display text-2xl sm:text-3xl font-semibold text-[#1E1A16]">
                  Thank you, {name.trim()}.
                </h3>
                <p className="mt-2 text-sm text-[#5C5247] leading-relaxed">
                  We have prepared your custom itinerary inquiry for{' '}
                  <span className="font-semibold text-[#1E1A16]">{guests} travelers</span>
                  {selectedCategories.length > 0 && (
                    <>
                      {' '}
                      covering{' '}
                      <span className="font-semibold text-[#1E1A16]">
                        {selectedCategories.join(', ')}
                      </span>
                    </>
                  )}
                  {selectedTripItems.length > 0 && (
                    <>
                      {' '}
                      including{' '}
                      <span className="font-semibold text-[#1E1A16]">
                        {selectedTripItems.join(', ')}
                      </span>
                    </>
                  )}
                  . Tap below to send it directly to Shekhawat Tours and Travels on WhatsApp for
                  immediate itinerary details, or call our desk now.
                </p>

                <div className="mt-6 flex flex-wrap items-center gap-3">
                  <a
                    href={submittedWhatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    data-testid="submitted-whatsapp-link"
                    className="inline-flex items-center gap-2 px-6 py-3 text-sm font-semibold text-white bg-[#15803D] hover:bg-[#166534] rounded-xl shadow-sm transition-colors whitespace-nowrap"
                  >
                    <MessageCircle className="w-4 h-4" aria-hidden="true" />
                    <span>Send Plan on WhatsApp</span>
                  </a>

                  <a
                    href={buildPhoneUrl()}
                    className="inline-flex items-center gap-2 px-5 py-3 text-sm font-semibold text-[#1E1A16] bg-[#FDFBF7] hover:bg-[#EFE9DF] rounded-xl shadow-sm transition-colors whitespace-nowrap"
                  >
                    <PhoneCall className="w-4 h-4 text-[#8E5B13]" aria-hidden="true" />
                    <span>Call {BUSINESS_INFO.phoneDisplay}</span>
                  </a>

                  <button
                    type="button"
                    onClick={handleReset}
                    className="px-4 py-3 text-xs font-medium text-[#6B5F52] hover:text-[#1E1A16] underline underline-offset-4 cursor-pointer"
                  >
                    Edit Inquiry
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-5">
                {/* Places & Experiences Added via "Include in Trip" */}
                {selectedTripItems.length > 0 && (
                  <div
                    data-testid="selected-trip-items-box"
                    className="rounded-2xl bg-[#F4EFE5] p-4 border border-[#E5D7BF]"
                  >
                    <div className="flex items-center justify-between gap-2 mb-2.5">
                      <p className="text-xs font-semibold text-[#8E5B13] inline-flex items-center gap-1.5">
                        <MapPin className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>
                          Included in Your Trip ({selectedTripItems.length})
                        </span>
                      </p>
                      <button
                        type="button"
                        onClick={onClearTripItems}
                        className="text-xs font-medium text-[#7C7165] hover:text-[#1E1A16] underline underline-offset-2 cursor-pointer"
                      >
                        Clear all
                      </button>
                    </div>
                    <div className="flex flex-wrap gap-2">
                      {selectedTripItems.map((title) => (
                        <span
                          key={title}
                          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-[#FDFBF7] text-xs font-medium text-[#1E1A16] shadow-xs"
                        >
                          <span>{title}</span>
                          <button
                            type="button"
                            onClick={() => onRemoveTripItem(title)}
                            aria-label={`Remove ${title} from trip plan`}
                            className="text-[#7C7165] hover:text-[#B91C1C] transition-colors cursor-pointer"
                          >
                            <X className="w-3.5 h-3.5" />
                          </button>
                        </span>
                      ))}
                    </div>
                  </div>
                )}

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="planner-name"
                      className="block text-xs font-medium text-[#5C5247] mb-1.5"
                    >
                      Your Name
                    </label>
                    <input
                      id="planner-name"
                      type="text"
                      value={name}
                      onChange={(e) => {
                        setName(e.target.value);
                        setErrors((prev) => ({ ...prev, name: undefined }));
                      }}
                      placeholder="e.g. Aarav Mehta"
                      aria-invalid={Boolean(errors.name)}
                      className="w-full soft-inset rounded-xl px-4 py-3 text-sm text-[#1E1A16] placeholder:text-[#8E8274] border border-transparent focus:border-[#C68B2C]/50 focus:bg-[#FDFBF7] transition-colors"
                    />
                    {errors.name && (
                      <p role="alert" className="mt-1.5 text-xs font-medium text-[#B91C1C]">
                        {errors.name}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="planner-phone"
                      className="block text-xs font-medium text-[#5C5247] mb-1.5"
                    >
                      Phone / WhatsApp Number
                    </label>
                    <input
                      id="planner-phone"
                      type="tel"
                      value={phone}
                      onChange={(e) => {
                        setPhone(e.target.value);
                        setErrors((prev) => ({ ...prev, phone: undefined }));
                      }}
                      placeholder="+91 98XXX XXXXX"
                      aria-invalid={Boolean(errors.phone)}
                      className="w-full soft-inset rounded-xl px-4 py-3 text-sm text-[#1E1A16] placeholder:text-[#8E8274] border border-transparent focus:border-[#C68B2C]/50 focus:bg-[#FDFBF7] transition-colors"
                    />
                    {errors.phone && (
                      <p role="alert" className="mt-1.5 text-xs font-medium text-[#B91C1C]">
                        {errors.phone}
                      </p>
                    )}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="planner-date"
                      className="block text-xs font-medium text-[#5C5247] mb-1.5"
                    >
                      Preferred Arrival Date (Optional)
                    </label>
                    <input
                      id="planner-date"
                      type="date"
                      value={travelDate}
                      onChange={(e) => setTravelDate(e.target.value)}
                      className="w-full soft-inset rounded-xl px-4 py-3 text-sm text-[#1E1A16] border border-transparent focus:border-[#C68B2C]/50 focus:bg-[#FDFBF7] transition-colors"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="planner-guests"
                      className="block text-xs font-medium text-[#5C5247] mb-1.5"
                    >
                      Number of Travelers
                    </label>
                    <input
                      id="planner-guests"
                      type="number"
                      min={1}
                      max={100}
                      value={guests}
                      onChange={(e) => {
                        setGuests(e.target.value);
                        setErrors((prev) => ({ ...prev, guests: undefined }));
                      }}
                      aria-invalid={Boolean(errors.guests)}
                      className="w-full soft-inset rounded-xl px-4 py-3 text-sm text-[#1E1A16] tabular-nums border border-transparent focus:border-[#C68B2C]/50 focus:bg-[#FDFBF7] transition-colors"
                    />
                    {errors.guests && (
                      <p role="alert" className="mt-1.5 text-xs font-medium text-[#B91C1C]">
                        {errors.guests}
                      </p>
                    )}
                  </div>
                </div>

                {/* Multi-select services across all 8 categories */}
                <fieldset>
                  <legend className="block text-xs font-medium text-[#5C5247] mb-2">
                    Services Needed
                  </legend>
                  <div className="flex flex-wrap gap-2">
                    {CATEGORIES.map((category) => {
                      const active = selectedCategories.includes(category.name);
                      return (
                        <button
                          key={category.id}
                          type="button"
                          onClick={() => toggleCategory(category.name)}
                          aria-pressed={active}
                          className={`px-3.5 py-2 text-xs sm:text-sm font-medium rounded-xl transition-colors cursor-pointer whitespace-nowrap ${
                            active
                              ? 'bg-[#1E1A16] text-[#FDFBF7] shadow-sm'
                              : 'bg-[#EFE9DF] text-[#5C5247] hover:bg-[#E5DDD0] hover:text-[#1E1A16]'
                          }`}
                        >
                          {category.name}
                        </button>
                      );
                    })}
                  </div>
                  {errors.categories && (
                    <p role="alert" className="mt-1.5 text-xs font-medium text-[#B91C1C]">
                      {errors.categories}
                    </p>
                  )}
                </fieldset>

                <div>
                  <label
                    htmlFor="planner-notes"
                    className="block text-xs font-medium text-[#5C5247] mb-1.5"
                  >
                    Special Requests (Optional)
                  </label>
                  <textarea
                    id="planner-notes"
                    rows={3}
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    placeholder="e.g. Airport pickup, honeymoon tent decoration, quiet Khuri dunes, Innova Crysta to Jodhpur..."
                    className="w-full soft-inset rounded-xl px-4 py-3 text-sm text-[#1E1A16] placeholder:text-[#8E8274] border border-transparent focus:border-[#C68B2C]/50 focus:bg-[#FDFBF7] transition-colors resize-y"
                  />
                </div>

                <div className="pt-1 flex flex-wrap items-center gap-4">
                  <button
                    type="submit"
                    className="inline-flex items-center justify-center gap-2 px-6 py-3 text-sm font-semibold text-white bg-[#A56A14] hover:bg-[#8A560E] rounded-xl shadow-[0_8px_18px_-6px_rgba(165,106,20,0.45)] transition-colors cursor-pointer whitespace-nowrap"
                  >
                    Prepare Jaisalmer Quote
                  </button>
                  <span className="text-xs text-[#7C7165]">
                    Instant WhatsApp summary · Zero advance required to enquire
                  </span>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
