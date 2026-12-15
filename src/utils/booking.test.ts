import assert from 'node:assert/strict';
import test from 'node:test';
import { BUSINESS_INFO, CATEGORIES, SERVICES } from '../data/services.ts';
import {
  buildPhoneUrl,
  buildWhatsAppUrl,
  filterServices,
  getSubCategoriesForCategory,
  toggleTripItem,
  validateTripInquiry,
} from './booking.ts';

test('catalog covers all 8 divisions, 15 sightseeing landmarks, 6 Rajasthan cities, zero Solanki, and zero prices', () => {
  assert.equal(CATEGORIES.length, 8);
  assert.equal(BUSINESS_INFO.name, 'Shekhawat Tours and Travels');
  assert.equal(BUSINESS_INFO.whatsappNumber, '916367931284');

  for (const category of CATEGORIES) {
    const subCategories = getSubCategoriesForCategory(SERVICES, category.id);
    assert.ok(
      subCategories.length >= 2,
      `Expected category ${category.name} to have nested sub-categories`
    );
  }

  const sightseeingItems = SERVICES.filter((s) => s.categoryId === 'sightseeing');
  assert.equal(sightseeingItems.length, 15, 'Expected all 15 Jaisalmer landmarks in Sightseeing');

  const rajasthanItems = SERVICES.filter(
    (s) => s.categoryId === 'exotic-tours' && s.subCategory === 'Pan-Rajasthan Circuits'
  );
  assert.equal(rajasthanItems.length, 6, 'Expected all 6 Pan-Rajasthan royal cities');

  const fleetItems = SERVICES.filter((s) => s.categoryId === 'taxi');
  assert.equal(fleetItems.length, 6, 'Expected all 6 premium fleet vehicles');

  for (const item of SERVICES) {
    assert.ok(item.photos.length >= 1, `Expected photos on ${item.title}`);
    assert.ok(item.insiderTip.length > 10, `Expected insiderTip on ${item.title}`);
    assert.ok(item.timings.length > 5, `Expected timings on ${item.title}`);
    assert.ok(item.location.length > 3, `Expected location on ${item.title}`);
    assert.equal('priceFrom' in item, false, `Expected no priceFrom field on ${item.title}`);
    const fullText = `${item.title} ${item.tagline} ${item.description} ${item.insiderTip}`;
    assert.ok(!/solanki/i.test(fullText), `Found legacy name Solanki in ${item.title}`);
    assert.ok(!/₹/.test(fullText), `Found currency symbol ₹ in ${item.title}`);
  }
});

test('buildWhatsAppUrl and buildPhoneUrl format direct contact links with Shekhawat Tours and Travels', () => {
  const waUrl = buildWhatsAppUrl({
    serviceTitle: 'Jaisalmer Fort (Sonar Quila)',
    categoryName: 'Sightseeing',
    subCategory: 'Fort & Havelis',
  });

  assert.ok(waUrl.startsWith(`https://wa.me/${BUSINESS_INFO.whatsappNumber}?text=`));
  const decoded = decodeURIComponent(waUrl.split('?text=')[1]);
  assert.match(decoded, /Shekhawat Tours and Travels/);
  assert.match(decoded, /Jaisalmer Fort \(Sonar Quila\)/);
  assert.match(decoded, /Sightseeing/);
  assert.equal(buildPhoneUrl('+91 63679 31284'), 'tel:+916367931284');
});

test('toggleTripItem adds and removes destinations cleanly without duplicates', () => {
  const afterAdd = toggleTripItem([], 'Jaisalmer Fort (Sonar Quila)');
  assert.deepEqual(afterAdd, ['Jaisalmer Fort (Sonar Quila)']);

  const afterSecond = toggleTripItem(afterAdd, 'Patwon Ki Haveli');
  assert.deepEqual(afterSecond, ['Jaisalmer Fort (Sonar Quila)', 'Patwon Ki Haveli']);

  const afterRemove = toggleTripItem(afterSecond, 'Jaisalmer Fort (Sonar Quila)');
  assert.deepEqual(afterRemove, ['Patwon Ki Haveli']);
});

test('filterServices supports category, sub-category, and search queries across landmarks and cities', () => {
  const borderPlaces = filterServices(SERVICES, {
    categoryId: 'sightseeing',
    subCategory: 'Border & War Heritage',
  });
  assert.equal(borderPlaces.length, 3);
  assert.ok(borderPlaces.some((s) => s.title.includes('Longewala')));

  const jaipurMatches = filterServices(SERVICES, {
    categoryId: 'all',
    searchQuery: 'Hawa Mahal',
  });
  assert.equal(jaipurMatches.length, 1);
  assert.equal(jaipurMatches[0].title, 'Jaipur');
});

test('validateTripInquiry accepts selected places and embeds them in WhatsApp quote URL', () => {
  const valid = validateTripInquiry({
    name: 'Priya Sharma',
    phone: '+91 98290 12345',
    travelDate: '2026-12-20',
    guests: '4',
    categories: ['Sightseeing'],
    selectedItems: ['Jaisalmer Fort (Sonar Quila)', 'Patwon Ki Haveli'],
    notes: 'Include Innova Crysta from airport',
  });
  assert.equal(valid.valid, true);
  assert.ok(valid.whatsappUrl);
  const decoded = decodeURIComponent(valid.whatsappUrl!.split('?text=')[1]);
  assert.match(decoded, /Priya Sharma/);
  assert.match(decoded, /Jaisalmer Fort \(Sonar Quila\)/);
  assert.match(decoded, /Patwon Ki Haveli/);
});
