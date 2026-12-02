import { ProcedureDetailContent } from './types'
import { FACE_PROCEDURES } from './face'
import { NON_SURGICAL_FACE_PROCEDURES } from './non-surgical-face'
import { BREAST_PROCEDURES } from './breast'
import { BUTTOCK_PROCEDURES } from './buttocks'
import { BODY_CONTOURING_PROCEDURES } from './body-contouring'
import { BODY_FILLER_PROCEDURES } from './body-fillers'
import { FEMALE_INTIMATE_PROCEDURES } from './female-intimate'
import { MALE_INTIMATE_PROCEDURES } from './male-intimate'
import { ENERGY_BASED_PROCEDURES } from './energy-based'
import { RECONSTRUCTIVE_PROCEDURES } from './reconstructive'

export * from './types'

export const ALL_PROCEDURE_DETAILS: Record<string, ProcedureDetailContent> = {
  ...FACE_PROCEDURES,
  ...NON_SURGICAL_FACE_PROCEDURES,
  ...BREAST_PROCEDURES,
  ...BUTTOCK_PROCEDURES,
  ...BODY_CONTOURING_PROCEDURES,
  ...BODY_FILLER_PROCEDURES,
  ...FEMALE_INTIMATE_PROCEDURES,
  ...MALE_INTIMATE_PROCEDURES,
  ...ENERGY_BASED_PROCEDURES,
  ...RECONSTRUCTIVE_PROCEDURES,
}

export function getProcedureDetail(slug: string): ProcedureDetailContent | null {
  return ALL_PROCEDURE_DETAILS[slug] || null
}
