# eslint-config-fun

A very strict and opinionated ESLint config for TS/React/Vite/Next.js/tRPC/Tailwind/Tanstack [...] projects, i.e. React frontend or fullstack apps.

## Goals

- correctness
- comprehensible code (even outside IDEs - that means: yes, explicit return types)
- rule tweaks where the strictest option would simply be too harmful for the DX or the resulting code (highly opinionated boundary, see index.ts for comments about disabled rules from upstream strict configs)
- great style (`prettier` baseline, but stricter like line-padding through stylistic eslint plugin)
- if somehow possible, improve eslint error reporting with recommendations about alternative, allowed patterns (i.e. an eslint config that helps, not just yells)
- many issues are `error`, but less critical are `warn` (opinionated, like style or console.log or any code during dev that is likely removed later)

## Current non-goals

Support for...

- other frontend frameworks (Vue, Svelte, Solid, etc.)
- other meta frameworks (Remix, Nuxt, etc., except Astro maybe)
- non-TS projects
- ORMs that aren't Prisma or Drizzle
- testing frameworks and libraries (might change if i get into testing libs)

## Resources to check out (Notes for me)

- https://github.com/mightyiam/eslint-config-love
- https://github.com/EvgenyOrekhov/eslint-config-hardcore
- https://github.com/dustinspecker/awesome-eslint
- https://github.com/antfu/eslint-config
- https://github.com/eslint-community/eslint-plugin-n
- https://github.com/schoero/eslint-plugin-better-tailwindcss
- https://github.com/francoismassart/eslint-plugin-tailwindcss
- https://github.com/freaktechnik/eslint-plugin-array-func
- https://github.com/javierbrea/eslint-plugin-boundaries
- https://github.com/eslint-functional/eslint-plugin-functional
- https://github.com/x9sim9/react_ecommerce_rncom/blob/core/frontend/.eslintrc.js
