import { BODY_CONTOURING_LIPO_PROCEDURES } from './body-contouring-lipo'
import { BODY_CONTOURING_LIFT_PROCEDURES } from './body-contouring-lifts'
import { ProcedureDetailContent } from './types'

export const BODY_CONTOURING_PROCEDURES: Record<string, ProcedureDetailContent> = {
  ...BODY_CONTOURING_LIPO_PROCEDURES,
  ...BODY_CONTOURING_LIFT_PROCEDURES,
}
