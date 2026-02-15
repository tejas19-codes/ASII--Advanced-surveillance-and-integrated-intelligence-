import { mapMarkersToGeneticProfile } from '../src/lib/dna'

describe('Variant mapping', () => {
  test('maps curated rsIDs to known genes and medicines', () => {
    const markers = ['rs4244285:AA', 'rs4149056:CT']
    const profile = mapMarkersToGeneticProfile(markers)
    expect(profile.genes['CYP2C19']).toBeDefined()
    expect(profile.genes['SLCO1B1']).toBeDefined()
    expect(profile.genes['CYP2C19'].medicines).toContain('clopidogrel')
    expect(profile.genes['SLCO1B1'].medicines).toContain('simvastatin')
  })
})
