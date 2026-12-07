export function filterPets(pets, filter) {
  return filter === 'All pets' ? pets : pets.filter(pet => pet.species + 's' === filter);
}
