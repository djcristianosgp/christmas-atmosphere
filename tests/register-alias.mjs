import fs from 'node:fs'
import { registerHooks } from 'node:module'
import path from 'node:path'
import { fileURLToPath, pathToFileURL } from 'node:url'

const ROOT_DIR = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const SRC_DIR = path.join(ROOT_DIR, 'src')

function resolveWithExtensions(candidatePath) {
  const exts = ['', '.ts', '.tsx', '.js', '.mjs']
  for (const ext of exts) {
    const full = candidatePath + ext
    if (fs.existsSync(full) && fs.statSync(full).isFile()) {
      return pathToFileURL(full).href
    }
  }
  return null
}

registerHooks({
  resolve(specifier, context, nextResolve) {
    if (specifier.startsWith('@/')) {
      const target = path.join(SRC_DIR, specifier.slice(2))
      const resolved = resolveWithExtensions(target)
      if (resolved) {
        return { url: resolved, shortCircuit: true }
      }
    }

    if (
      (specifier.startsWith('./') || specifier.startsWith('../')) &&
      context.parentURL?.startsWith('file:')
    ) {
      const parentDir = path.dirname(fileURLToPath(context.parentURL))
      const target = path.resolve(parentDir, specifier)
      const resolved = resolveWithExtensions(target)
      if (resolved) {
        return { url: resolved, shortCircuit: true }
      }
    }

    return nextResolve(specifier, context)
  },
})
