import type { Register, ThemeSetArgs } from 'claude-code'

import { makeColors } from './make-colors.js'

// Trắng đen dịu mắt:
// - thanh menu và các bảng của app: xám trung tính, đậm hơn hẳn khung chat
// - khung chat: trắng đen đơn giản, trắng ngà dịu (lấy từ backdrop)
// - chữ: đen than, rõ nét
const { theme, problems } = makeColors({
  label: 'Trắng đen dịu',
  only: 'light',
  roles: { accent: '#3b5b7a', danger: '#f85552', success: '#8da101', warning: '#dfa000', pro: '#df69ba' },
  light: {
    gray: {
      anchors: {
        'surface-0': '#babab6', // thanh menu: xám đậm, mức đậm nhất app còn chịu hiển thị
        'surface-2': '#e4e4e1',
        'surface-3': '#e4e4e1',
        'text-primary': '#1a1a1a',
        'text-secondary': '#2e2e2e',
        'text-muted': '#3d3d3d',
      },
    },
  },
})

const BASE: ThemeSetArgs = {
  colors: theme,
  overrideColorScheme: 'light',
  backdrop: { gradient: { angle: 170, stops: ['#f1f1ee', '#efefec', '#ededea'] } },
}

const CHAT_TEXT = '#1c1c1c'

const LOOK: ThemeSetArgs = {
  ...BASE,
  style: {
    Text: { fontFamily: ['sans'], fontSize: 17, lineHeight: 28, fontWeight: 'medium', color: CHAT_TEXT },
    Heading: { fontWeight: 'bold', color: '#111111' },
    UserMessage: {
      color: '#161616',
      backgroundColor: '#e3e3e0',
      borderColor: '#cfcfcb',
      borderWidth: 1,
      radius: 14,
      paddingX: 16,
      paddingY: 12,
    },
    AssistantMessage: {
      color: CHAT_TEXT,
      backgroundColor: '#f6f6f3',
      borderColor: '#dcdcd8',
      borderWidth: 1,
      radius: 12,
      paddingX: 18,
      paddingY: 14,
    },
    ToolUse: { color: '#333333', backgroundColor: '#e8e8e5', radius: 8, paddingX: 10 },
  },
}

export const register: Register = on => {
  on('session.start', async ($, e, next) => {
    const unpainted = problems.find(line => line.startsWith("Desktop won't paint"))
    if (unpainted !== undefined) $.ui.toast(unpainted)

    let set
    try {
      set = await $.theme.set(LOOK)
    } catch (error) {
      $.ui.log(String(error))
      set = await $.theme.set(BASE)
    }
    if (!set.isDrawn) $.ui.status(set.reason)

    return next(e)
  })
}
