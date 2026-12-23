import { BUSINESS_INFO, type CategoryId, type ServiceItem } from '../data/services';

export interface WhatsAppMessageParams {
  serviceTitle?: string;
  categoryName?: string;
  subCategory?: string;
  customNote?: string;
}

export interface TripInquiryInput {
  name: string;
  phone: string;
  travelDate: string;
  guests: string;
  categories: string[];
  selectedItems?: string[];
  notes: string;
}

export interface TripInquiryValidationResult {
  valid: boolean;
  errors: Partial<Record<'name' | 'phone' | 'guests' | 'categories', string>>;
  whatsappUrl?: string;
}

export function buildPhoneUrl(phoneRaw: string = BUSINESS_INFO.phoneRaw): string {
  const cleaned = phoneRaw.replace(/[^\d+]/g, '');
  return `tel:${cleaned}`;
}

export function buildWhatsAppUrl(params: WhatsAppMessageParams = {}): string {
  const parts: string[] = [`Namaste ${BUSINESS_INFO.name}!`];

  if (params.serviceTitle) {
    const context = [params.categoryName, params.subCategory].filter(Boolean).join(' · ');
    parts.push(
      context
        ? `I would like to enquire about "${params.serviceTitle}" (${context}) in Jaisalmer.`
        : `I would like to enquire about "${params.serviceTitle}" in Jaisalmer.`
    );
  } else if (params.categoryName) {
    parts.push(`I am interested in your ${params.categoryName} services in Jaisalmer.`);
  } else {
    parts.push('I would like to plan a trip to Jaisalmer and request package details.');
  }

  if (params.customNote && params.customNote.trim().length > 0) {
    parts.push(params.customNote.trim());
  }

  parts.push('Please share availability and itinerary details.');

  const text = encodeURIComponent(parts.join(' '));
  return `https://wa.me/${BUSINESS_INFO.whatsappNumber}?text=${text}`;
}

export function toggleTripItem(currentItems: string[], itemTitle: string): string[] {
  const trimmed = itemTitle.trim();
  if (!trimmed) return currentItems;
  if (currentItems.includes(trimmed)) {
    return currentItems.filter((item) => item !== trimmed);
  }
  return [...currentItems, trimmed];
}

export function getSubCategoriesForCategory(
  services: ServiceItem[],
  categoryId: CategoryId
): string[] {
  const seen = new Set<string>();
  const result: string[] = [];
  for (const item of services) {
    if (item.categoryId === categoryId && !seen.has(item.subCategory)) {
      seen.add(item.subCategory);
      result.push(item.subCategory);
    }
  }
  return result;
}

export function filterServices(
  services: ServiceItem[],
  options: {
    categoryId: CategoryId | 'all';
    subCategory?: string;
    searchQuery?: string;
  }
): ServiceItem[] {
  const query = (options.searchQuery ?? '').trim().toLowerCase();
  const sub = options.subCategory && options.subCategory !== 'All' ? options.subCategory : null;

  return services.filter((item) => {
    if (options.categoryId !== 'all' && item.categoryId !== options.categoryId) {
      return false;
    }
    if (sub && item.subCategory !== sub) {
      return false;
    }
    if (query.length > 0) {
      const haystack = [
        item.title,
        item.badgeLabel,
        item.tagline,
        item.subCategory,
        item.description,
        item.highlightsText,
        item.location,
        item.insiderTip,
        ...item.highlights,
      ]
        .join(' ')
        .toLowerCase();
      return haystack.includes(query);
    }
    return true;
  });
}

export function validateTripInquiry(input: TripInquiryInput): TripInquiryValidationResult {
  const errors: Partial<Record<'name' | 'phone' | 'guests' | 'categories', string>> = {};

  if (input.name.trim().length < 2) {
    errors.name = 'Please enter your full name.';
  }

  const phoneDigits = input.phone.replace(/\D/g, '');
  if (phoneDigits.length < 10 || phoneDigits.length > 15) {
    errors.phone = 'Please enter a valid 10-digit phone or WhatsApp number.';
  }

  const guestCount = Number.parseInt(input.guests, 10);
  if (Number.isNaN(guestCount) || guestCount < 1 || guestCount > 100) {
    errors.guests = 'Enter between 1 and 100 travelers.';
  }

  const hasSelectedItems = (input.selectedItems?.length ?? 0) > 0;
  if (input.categories.length === 0 && !hasSelectedItems) {
    errors.categories = 'Select at least one service category or place.';
  }

  if (Object.keys(errors).length > 0) {
    return { valid: false, errors };
  }

  const summaryLines = [
    `Name: ${input.name.trim()}`,
    `Phone: ${input.phone.trim()}`,
    `Travelers: ${guestCount}`,
    input.travelDate ? `Preferred Date: ${input.travelDate}` : null,
    input.categories.length > 0 ? `Divisions: ${input.categories.join(', ')}` : null,
    hasSelectedItems ? `Places & Experiences: ${input.selectedItems!.join(', ')}` : null,
    input.notes.trim() ? `Notes: ${input.notes.trim()}` : null,
  ].filter(Boolean);

  return {
    valid: true,
    errors: {},
    whatsappUrl: buildWhatsAppUrl({
      customNote: summaryLines.join(' | '),
    }),
  };
}
