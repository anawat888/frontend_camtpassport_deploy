export interface LevelRef {
  id: number
  name: string
}

// ข้อสอบที่ backend ส่งมาให้ทำ (ไม่มีเฉลย)
export interface ExamQuestion {
  id: number
  question: string
  choices: string[]
}

// body ที่ส่งตอน submit: { answers: { "<questionId>": "<ข้อความคำตอบ>" } }
export interface ExamSubmit {
  answers: Record<number, string>
}

// ผลสอบที่ backend คืนมา (ExamResultDTO)
export interface ExamResult {
  score: number
  passed: boolean
  passScore: number
  levelUpgraded: boolean
  currentLevelId: number
}

// ข้อสอบฝั่งแอดมิน (QuestionDTO) มีเฉลยและ level
export interface Question {
  level_id: number
  id: number
  question: string
  choices: string[]
  correctAnswer: string
  level: LevelRef
}

// body ตอนสร้าง/แก้ข้อสอบ (QuestionRequestDTO)
export interface NewQuestion {
  levelId: number
  question: string
  choices: string[]
  correctAnswer: string
}