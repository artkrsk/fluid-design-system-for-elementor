import type { HookArgs } from '@artemsemkin/elementor-types'
import { COMMANDS, CONTAINER_TYPES, HOOK_IDS } from '../constants'
import { cssManager, stateManager } from '../managers'
import { getItemId } from '../utils'
import { isFluidPresetRepeater } from '../utils/controls'

const commandSystem = window.$e!

/** Restores a removed preset's CSS variable when it is re-inserted (undo or reorder) */
export class HookOnRepeaterAdd extends commandSystem.modules.hookUI.After {
  getCommand(): string {
    return COMMANDS.REPEATER.INSERT
  }

  getId(): string {
    return HOOK_IDS.REPEATER.ADD
  }

  getContainerType(): string {
    return CONTAINER_TYPES.DOCUMENT
  }

  getConditions(args: HookArgs): boolean {
    return isFluidPresetRepeater(args.name, args.container)
  }

  apply(args: HookArgs): void {
    const { isRestored } = args
    const addedItemId = getItemId(args.model)

    if (!addedItemId) {
      return
    }

    // Handle undo operation first
    if (isRestored && stateManager.hasRemovedItems(addedItemId)) {
      cssManager.restoreCssVariable(addedItemId)
      stateManager.markItemAsRestored(addedItemId)
      return
    }

    // Check if this is a reordering operation
    if (stateManager.hasRecentRemoval(addedItemId)) {
      cssManager.restoreCssVariable(addedItemId)
      stateManager.deleteRecentRemoval(addedItemId)
      return
    }

    // Stale removal timestamps only expire here; hasRecentRemoval() itself ignores their age
    stateManager.cleanupRecentRemovals()
  }
}
