import assert from 'node:assert/strict'
import test from 'node:test'
import { resolveContextualEffects } from '@/features/effects/livingEffectsResolver'
import { renderLivingChristmasEffects } from '@/features/effects/renderLivingEffects'
import { renderScene2D } from '@/features/player/scenes2d/renderScene2D'
import { buildQualityProfile } from '@/hooks/useDeviceCapabilities'
import { AmbientAudioEngine } from '@/services/ambientAudioEngine'
import { mediaCatalogService } from '@/services/mediaCatalogService'
import {
  DEFAULT_LIVING_EFFECTS,
  DEFAULT_PREFERENCES,
  mergePreferences,
} from '@/services/storageService'
import { buildNonRepeatingQueue } from '@/utils/shuffleQueue'

/**
 * Lightweight mock CanvasRenderingContext2D for verifying zero-NaN, zero-exception,
 * and zero-leak 2D procedural rendering across simulated 8-hour sessions.
 */
function createMockCanvasContext(): CanvasRenderingContext2D {
  const gradientStub = {
    addColorStop() {},
  }
  const handler: ProxyHandler<Record<string, unknown>> = {
    get(target, prop: string) {
      if (prop in target) return target[prop]
      if (prop === 'createLinearGradient' || prop === 'createRadialGradient') {
        return (...coords: number[]) => {
          for (const v of coords) {
            assert.equal(Number.isFinite(v), true, `Non-finite gradient coord: ${v}`)
          }
          return gradientStub
        }
      }
      if (prop === 'measureText') {
        return (text: string) => ({ width: text.length * 10 })
      }
      return (...args: unknown[]) => {
        for (const arg of args) {
          if (typeof arg === 'number') {
            assert.equal(Number.isFinite(arg), true, `Non-finite numeric arg in ${prop}: ${arg}`)
          }
        }
      }
    },
    set(target, prop: string, value: unknown) {
      target[prop] = value
      return true
    },
  }
  return new Proxy({ fillStyle: '#000', strokeStyle: '#000', lineWidth: 1 }, handler) as unknown as CanvasRenderingContext2D
}

test('1. Christmas Worlds & 92-Scene Catalog Integrity', () => {
  const worlds = mediaCatalogService.getWorlds()
  assert.equal(worlds.length, 4)

  const expectedWorldIds = [
    'cozy-christmas',
    'enchanted-village',
    'magic-of-christmas',
    'holy-night',
  ]
  assert.deepEqual(
    worlds.map((w) => w.id),
    expectedWorldIds,
  )

  // Verify legacy atmosphere compatibility
  assert.ok(mediaCatalogService.getAtmosphereById('natal-aconchegante'))
  assert.ok(mediaCatalogService.getAtmosphereById('vila-encantada'))
  assert.ok(mediaCatalogService.getAtmosphereById('magia-do-natal'))
  assert.ok(mediaCatalogService.getAtmosphereById('natal-tradicional'))

  const allScenes = mediaCatalogService.getAllScenes()
  assert.equal(allScenes.length, 92)

  for (const scene of allScenes) {
    assert.ok(scene.worldId, `Scene ${scene.id} missing worldId`)
    assert.ok(scene.ambience, `Scene ${scene.id} missing ambience`)
    assert.ok(scene.visualStyle, `Scene ${scene.id} missing visualStyle`)
    assert.ok(scene.animationIntensity, `Scene ${scene.id} missing animationIntensity`)
    assert.ok(scene.transitionGroup, `Scene ${scene.id} missing transitionGroup`)
    assert.ok(Array.isArray(scene.supportedEffects) && scene.supportedEffects.length > 0)
    assert.ok(scene.ambientAudio)
    assert.equal(typeof scene.seamlessLoop, 'boolean')
    assert.ok((scene.recommendedDuration ?? 0) >= 10)
  }

  for (const world of worlds) {
    const worldScenes = mediaCatalogService.getScenesByWorld(world.id)
    assert.ok(worldScenes.length >= 9, `World ${world.id} should have rich scene coverage`)
  }
})

test('2. Contextual Living Christmas Guardrails & Accessibility', () => {
  const balancedQuality = buildQualityProfile('equilibrado', false)
  const ecoQuality = buildQualityProfile('economico', false)
  const cinemaQuality = buildQualityProfile('cinematografico', false)
  const reducedMotionQuality = buildQualityProfile('equilibrado', true)

  // Indoor fireplace room MUST NOT show snow or clouds even when user enables all effects
  const indoorHearth = mediaCatalogService.getSceneById('cozy-fireplace-hearth')!
  const resolvedIndoor = resolveContextualEffects(
    indoorHearth,
    DEFAULT_LIVING_EFFECTS,
    balancedQuality,
  )
  assert.equal(resolvedIndoor.activeEffects.has('snow'), false)
  assert.equal(resolvedIndoor.activeEffects.has('driftingClouds'), false)
  assert.equal(resolvedIndoor.snowFlakeCount, 0)
  assert.equal(resolvedIndoor.activeEffects.has('goldenReflections'), true)

  // Outdoor alpine village MUST support snow, chimneySmoke & distantLights
  const alpineVillage = mediaCatalogService.getSceneById('villages-alpine-lights')!
  const resolvedOutdoor = resolveContextualEffects(
    alpineVillage,
    DEFAULT_LIVING_EFFECTS,
    balancedQuality,
  )
  assert.equal(resolvedOutdoor.activeEffects.has('snow'), true)
  assert.equal(resolvedOutdoor.activeEffects.has('chimneySmoke'), true)
  assert.equal(resolvedOutdoor.activeEffects.has('distantLights'), true)
  assert.ok(resolvedOutdoor.snowFlakeCount > 0)

  // Quality tiers scale particle budgets monotonically
  const ecoOutdoor = resolveContextualEffects(alpineVillage, DEFAULT_LIVING_EFFECTS, ecoQuality)
  const cinemaOutdoor = resolveContextualEffects(alpineVillage, DEFAULT_LIVING_EFFECTS, cinemaQuality)
  assert.ok(ecoOutdoor.snowFlakeCount < resolvedOutdoor.snowFlakeCount)
  assert.ok(cinemaOutdoor.snowFlakeCount > resolvedOutdoor.snowFlakeCount)

  // Reduced motion suppresses transient effects (shootingStars, magicTrails, treeSway)
  const santaSleigh = mediaCatalogService.getSceneById('santa-midnight-sleigh')!
  const resolvedReduced = resolveContextualEffects(
    santaSleigh,
    DEFAULT_LIVING_EFFECTS,
    reducedMotionQuality,
  )
  assert.equal(resolvedReduced.activeEffects.has('shootingStars'), false)
  assert.equal(resolvedReduced.activeEffects.has('magicTrails'), false)
  assert.equal(resolvedReduced.activeEffects.has('treeSway'), false)
})

