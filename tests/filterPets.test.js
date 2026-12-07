import assert from 'node:assert/strict';
import test from 'node:test';
import { filterPets } from '../src/filterPets.js';

const dog = { name: 'Maple', species: 'Dog' };
const cat = { name: 'Mochi', species: 'Cat' };
const pets = [dog, cat];

test('All pets displays every listing in order', () => {
  assert.deepEqual(filterPets(pets, 'All pets'), pets);
});

test('Dogs and Cats display only the selected species', () => {
  assert.deepEqual(filterPets(pets, 'Dogs'), [dog]);
  assert.deepEqual(filterPets(pets, 'Cats'), [cat]);
});

test('Empty results remain an empty list', () => {
  assert.deepEqual(filterPets([], 'Cats'), []);
});
