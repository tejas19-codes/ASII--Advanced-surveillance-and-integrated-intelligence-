export interface Medication {
  id: string
  name: string
  genericName: string
  brandNames: string[]
  class: string
  mechanism: string
  indications: string[]
  contraindications: string[]
  sideEffects: {
    common: string[]
    rare: string[]
    severe: string[]
  }
  dosage: {
    adult: string
    pediatric: string
    elderly: string
  }
  administration: string[]
  interactions: {
    major: string[]
    moderate: string[]
    minor: string[]
  }
  pharmacokinetics: {
    absorption: string
    distribution: string
    metabolism: string
    elimination: string
    halfLife: string
    bioavailability: string
  }
  geneticFactors: {
    gene: string
    variant: string
    effect: string
    recommendation: string
  }[]
  monitoring: {
    parameters: string[]
    frequency: string
  }
  cost: {
    generic: number
    branded: number
    unit: string
  }
  regulatoryStatus: {
    india: string
    usa: string
    europe: string
  }
}

export const medicationDatabase: Medication[] = [
  {
    id: "med_001",
    name: "Amoxicillin",
    genericName: "Amoxicillin trihydrate",
    brandNames: ["Amoxil", "Moxikind", "Novamox", "Cipmox"],
    class: "Beta-lactam antibiotic",
    mechanism: "Inhibits bacterial cell wall synthesis by binding to penicillin-binding proteins",
    indications: ["Community Acquired Pneumonia", "Otitis Media", "Sinusitis", "UTI", "Dental Infections"],
    contraindications: ["Penicillin allergy", "Infectious mononucleosis"],
    sideEffects: {
      common: ["Diarrhea", "Nausea", "Rash", "Vomiting"],
      rare: ["Clostridium difficile colitis", "Hepatitis", "Anaphylaxis"],
      severe: ["Stevens-Johnson syndrome", "Toxic epidermal necrolysis"]
    },
    dosage: {
      adult: "250-500mg every 8 hours",
      pediatric: "20-50mg/kg/day divided every 8 hours",
      elderly: "250mg every 8 hours (adjust for renal function)"
    },
    administration: ["Oral", "IV"],
    interactions: {
      major: ["Allopurinol", "Methotrexate", "Warfarin"],
      moderate: ["Probenecid", "Oral contraceptives"],
      minor: ["Food (may reduce absorption)"]
    },
    pharmacokinetics: {
      absorption: "Rapidly absorbed (75% bioavailability)",
      distribution: "Widely distributed, crosses placenta",
      metabolism: "Minimal hepatic metabolism",
      elimination: "Renal excretion (70-80% unchanged)",
      halfLife: "1-1.5 hours",
      bioavailability: "75-90%"
    },
    geneticFactors: [
      {
        gene: "HLA-B",
        variant: "*57:01",
        effect: "Increased risk of severe skin reactions",
        recommendation: "Avoid in patients with this variant"
      },
      {
        gene: "CYP2C9",
        variant: "*2/*3",
        effect: "Reduced metabolism",
        recommendation: "Standard dosing appropriate"
      }
    ],
    monitoring: {
      parameters: ["Renal function", "Liver enzymes", "Complete blood count"],
      frequency: "Baseline and weekly if prolonged therapy"
    },
    cost: {
      generic: 15,
      branded: 120,
      unit: "per 10-day course"
    },
    regulatoryStatus: {
      india: "Schedule H",
      usa: "Prescription only",
      europe: "Prescription only"
    }
  },
  {
    id: "med_002",
    name: "Levofloxacin",
    genericName: "Levofloxacin hemihydrate",
    brandNames: ["Levoflox", "Tavanic", "Glevo", "Lomaday"],
    class: "Fluoroquinolone antibiotic",
    mechanism: "Inhibits bacterial DNA gyrase and topoisomerase IV",
    indications: ["Community Acquired Pneumonia", "UTI", "Prostatitis", "Skin Infections"],
    contraindications: ["Pregnancy", "Lactation", "Epilepsy", "QT prolongation"],
    sideEffects: {
      common: ["Nausea", "Diarrhea", "Headache", "Dizziness"],
      rare: ["Tendon rupture", "Peripheral neuropathy", "Psychiatric effects"],
      severe: ["Aortic dissection", "Severe QT prolongation", "Liver failure"]
    },
    dosage: {
      adult: "500-750mg once daily",
      pediatric: "Not recommended under 18 years",
      elderly: "500mg once daily (adjust for renal function)"
    },
    administration: ["Oral", "IV"],
    interactions: {
      major: ["Antiarrhythmics", "Corticosteroids", "Antipsychotics"],
      moderate: ["Antacids", "Iron supplements", "NSAIDs"],
      minor: ["Caffeine"]
    },
    pharmacokinetics: {
      absorption: "Nearly complete (99% bioavailability)",
      distribution: "Extensive tissue penetration",
      metabolism: "Minimal hepatic metabolism",
      elimination: "Primarily renal excretion",
      halfLife: "6-8 hours",
      bioavailability: "99%"
    },
    geneticFactors: [
      {
        gene: "CYP1A2",
        variant: "*1F",
        effect: "Reduced clearance",
        recommendation: "Consider dose reduction"
      },
      {
        gene: "MDR1",
        variant: "3435C>T",
        effect: "Altered tissue distribution",
        recommendation: "Monitor for efficacy"
      }
    ],
    monitoring: {
      parameters: ["ECG", "Renal function", "Liver enzymes", "Tendon examination"],
      frequency: "Baseline and monthly"
    },
    cost: {
      generic: 45,
      branded: 280,
      unit: "per 5-day course"
    },
    regulatoryStatus: {
      india: "Schedule H1",
      usa: "Prescription only",
      europe: "Prescription only"
    }
  },
  {
    id: "med_003",
    name: "Azithromycin",
    genericName: "Azithromycin dihydrate",
    brandNames: ["Azee", "Zithromax", "Aziwok", "Azimax"],
    class: "Macrolide antibiotic",
    mechanism: "Binds to 50S ribosomal subunit, inhibiting protein synthesis",
    indications: ["Community Acquired Pneumonia", "Pharyngitis", "Cervicitis", "Chlamydia"],
    contraindications: ["Severe hepatic impairment", "Hypersensitivity to macrolides"],
    sideEffects: {
      common: ["Diarrhea", "Nausea", "Abdominal pain", "Headache"],
      rare: ["Hepatotoxicity", "QT prolongation", "Allergic reactions"],
      severe: ["Severe hepatic failure", "Torsades de pointes", "Anaphylaxis"]
    },
    dosage: {
      adult: "500mg on day 1, then 250mg daily for 4 days",
      pediatric: "10mg/kg on day 1, then 5mg/kg daily for 4 days",
      elderly: "Standard dosing (adjust for hepatic function)"
    },
    administration: ["Oral", "IV"],
    interactions: {
      major: ["Warfarin", "Digoxin", "Statins"],
      moderate: ["Antacids", "Cyclosporine"],
      minor: ["Food (may reduce absorption)"]
    },
    pharmacokinetics: {
      absorption: "Good bioavailability (37%)",
      distribution: "Extensive tissue distribution, high intracellular concentrations",
      metabolism: "Minimal hepatic metabolism",
      elimination: "Biliary excretion",
      halfLife: "68 hours",
      bioavailability: "37%"
    },
    geneticFactors: [
      {
        gene: "CYP3A4",
        variant: "*22",
        effect: "Reduced metabolism",
        recommendation: "Monitor for increased levels"
      },
      {
        gene: "SLCO1B1",
        variant: "*5",
        effect: "Altered hepatic uptake",
        recommendation: "Standard dosing appropriate"
      }
    ],
    monitoring: {
      parameters: ["Liver enzymes", "ECG", "Complete blood count"],
      frequency: "Baseline and weekly if prolonged therapy"
    },
    cost: {
      generic: 25,
      branded: 180,
      unit: "per 5-day course"
    },
    regulatoryStatus: {
      india: "Schedule H",
      usa: "Prescription only",
      europe: "Prescription only"
    }
  },
  {
    id: "med_004",
    name: "Ceftriaxone",
    genericName: "Ceftriaxone sodium",
    brandNames: ["Monocef", "Taxim", "Ceftriax", "Rocephin"],
    class: "Third-generation cephalosporin",
    mechanism: "Inhibits bacterial cell wall synthesis",
    indications: ["Meningitis", "Community Acquired Pneumonia", "Gonorrhea", "Sepsis"],
    contraindications: ["Cephalosporin allergy", "Neonates with hyperbilirubinemia"],
    sideEffects: {
      common: ["Diarrhea", "Nausea", "Injection site pain", "Elevated liver enzymes"],
      rare: ["Biliary sludge", "Pseudomembranous colitis", "Hemolytic anemia"],
      severe: ["Anaphylaxis", "Severe cutaneous adverse reactions", "Renal failure"]
    },
    dosage: {
      adult: "1-2g IV/IM once daily",
      pediatric: "50-75mg/kg/day IV/IM divided every 12-24 hours",
      elderly: "Standard dosing (adjust for renal function)"
    },
    administration: ["IV", "IM"],
    interactions: {
      major: ["Calcium-containing solutions", "Aminoglycosides"],
      moderate: ["Probenecid", "Warfarin"],
      minor: ["Alcohol (disulfiram-like reaction)"]
    },
    pharmacokinetics: {
      absorption: "Not applicable (parenteral only)",
      distribution: "Excellent tissue penetration, crosses BBB",
      metabolism: "Minimal hepatic metabolism",
      elimination: "Dual renal and biliary excretion",
      halfLife: "8 hours",
      bioavailability: "100% (parenteral)"
    },
    geneticFactors: [
      {
        gene: "UGT1A1",
        variant: "*28",
        effect: "Reduced bilirubin conjugation",
        recommendation: "Monitor bilirubin levels"
      }
    ],
    monitoring: {
      parameters: ["Renal function", "Liver function", "CBC", "Bilirubin"],
      frequency: "Baseline and every 3-5 days"
    },
    cost: {
      generic: 80,
      branded: 450,
      unit: "per 7-day course"
    },
    regulatoryStatus: {
      india: "Schedule H1",
      usa: "Prescription only",
      europe: "Prescription only"
    }
  }
]

export const getMedicationById = (id: string): Medication | undefined => {
  return medicationDatabase.find(med => med.id === id)
}

export const getMedicationsByClass = (drugClass: string): Medication[] => {
  return medicationDatabase.filter(med => med.class.toLowerCase().includes(drugClass.toLowerCase()))
}

export const getMedicationsByIndication = (indication: string): Medication[] => {
  return medicationDatabase.filter(med => 
    med.indications.some(ind => ind.toLowerCase().includes(indication.toLowerCase()))
  )
}

export const searchMedications = (query: string): Medication[] => {
  const searchTerm = query.toLowerCase()
  return medicationDatabase.filter(med => 
    med.name.toLowerCase().includes(searchTerm) ||
    med.genericName.toLowerCase().includes(searchTerm) ||
    med.brandNames.some(brand => brand.toLowerCase().includes(searchTerm)) ||
    med.indications.some(ind => ind.toLowerCase().includes(searchTerm))
  )
}
