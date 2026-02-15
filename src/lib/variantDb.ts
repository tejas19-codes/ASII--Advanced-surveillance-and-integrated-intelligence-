// Minimal curated pharmacogenomic mapping for demo purposes.
// In production, replace with a comprehensive ClinVar/PharmGKB dataset.
export const variantDb: Record<string, { gene: string; effect: string; medicines: string[]; recommendation?: string }> = {
  // CYP2C19 *2 (rs4244285) - loss-of-function allele affecting clopidogrel
  rs4244285: { gene: 'CYP2C19', effect: 'loss_of_function', medicines: ['clopidogrel'], recommendation: 'Consider alternative antiplatelet or genotype-guided dosing' },
  // SLCO1B1 rs4149056 - increased statin myopathy risk
  rs4149056: { gene: 'SLCO1B1', effect: 'reduced_function', medicines: ['simvastatin', 'atorvastatin'], recommendation: 'Use lower dose or alternative statin' },
  // CYP2D6 example (rs3892097) allele
  rs3892097: { gene: 'CYP2D6', effect: 'reduced_function', medicines: ['codeine', 'tramadol'], recommendation: 'Avoid prodrugs metabolized by CYP2D6' },
  // CYP2C9 *2 example (rs1799853) affecting warfarin
  rs1799853: { gene: 'CYP2C9', effect: 'reduced_function', medicines: ['warfarin'], recommendation: 'Consider lower initial dosing' }
}
