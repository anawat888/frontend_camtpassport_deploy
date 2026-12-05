import * as yup from 'yup'

// Yup schema ของฟอร์ม level / benefit / service
export const levelSchema = yup.object({
  name: yup.string().trim().required('Level name is required'),
  passScore: yup
    .number()
    .typeError('Pass score must be a number')
    .integer('Pass score must be a whole number')
    .min(1, 'Pass score must be at least 1')
    .max(100, 'Pass score must not exceed 100')
    .required('Pass score is required'),
  description: yup.string().trim().required('Description is required'),
})

export const benefitSchema = yup.object({
  title: yup.string().trim().required('Title is required'),
  description: yup.string().trim().required('Description is required'),
})

export const serviceItemSchema = yup.object({
  name: yup.string().trim().required('Service name is required'),
  description: yup.string().trim().required('Description is required'),
})
