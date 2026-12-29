import test from 'node:test'
import assert from 'node:assert/strict'
import { properties } from '../src/data/properties.ts'
import { emptyFilters, filterProperties, readFilters } from '../src/utils/propertyFilters.ts'

test('category pages return only the matching transaction and category', () => {
  for (const page of ['land', 'sale', 'rent']) {
    const results = filterProperties(properties, page, emptyFilters)
    assert.equal(results.length, 2)
    assert.ok(results.every(p => page === 'land' ? p.category === 'land' : p.category === 'house' && p.transaction === page))
  }
})

test('search and filters combine', () => {
  const filters = { ...emptyFilters, query: 'private', location: 'Umusadege', bedrooms: '1', max: '500000' }
  assert.deepEqual(filterProperties(properties, 'rent', filters).map(p => p.id), ['grove-studio'])
  assert.equal(filterProperties(properties, 'rent', { ...filters, min: '600000' }).length, 0)
})

test('search supports names, addresses, categories and keywords', () => {
  for (const query of ['Cedar Court', 'Kwale', 'houses for sale', 'parking']) {
    assert.ok(filterProperties(properties, 'all', { ...emptyFilters, query }).length > 0, query)
  }
  assert.equal(filterProperties(properties, 'all', { ...emptyFilters, query: 'unavailablexyz' }).length, 0)
})

test('room thresholds and property types filter correctly', () => {
  assert.deepEqual(filterProperties(properties, 'all', { ...emptyFilters, bedrooms: '3', type: 'Residential' }).map(p => p.id), ['cedar-bungalow'])
  assert.deepEqual(filterProperties(properties, 'all', { ...emptyFilters, bathrooms: '4+' }).map(p => p.id), ['olive-residence'])
  assert.equal(filterProperties(properties, 'land', { ...emptyFilters, location: 'Abbi', max: '9000000' }).length, 1)
  assert.equal(readFilters(new URLSearchParams('query=Kwale&bedrooms=2')).bedrooms, '2')
})
