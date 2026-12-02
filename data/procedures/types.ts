export interface ProcedureFaqItem {
  question: string
  questionFr: string
  answer: string
  answerFr: string
}

export interface ProcedureLocalizedSection {
  overview: string[]
  overviewFr: string[]
  anatomy: string[]
  anatomyFr: string[]
  objectives: string[]
  objectivesFr: string[]
  suitability: string[]
  suitabilityFr: string[]
  approach: string[]
  approachFr: string[]
  recovery: string[]
  recoveryFr: string[]
  risks: string[]
  risksFr: string[]
  consultation: string[]
  consultationFr: string[]
}

export interface ProcedureDetailContent extends ProcedureLocalizedSection {
  slug: string
  metaTitle?: string
  metaDescription: string
  metaDescriptionFr: string
  anatomicalFocusTags: string[]
  anatomicalFocusTagsFr: string[]
  keyConsiderations: string[]
  keyConsiderationsFr: string[]
  clinicalNote?: string
  clinicalNoteFr?: string
  faqs: ProcedureFaqItem[]
}
