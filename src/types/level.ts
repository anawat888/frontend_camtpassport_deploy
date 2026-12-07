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
