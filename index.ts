import { defineSchema, Validator } from 'ata-validator'

// Plain JSON Schema. No builder DSL, no `as const`.
const userSchema = defineSchema({
  type: 'object',
  properties: {
    id: { type: 'number' },
    name: { type: 'string' },
    tags: { type: 'array', items: { type: 'string' } },
  },
  required: ['id', 'name'],
})

const validator = new Validator(userSchema)

const input: unknown = { id: 1, name: 'Mert', tags: ['ata', 'json-schema'] }
const result = validator.validate(input)

if (result.valid) {
  // Hover these in the editor. The type is inferred from the schema literal.
  result.data.id   // number
  result.data.name // string
  result.data.tags // string[] | undefined
  console.log('valid:', result.data)
} else {
  console.log('errors:', result.errors)
}
