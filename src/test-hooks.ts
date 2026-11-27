/**
 * Instrumented acceptance seam (requirements §8) and the hooks contract used
 * by the browser tests. This module is imported dynamically only when the
 * build flag VITE_TEST_HOOKS is "true"; the ordinary build never installs
 * window.__mdpTest.
 */
import {
  createDefaultHooks,
  type AppStateSnapshot,
  type RenderEvent,
  type TestHooks,
} from './hooks'

export interface TestBridge {
  hooks: TestHooks
  events: RenderEvent[]
  releaseRead(): void
  releaseRender(): void
  reset(): void
  state(): AppStateSnapshot
}

interface BridgeHost {
  hooks: TestHooks
  events: RenderEvent[]
  releaseRead(): void
  releaseRender(): void
  getState(): AppStateSnapshot
}

export function installTestBridge(app: BridgeHost): void {
  const bridge: TestBridge = {
    hooks: app.hooks,
    events: app.events,
    releaseRead: () => app.releaseRead(),
    releaseRender: () => app.releaseRender(),
    reset: () => {
      Object.assign(app.hooks, createDefaultHooks())
      app.releaseRead()
      app.releaseRender()
    },
    state: () => app.getState(),
  }
  ;(window as unknown as { __mdpTest?: TestBridge }).__mdpTest = bridge
}
