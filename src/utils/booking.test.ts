import test from 'node:test';
import assert from 'node:assert/strict';
import { CATEGORIES, SERVICES } from '../data/services';
import {
  buildPhoneUrl,
  buildWhatsAppUrl,
  filterServices,
  getSubCategoriesForCategory,
  validateTripInquiry,
} from './booking';

test('catalog contains all 8 requested Jaisalmer categories with sub-categories', () => {
  const expectedNames = [
    'Camel Safari',
    'Desert Camp',
    'Sightseeing',
    'Adventure',
    'Exotic Tours',
    'Special Events',
    'Hotel',
    'Taxi',
  ];
  assert.deepEqual(
    CATEGORIES.map((c) => c.name),
    expectedNames
  );

  for (const category of CATEGORIES) {
    const subs = getSubCategoriesForCategory(SERVICES, category.id);
    assert.ok(
      subs.length >= 3,
      `Expected category "${category.name}" to have at least 3 sub-categories, got ${subs.length}`
    );
  }
});

test('buildWhatsAppUrl includes business name and specific service details', () => {
  const url = buildWhatsAppUrl({
    serviceTitle: 'Golden Sunset Camel Safari',
    categoryName: 'Camel Safari',
    subCategory: 'Sunset Safari',
  });
  assert.ok(url.startsWith('https://wa.me/916367931284?text='));
  const decoded = decodeURIComponent(url.split('?text=')[1]);
  assert.match(decoded, /Shekhawat Tours and Travels/);
  assert.match(decoded, /Golden Sunset Camel Safari/);
  assert.match(decoded, /Camel Safari/);
});

test('buildPhoneUrl strips formatting and outputs valid tel URI', () => {
  assert.equal(buildPhoneUrl('+91 63679 31284'), 'tel:+916367931284');
});

test('filterServices narrows by category, sub-category, and search query', () => {
  const campItems = filterServices(SERVICES, { categoryId: 'desert-camp' });
  assert.equal(campItems.length, 4);

  const khuriItems = filterServices(SERVICES, {
    categoryId: 'desert-camp',
    subCategory: 'Khuri Dunes Camp',
  });
  assert.equal(khuriItems.length, 1);
  assert.equal(khuriItems[0].id, 'camp-khuri-quiet');

  const longewalaSearch = filterServices(SERVICES, {
    categoryId: 'all',
    searchQuery: 'longewala',
  });
  assert.equal(longewalaSearch.length, 1);
  assert.equal(longewalaSearch[0].categoryId, 'sightseeing');
});

test('validateTripInquiry rejects invalid inputs and accepts complete trip inquiry', () => {
  const invalid = validateTripInquiry({
    name: 'A',
    phone: '123',
    travelDate: '',
    guests: '0',
    categories: [],
    notes: '',
  });
  assert.equal(invalid.valid, false);
  assert.ok(invalid.errors.name);
  assert.ok(invalid.errors.phone);
  assert.ok(invalid.errors.guests);
  assert.ok(invalid.errors.categories);

  const valid = validateTripInquiry({
    name: 'Aarav Sharma',
    phone: '+91 98765 43210',
    travelDate: '2026-12-24',
    guests: '4',
    categories: ['Camel Safari', 'Desert Camp'],
    notes: 'Need airport pickup as well.',
  });
  assert.equal(valid.valid, true);
  assert.deepEqual(valid.errors, {});
  assert.ok(valid.whatsappUrl?.includes('Aarav'));
  assert.ok(valid.whatsappUrl?.includes('Desert%20Camp'));
});
