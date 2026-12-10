import type { Register, ThemeSetArgs } from 'claude-code'

import { makeColors } from './make-colors.js'

// Everforest Light, bản tươi:
// - thanh menu và các bảng của app: xanh ngọc xám, đậm hơn hẳn khung chat
// - khung chat: xanh mint kem tươi sáng, khác màu menu (lấy từ backdrop)
// - chữ: xanh rêu rất đậm, rõ nét
const { theme, problems } = makeColors({
  label: 'Everforest Light tươi',
  only: 'light',
  roles: { accent: '#35a77c', danger: '#f85552', success: '#8da101', warning: '#dfa000', pro: '#df69ba' },
  light: {
    gray: {
      anchors: {
        'surface-0': '#a8bfb4', // thanh menu: xanh ngọc xám, đậm hơn hẳn khung chat
        'surface-2': '#dce7e1',
        'surface-3': '#dce7e1',
        'text-primary': '#1e2821',
        'text-secondary': '#2f3b32',
        'text-muted': '#3c483f',
      },
    },
  },
})

const BASE: ThemeSetArgs = {
  colors: theme,
  overrideColorScheme: 'light',
  backdrop: { gradient: { angle: 170, stops: ['#eef4e2', '#ebf2df', '#e7efda'] } },
}

const CHAT_TEXT = '#1f2a22'

const LOOK: ThemeSetArgs = {
  ...BASE,
  style: {
    Text: { fontFamily: ['sans'], fontSize: 17, lineHeight: 28, fontWeight: 'medium', color: CHAT_TEXT },
    Heading: { fontWeight: 'bold', color: '#245a3d' },
    UserMessage: {
      color: '#18221a',
      backgroundColor: '#d5e8c8',
      borderColor: '#b4d0a2',
      borderWidth: 1,
      radius: 14,
      paddingX: 16,
      paddingY: 12,
    },
    AssistantMessage: {
      color: CHAT_TEXT,
      backgroundColor: '#f4f7ec',
      borderColor: '#cfdcbf',
      borderWidth: 1,
      radius: 12,
      paddingX: 18,
      paddingY: 14,
    },
    ToolUse: { color: '#2f3b32', backgroundColor: '#e2ebd5', radius: 8, paddingX: 10 },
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
