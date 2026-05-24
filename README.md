# ata-validator TypeScript inference

Plain JSON Schema in, inferred static type out. No builder DSL, no `as const`.

Open `index.ts` and hover `result.data`. The type is inferred from the schema
literal: required keys are present, optional keys are `T | undefined`, arrays are
`T[]`.

The inference is pure `.d.ts`, zero runtime. The validator falls back to the JS
engine when there is no native prebuild, so this runs with no native addon.

```
npm install
npm start
```
