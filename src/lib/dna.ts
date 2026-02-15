import { GeneticProfile, GeneMarker } from '@/types'
import { variantDb } from './variantDb'

// Very small VCF parser: extracts variant IDs or chr:pos_ref/alt
export function parseVCF(content: string): string[] {
  const lines = content.split(/\r?\n/)
  const markers: string[] = []

  for (const line of lines) {
    if (!line || line.startsWith('#')) continue
    const cols = line.split('\t')
    // VCF: CHROM POS ID REF ALT ...
    const chrom = cols[0]
    const pos = cols[1]
    const id = cols[2]
    const ref = cols[3]
    const alt = cols[4]

    if (id && id !== '.') {
      markers.push(id)
    } else if (chrom && pos && ref && alt) {
      markers.push(`${chrom}:${pos}_${ref}/${alt}`)
    }
  }

  return markers
}

// 23andMe simple parser: tab delimited rsid \t genotype lines (header may exist)
export function parse23andMe(content: string): string[] {
  const lines = content.split(/\r?\n/)
  const markers: string[] = []

  for (const line of lines) {
    if (!line) continue
    if (line.startsWith('#')) continue
    const cols = line.split('\t')
    // format: rsid \t chromosome \t position \t genotype
    if (cols.length >= 4) {
      const rsid = cols[0]
      const genotype = cols[3]
      if (rsid && rsid.startsWith('rs')) {
        markers.push(`${rsid}:${genotype}`)
      }
    }
  }

  return markers
}

// Map markers to a minimal GeneticProfile structure using a simple rule-based approach.
// Uses curated `variantDb` when rsIDs match; otherwise falls back to heuristics.
export function mapMarkersToGeneticProfile(markers: string[]): GeneticProfile {
  const genes: Record<string, GeneMarker> = {}
  const riskScores: Record<string, number> = {}
  const predispositions: string[] = []

  for (const m of markers) {
    if (m.startsWith('rs')) {
      const rsid = m.split(':')[0]
      const genotype = m.split(':')[1] || 'unknown'

      if (variantDb[rsid]) {
        const entry = variantDb[rsid]
        const geneKey = entry.gene
        genes[geneKey] = {
          gene: geneKey,
          mutation: rsid + (genotype ? `:${genotype}` : ''),
          effect: entry.effect,
          medicines: entry.medicines
        }
        riskScores[geneKey] = 0.5
        predispositions.push(`${entry.gene}: ${entry.effect}`)
      } else {
        const gene = `GENE_${rsid.replace('rs', '')}`
        genes[gene] = {
          gene,
          mutation: genotype,
          effect: 'unknown',
          medicines: []
        }
        riskScores[gene] = 0.1
      }
    } else {
      // chr:pos_ref/alt
      const parts = m.split(':')
      const id = parts[0]
      const gene = `LOC_${id}`
      genes[gene] = {
        gene,
        mutation: m,
        effect: 'unknown',
        medicines: []
      }
      riskScores[gene] = 0.05
    }
  }

  return {
    genes,
    riskScores,
    predispositions
  }
}
