import { parseVCF, parse23andMe, mapMarkersToGeneticProfile } from '../src/lib/dna'

describe('DNA parsers', () => {
  test('parseVCF extracts ids and chr:pos', () => {
    const vcf = `##fileformat=VCFv4.2\n#CHROM\tPOS\tID\tREF\tALT\n1\t12345\trs12345\tA\tG` 
    const markers = parseVCF(vcf)
    expect(markers.length).toBeGreaterThan(0)
    expect(markers[0]).toBe('rs12345')
  })

  test('parse23andMe extracts rsid with genotype', () => {
    const content = `# This is a header\nrs12345\t1\t12345\tAA` 
    const markers = parse23andMe(content)
    expect(markers.length).toBe(1)
    expect(markers[0]).toContain('rs12345')
  })

  test('mapMarkersToGeneticProfile produces structure', () => {
    const markers = ['rs12345:AA', '1:12345_A/G']
    const profile = mapMarkersToGeneticProfile(markers)
    expect(profile.genes).toBeDefined()
    expect(Object.keys(profile.genes).length).toBeGreaterThan(0)
    expect(profile.riskScores).toBeDefined()
  })
})
