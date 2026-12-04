export interface Level {
  id: number
  name: string
  pass_score: number
  description: string
}

export interface Benefit {
  id: number
  level_id: number
  title: string
  description: string
}

export interface Service {
  id: number
  level_id: number
  name: string
  description: string
}

export interface LevelBenefitDTO {
  id: number
  title: string
  description: string
}

export interface LevelServiceItemDTO{
  id: number
  name: string
  description: string
}

export interface LevelDTO {
  id: number
  name: string
  passScore: number
  benefits: LevelBenefitDTO[]
  serviceItems: LevelServiceItemDTO[]
  description: string
}