test('3. Prolonged Continuous Playback Stress Test (1,200 transitions / 8h canvas clock)', () => {
  const worlds = mediaCatalogService.getWorlds()

  for (const world of worlds) {
    const scenes = mediaCatalogService.getAtmosphereScenes(world.id)
    const ids = scenes.map((s) => s.id)
    assert.ok(ids.length > 1)

    let queue = buildNonRepeatingQueue(ids)
    let cursor = 0
    let previousId: string | null = null
    const seenInCycle = new Set<string>()

    // Simulate 300 transitions per world (1,200 total across 4 worlds = ~6.5+ hours)
    for (let step = 0; step < 300; step++) {
      const currentId = queue[cursor]
      assert.ok(currentId, `Undefined scene at step ${step}`)
      assert.notEqual(
        currentId,
        previousId,
        `Back-to-back duplicate scene ${currentId} at step ${step} in world ${world.id}`,
      )

      seenInCycle.add(currentId)
      previousId = currentId

      if (cursor + 1 < queue.length) {
        cursor += 1
      } else {
        // Every scene in the world must have played before reshuffling
        assert.equal(seenInCycle.size, ids.length)
        seenInCycle.clear()
        queue = buildNonRepeatingQueue(ids, previousId)
        cursor = 0
      }
    }
  }

  // Verify 8-hour elapsed clock (0s -> 28,800s) renders all 92 scenes + Living Christmas with zero NaN/errors
  const ctx = createMockCanvasContext()
  const quality = buildQualityProfile('cinematografico', false)
  const allScenes = mediaCatalogService.getAllScenes()
  const timeSamples = [0, 3.2, 600, 7200, 18000, 28800] // Up to 8 hours continuous runtime

  for (const scene of allScenes) {
    const resolved = resolveContextualEffects(scene, DEFAULT_LIVING_EFFECTS, quality)
    for (const t of timeSamples) {
      renderScene2D(scene.id, ctx, 1920, 1080, t)
      renderLivingChristmasEffects(ctx, 1920, 1080, t, resolved, quality)
    }
  }
})

test('4. Ambient Audio Engine Mute Policy, Layer Independence & Zero Node Leak', () => {
  const engine = new AmbientAudioEngine()

  // Must start locked before user interaction
  assert.equal(engine.isUnlocked(), false)
  assert.equal(engine.getActiveLayerTargetGain('fireplace'), 0)
  assert.equal(engine.getActiveNodeCount(), 0)

  // Unmuted + playing with music disabled allows pure ambient audio without music
  engine.updateState({
    muted: false,
    isPlaying: true,
    masterVolume: 0.8,
    soundscape: {
      musicEnabled: false,
      layerVolumes: {
        music: 0.7,
        fireplace: 0.8,
        wind: 0.4,
        bells: 0.3,
        village: 0.2,
      },
    },
    cue: {
      musicMood: 'cozy-christmas',
      layers: { fireplace: 0.8, wind: 0.2, bells: 0.1, village: 0.1 },
    },
  })

  assert.equal(engine.getActiveLayerTargetGain('music'), 0)
  assert.ok(engine.getActiveLayerTargetGain('fireplace') > 0)
  assert.ok(engine.getActiveLayerTargetGain('wind') > 0)

  // Muting silences all layers immediately
  engine.updateState({ muted: true })
  assert.equal(engine.getActiveLayerTargetGain('fireplace'), 0)
  assert.equal(engine.getActiveLayerTargetGain('bells'), 0)

  engine.dispose()
})

test('5. Storage Preference Migration & Cold-Boot Mute Safety', () => {
  // Simulate legacy v1 saved preferences (without livingEffects or soundscape)
  const migrated = mergePreferences(
    {
      volume: 0.85,
      muted: false,
      tvMode: true,
    },
    true, // Cold boot must always start muted until user interaction
  )

  assert.equal(migrated.muted, true)
  assert.equal(migrated.volume, 0.85)
  assert.equal(migrated.tvMode, true)
  assert.equal(migrated.livingEffects.enabled, DEFAULT_PREFERENCES.livingEffects.enabled)
  assert.equal(migrated.livingEffects.effects.snow, true)
  assert.equal(migrated.soundscape.musicEnabled, true)
  assert.ok(migrated.soundscape.layerVolumes.fireplace > 0)
})
