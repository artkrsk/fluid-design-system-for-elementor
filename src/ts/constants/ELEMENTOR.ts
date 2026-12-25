/** Prefix for hook IDs, the $e component namespace and the preview style element ID */
export const PREFIX = 'fluid-design-system-for-elementor' as const

/** Elementor command paths the plugin hooks listen on */
export const COMMANDS = {
  REPEATER: {
    INSERT: 'document/repeater/insert',
    REMOVE: 'document/repeater/remove',
    MOVE: 'document/repeater/move'
  },
  DOCUMENT: {
    SAVE: 'document/save/save'
  }
} as const

/** Hook registration IDs for $e.hooks system */
export const HOOK_IDS = {
  REPEATER: {
    ADD: `${PREFIX}-hook-on-repeater-add`,
    REMOVE: `${PREFIX}-hook-on-repeater-remove`,
    REORDER: `${PREFIX}-hook-on-repeater-reorder`
  },
  KIT: {
    SAVE: `${PREFIX}-hook-on-kit-save`
  }
} as const

/** Component namespaces for $e.components.register() */
export const NAMESPACES = {
  HOOKS: `${PREFIX}-hooks`
} as const

/** Elementor container type identifiers */
export const CONTAINER_TYPES = {
  DOCUMENT: 'document'
} as const
