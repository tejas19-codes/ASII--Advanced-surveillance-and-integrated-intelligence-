export interface DNADiseaseCorrelation {
  gene: string
  variant: string
  disease: string
  relativeRisk: number
  populationFrequency: number
  mechanism: string
  evidence: {
    level: string
    studies: number
    confidence: number
  }
  clinicalImplications: {
    screening: string[]
    prevention: string[]
    treatment: string[]
    monitoring: string[]
  }
  medications: {
    effective: string[]
    avoid: string[]
    caution: string[]
  }
  lifestyle: {
    recommendations: string[]
    restrictions: string[]
  }
}

export const dnaDiseaseCorrelations: DNADiseaseCorrelation[] = [
  {
    gene: "BRCA1",
    variant: "185delAG",
    disease: "Breast Cancer",
    relativeRisk: 5.5,
    populationFrequency: 0.062,
    mechanism: "Loss of tumor suppressor function leading to impaired DNA repair",
    evidence: {
      level: "Strong",
      studies: 245,
      confidence: 0.95
    },
    clinicalImplications: {
      screening: ["Annual mammography from age 25", "MRI breast screening", "CA-125 blood test"],
      prevention: ["Prophylactic mastectomy", "Prophylactic oophorectomy", "Chemoprevention with tamoxifen"],
      treatment: ["PARP inhibitors", "Targeted therapy", "Immunotherapy"],
      monitoring: ["Quarterly clinical examination", "Annual breast MRI", "Genetic counseling"]
    },
    medications: {
      effective: ["Tamoxifen", "Olaparib", "Pembrolizumab"],
      avoid: ["Hormone replacement therapy", "Estrogen-containing contraceptives"],
      caution: ["Radiation therapy", "Alkylating agents"]
    },
    lifestyle: {
      recommendations: ["Maintain healthy weight", "Regular exercise", "Limit alcohol", "Breastfeeding"],
      restrictions: ["Avoid unnecessary radiation exposure", "Limit hormone therapy"]
    }
  },
  {
    gene: "TP53",
    variant: "R175H",
    disease: "Li-Fraumeni Syndrome",
    relativeRisk: 8.2,
    populationFrequency: 0.001,
    mechanism: "Impaired DNA damage response and tumor suppression",
    evidence: {
      level: "Very Strong",
      studies: 89,
      confidence: 0.98
    },
    clinicalImplications: {
      screening: ["Annual whole-body MRI", "Ultrasound examinations", "Tumor markers"],
      prevention: ["Avoid radiation therapy when possible", "Regular surveillance"],
      treatment: ["Targeted therapy", "Immunotherapy", "Stem cell transplant"],
      monitoring: ["Quarterly comprehensive examination", "Annual imaging studies"]
    },
    medications: {
      effective: ["Checkpoint inhibitors", "Targeted molecular therapy"],
      avoid: ["Radiation therapy", "DNA-damaging chemotherapy"],
      caution: ["Alkylating agents", "Topoisomerase inhibitors"]
    },
    lifestyle: {
      recommendations: ["UV protection", "Healthy diet", "Regular exercise", "Stress management"],
      restrictions: ["Avoid tobacco", "Limit alcohol", "Avoid environmental toxins"]
    }
  },
  {
    gene: "CYP2D6",
    variant: "*4",
    disease: "Drug Metabolism Disorders",
    relativeRisk: 3.1,
    populationFrequency: 0.12,
    mechanism: "Poor metabolizer phenotype affecting drug clearance",
    evidence: {
      level: "Strong",
      studies: 567,
      confidence: 0.92
    },
    clinicalImplications: {
      screening: ["Pharmacogenetic testing", "Drug level monitoring"],
      prevention: ["Alternative medication selection", "Dose adjustment"],
      treatment: ["Personalized dosing", "Therapeutic drug monitoring"],
      monitoring: ["Regular drug level checks", "Adverse effect monitoring"]
    },
    medications: {
      effective: ["Non-CYP2D6 substrates", "Lower doses of CYP2D6 substrates"],
      avoid: ["Codeine", "Tramadol", "Tamoxifen"],
      caution: ["Beta blockers", "Antidepressants", "Antipsychotics"]
    },
    lifestyle: {
      recommendations: ["Medication review with pharmacist", "Regular health checkups"],
      restrictions: ["Avoid over-the-counter medications without consultation"]
    }
  },
  {
    gene: "HLA-B*57:01",
    variant: "57:01",
    disease: "Abacavir Hypersensitivity",
    relativeRisk: 15.8,
    populationFrequency: 0.048,
    mechanism: "Immune-mediated hypersensitivity reaction",
    evidence: {
      level: "Very Strong",
      studies: 123,
      confidence: 0.99
    },
    clinicalImplications: {
      screening: ["HLA-B*57:01 testing before abacavir", "Allergy testing"],
      prevention: ["Avoid abacavir if positive", "Alternative HIV therapy"],
      treatment: ["Discontinue abacavir if reaction", "Supportive care"],
      monitoring: ["Watch for hypersensitivity symptoms", "Regular clinical monitoring"]
    },
    medications: {
      effective: ["Alternative NRTIs", "Integrase inhibitors"],
      avoid: ["Abacavir", "Abacavir-containing combinations"],
      caution: ["Other NRTIs", "Protease inhibitors"]
    },
    lifestyle: {
      recommendations: ["Regular HIV monitoring", "Adherence to therapy"],
      restrictions: ["Never restart abacavir after reaction"]
    }
  },
  {
    gene: "VKORC1",
    variant: "1639G>A",
    disease: "Warfarin Sensitivity",
    relativeRisk: 4.2,
    populationFrequency: 0.39,
    mechanism: "Reduced vitamin K epoxide reductase activity",
    evidence: {
      level: "Strong",
      studies: 445,
      confidence: 0.94
    },
    clinicalImplications: {
      screening: ["VKORC1 genotyping", "INR monitoring"],
      prevention: ["Lower warfarin starting dose", "Frequent INR checks"],
      treatment: ["Dose-adjusted warfarin", "Alternative anticoagulants"],
      monitoring: ["Weekly INR initially", "Monthly after stable"]
    },
    medications: {
      effective: ["Low-dose warfarin", "DOACs", "Heparin"],
      avoid: ["Standard warfarin dosing", "High-dose warfarin"],
      caution: ["Vitamin K supplements", "NSAIDs", "Antibiotics"]
    },
    lifestyle: {
      recommendations: ["Consistent vitamin K intake", "Regular INR monitoring", "Medication adherence"],
      restrictions: ["Avoid drastic diet changes", "Limit alcohol"]
    }
  },
  {
    gene: "G6PD",
    variant: "Mediterranean",
    disease: "G6PD Deficiency",
    relativeRisk: 6.8,
    populationFrequency: 0.08,
    mechanism: "Reduced glutathione regeneration leading to RBC hemolysis",
    evidence: {
      level: "Strong",
      studies: 234,
      confidence: 0.91
    },
    clinicalImplications: {
      screening: ["G6PD testing", "CBC with reticulocyte count"],
      prevention: ["Avoid oxidative stress", "Certain medications"],
      treatment: ["Supportive care during hemolysis", "Blood transfusions if severe"],
      monitoring: ["Regular hemoglobin checks", "Bilirubin monitoring"]
    },
    medications: {
      effective: ["Non-oxidative drugs", "Alternative antimalarials"],
      avoid: ["Primaquine", "Dapsone", "Sulfonamides", "Nitrofurantoin"],
      caution: ["Aspirin", "NSAIDs", "Quinine"]
    },
    lifestyle: {
      recommendations: ["Avoid fava beans", "Stay hydrated", "Regular medical checkups"],
      restrictions: ["Avoid certain medications", "Limit oxidative stress"]
    }
  },
  {
    gene: "CYP3A5",
    variant: "*3",
    disease: "Tacrolimus Metabolism",
    relativeRisk: 2.9,
    populationFrequency: 0.22,
    mechanism: "Poor metabolizer phenotype affecting tacrolimus clearance",
    evidence: {
      level: "Strong",
      studies: 178,
      confidence: 0.89
    },
    clinicalImplications: {
      screening: ["CYP3A5 genotyping", "Tacrolimus level monitoring"],
      prevention: ["Lower starting dose", "Frequent level checks"],
      treatment: ["Personalized dosing", "Alternative immunosuppressants"],
      monitoring: ["Weekly tacrolimus levels", "Kidney function tests"]
    },
    medications: {
      effective: ["Reduced dose tacrolimus", "Cyclosporine", "Sirolimus"],
      avoid: ["Standard tacrolimus dosing", "High-dose tacrolimus"],
      caution: ["Azole antifungals", "Macrolide antibiotics", "Calcium channel blockers"]
    },
    lifestyle: {
      recommendations: ["Strict medication adherence", "Regular lab monitoring", "Avoid grapefruit"],
      restrictions: ["Avoid grapefruit juice", "Limit certain medications"]
    }
  },
  {
    gene: "MTHFR",
    variant: "C677T",
    disease: "Hyperhomocysteinemia",
    relativeRisk: 2.4,
    populationFrequency: 0.34,
    mechanism: "Reduced methylation capacity leading to elevated homocysteine",
    evidence: {
      level: "Moderate",
      studies: 312,
      confidence: 0.78
    },
    clinicalImplications: {
      screening: ["Homocysteine levels", "Folate and B12 levels"],
      prevention: ["Folate supplementation", "B vitamin complex"],
      treatment: ["Folic acid", "Vitamin B12", "Betaine"],
      monitoring: ["Annual homocysteine checks", "Vitamin level monitoring"]
    },
    medications: {
      effective: ["Folic acid", "Vitamin B12", "Betaine"],
      avoid: ["High-dose methotrexate", "Certain antiepileptics"],
      caution: ["Methotrexate", "Antiepileptics", "Nitrous oxide"]
    },
    lifestyle: {
      recommendations: ["Folate-rich diet", "Regular exercise", "Avoid smoking"],
      restrictions: ["Limit alcohol", "Avoid excessive methionine"]
    }
  }
]

export const getDNACorrelationByGene = (gene: string): DNADiseaseCorrelation[] => {
  return dnaDiseaseCorrelations.filter(correlation => 
    correlation.gene.toLowerCase().includes(gene.toLowerCase())
  )
}

export const getDNACorrelationByDisease = (disease: string): DNADiseaseCorrelation[] => {
  return dnaDiseaseCorrelations.filter(correlation => 
    correlation.disease.toLowerCase().includes(disease.toLowerCase())
  )
}

export const getDNACorrelationByVariant = (variant: string): DNADiseaseCorrelation | undefined => {
  return dnaDiseaseCorrelations.find(correlation => 
    correlation.variant.toLowerCase().includes(variant.toLowerCase())
  )
}

export const searchDNACorrelations = (query: string): DNADiseaseCorrelation[] => {
  const searchTerm = query.toLowerCase()
  return dnaDiseaseCorrelations.filter(correlation => 
    correlation.gene.toLowerCase().includes(searchTerm) ||
    correlation.variant.toLowerCase().includes(searchTerm) ||
    correlation.disease.toLowerCase().includes(searchTerm) ||
    correlation.mechanism.toLowerCase().includes(searchTerm)
  )
}
