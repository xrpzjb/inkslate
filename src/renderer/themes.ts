/**
 * 主题调色板定义
 * 每个主题对应 [data-theme='X'] 块的 22 个 CSS 变量。
 * 编辑器配色在 CodeEditor.tsx 里根据 editorTheme id 单独写。
 */

export interface AppThemePalette {
  'bg-primary': string
  'bg-secondary': string
  'bg-tertiary': string
  'bg-sidebar': string
  'bg-titlebar': string
  'bg-iconbar': string
  'bg-tree-child': string
  'bg-hover': string
  'bg-active': string
  'bg-tabbar': string
  /**
   * 预览区底色。**必须与 bg-primary 同档**：
   * 编辑区、预览区、闪念页面都是"内容表面"，底色要一致（默认亮色主题里三者都是 #ffffff）。
   * 历史上这里被错填成 bg-sidebar 的值，导致预览区和树状图糊成一片、跟闪念底色对不上。
   */
  'bg-preview': string
  'text-primary': string
  'text-secondary': string
  'text-tertiary': string
  'text-inverse': string
  'border-color': string
  'border-strong': string
  'accent-color': string
  'accent-hover': string
  'accent-bg': string
  'code-bg': string
  'code-text': string
  'shadow-sm': string
  'shadow-md': string
  'scrollbar-thumb': string
  'scrollbar-thumb-hover': string
  'color-scheme': 'light' | 'dark'
}

const defaultLight: AppThemePalette = {
  // 大面积灰全部用"无色相"的中性灰（gray/zinc 系）：冷蓝灰(slate)在部分屏幕上会泛紫，
  // 中性灰怎么都不会偏色，观感更干净。蓝色只出现在强调色与选中态。
  'bg-primary': '#ffffff',
  'bg-secondary': '#f9fafb',
  'bg-tertiary': '#f3f4f6',
  'bg-sidebar': '#f9fafb',
  'bg-titlebar': '#f9fafb',
  'bg-iconbar': '#e8eaef8f',
  'bg-tree-child': '#e2e5ea',
  'bg-hover': '#eceef1',
  'bg-active': '#e8f0fe',
  'bg-tabbar': '#f9fafb',
  'bg-preview': '#ffffff',
  'text-primary': '#111827',
  'text-secondary': '#6b7280',
  'text-tertiary': '#9ca3af',
  'text-inverse': '#ffffff',
  'border-color': '#e5e7eb',
  'border-strong': '#d1d5db',
  'accent-color': '#3b82f6',
  'accent-hover': '#2563eb',
  'accent-bg': '#e8f0fe',
  'code-bg': '#212327',
  'code-text': '#e6e8eb',
  'shadow-sm': '0 1px 2px rgba(0, 0, 0, 0.04)',
  'shadow-md': '0 4px 16px rgba(0, 0, 0, 0.06)',
  'scrollbar-thumb': '#d3d6da',
  'scrollbar-thumb-hover': '#aeb3ba',
  'color-scheme': 'light',
}

export const darknight: AppThemePalette = {
  'bg-primary': '#1e1e1e',
  'bg-secondary': '#202020',
  'bg-tertiary': '#2a2a2b',
  'bg-sidebar': '#161616',
  'bg-titlebar': '#111111',
  'bg-iconbar': '#121212',
  'bg-tree-child': '#1c1c1c',
  'bg-hover': '#2d2d2e',
  'bg-active': '#094771',
  'bg-tabbar': '#1a1a1a',
  'bg-preview': '#1e1e1e',
  'text-primary': '#e8e8e8',
  'text-secondary': '#b0b0b0',
  'text-tertiary': '#808080',
  'text-inverse': '#1a1a1a',
  'border-color': '#3a3a3a',
  'border-strong': '#505050',
  'accent-color': '#4fc3f7',
  'accent-hover': '#81d4fa',
  'accent-bg': '#1e3a4c',
  'code-bg': '#2d2640',
  'code-text': '#c4b5fd',
  'shadow-sm': '0 1px 2px rgba(0,0,0,0.3)',
  'shadow-md': '0 4px 12px rgba(0,0,0,0.5)',
  'scrollbar-thumb': '#4a4a4a',
  'scrollbar-thumb-hover': '#6a6a6a',
  'color-scheme': 'dark',
}


const dracula: AppThemePalette = {
  'bg-primary': '#282a36',
  'bg-secondary': '#1c1c28',
  'bg-tertiary': '#343746',
  'bg-sidebar': '#21222c',
  'bg-titlebar': '#1b1c26',
  'bg-iconbar': '#1b1c26',
  'bg-tree-child': '#282a36',
  'bg-hover': '#44475a',
  'bg-active': '#44475a',
  'bg-tabbar': '#343746',
  'bg-preview': '#282a36',
  'text-primary': '#f8f8f2',
  'text-secondary': '#bd93f9',
  'text-tertiary': '#6272a4',
  'text-inverse': '#282a36',
  'border-color': '#44475a',
  'border-strong': '#6272a4',
  'accent-color': '#bd93f9',
  'accent-hover': '#caa9ff',
  'accent-bg': '#44475a',
  'code-bg': '#1e1f29',
  'code-text': '#f8f8f2',
  'shadow-sm': '0 1px 2px rgba(0,0,0,0.3)',
  'shadow-md': '0 4px 12px rgba(0,0,0,0.5)',
  'scrollbar-thumb': '#44475a',
  'scrollbar-thumb-hover': '#6272a4',
  'color-scheme': 'dark',
}

const dune: AppThemePalette = {
  'bg-primary': '#f4e4bc',
  'bg-secondary': '#d9c896',
  'bg-tertiary': '#efe0c0',
  'bg-sidebar': '#e6d3a3',
  'bg-titlebar': '#dcc592',
  'bg-iconbar': '#d9c490',
  'bg-tree-child': '#e6d3a3',
  'bg-hover': '#d9c088',
  'bg-active': '#c9a96e',
  'bg-tabbar': '#e0cba0',
  'bg-preview': '#f4e4bc',
  'text-primary': '#3d2817',
  'text-secondary': '#6b4a2b',
  'text-tertiary': '#8b6a45',
  'text-inverse': '#f4e4bc',
  'border-color': '#c9a96e',
  'border-strong': '#a88650',
  'accent-color': '#c87533',
  'accent-hover': '#a85d20',
  'accent-bg': '#e6d3a3',
  'code-bg': '#e6d3a3',
  'code-text': '#3d2817',
  'shadow-sm': '0 1px 2px rgba(61, 40, 23, 0.1)',
  'shadow-md': '0 4px 12px rgba(61, 40, 23, 0.15)',
  'scrollbar-thumb': '#c9a96e',
  'scrollbar-thumb-hover': '#a88650',
  'color-scheme': 'light',
}

const monet: AppThemePalette = {
  'bg-primary': '#f5f1ff',
  'bg-secondary': '#dcd2ef',
  'bg-tertiary': '#f0eaf9',
  'bg-sidebar': '#ebe4f7',
  'bg-titlebar': '#e0d8f2',
  'bg-iconbar': '#dfd5ee',
  'bg-tree-child': '#ebe4f7',
  'bg-hover': '#ddd0ec',
  'bg-active': '#cab8e0',
  'bg-tabbar': '#e0d8f2',
  'bg-preview': '#f5f1ff',
  'text-primary': '#3d3a5c',
  'text-secondary': '#5b5780',
  'text-tertiary': '#7d7a9e',
  'text-inverse': '#f5f1ff',
  'border-color': '#cab8e0',
  'border-strong': '#a89bc8',
  'accent-color': '#a48bd9',
  'accent-hover': '#8a6fc4',
  'accent-bg': '#ddd0ec',
  'code-bg': '#ebe4f7',
  'code-text': '#3d3a5c',
  'shadow-sm': '0 1px 2px rgba(61, 58, 92, 0.08)',
  'shadow-md': '0 4px 12px rgba(61, 58, 92, 0.12)',
  'scrollbar-thumb': '#cab8e0',
  'scrollbar-thumb-hover': '#a89bc8',
  'color-scheme': 'light',
}

// ============ 7. 鎶ョ焊椋庯紙缇婄毊绾革紝妫曢粍琛嚎鎰燂級 ============
const newspaper: AppThemePalette = {
  'bg-primary': '#f4ecd8',
  'bg-secondary': '#d4c8a0',
  'bg-tertiary': '#eee2c8',
  'bg-sidebar': '#e8dec0',
  'bg-titlebar': '#dfd0b0',
  'bg-iconbar': '#dcd0b0',
  'bg-tree-child': '#e8dec0',
  'bg-hover': '#d9caa0',
  'bg-active': '#c9b888',
  'bg-tabbar': '#e0d4b0',
  'bg-preview': '#f4ecd8',
  'text-primary': '#3a2a18',
  'text-secondary': '#5c4530',
  'text-tertiary': '#8a7050',
  'text-inverse': '#f4ecd8',
  'border-color': '#c9b888',
  'border-strong': '#a89868',
  'accent-color': '#8b4513',
  'accent-hover': '#6b350f',
  'accent-bg': '#e8dec0',
  'code-bg': '#e8dec0',
  'code-text': '#3a2a18',
  'shadow-sm': '0 1px 2px rgba(58, 42, 24, 0.1)',
  'shadow-md': '0 4px 12px rgba(58, 42, 24, 0.15)',
  'scrollbar-thumb': '#c9b888',
  'scrollbar-thumb-hover': '#a89868',
  'color-scheme': 'light',
}

const forest: AppThemePalette = {
  'bg-primary': '#1a2820',
  'bg-secondary': '#243a2e',
  'bg-tertiary': '#2d4638',
  'bg-sidebar': '#1f2e25',
  'bg-titlebar': '#182319',
  'bg-iconbar': '#1a2720',
  'bg-tree-child': '#243a2e',
  'bg-hover': '#345a45',
  'bg-active': '#467057',
  'bg-tabbar': '#2d4638',
  'bg-preview': '#1a2820',
  'text-primary': '#d8e4dc',
  'text-secondary': '#a8c0b0',
  'text-tertiary': '#7a9484',
  'text-inverse': '#1a2820',
  'border-color': '#345a45',
  'border-strong': '#467057',
  'accent-color': '#7fc285',
  'accent-hover': '#9ed5a3',
  'accent-bg': '#243a2e',
  'code-bg': '#243a2e',
  'code-text': '#d8e4dc',
  'shadow-sm': '0 1px 2px rgba(0,0,0,0.4)',
  'shadow-md': '0 4px 12px rgba(0,0,0,0.5)',
  'scrollbar-thumb': '#345a45',
  'scrollbar-thumb-hover': '#467057',
  'color-scheme': 'dark',
}

const sunset: AppThemePalette = {
  'bg-primary': '#fff0e5',
  'bg-secondary': '#ffe0c8',
  'bg-tertiary': '#ffe8d5',
  'bg-sidebar': '#ffe0c8',
  'bg-titlebar': '#ffd4b5',
  'bg-iconbar': '#ffd4b5',
  'bg-tree-child': '#ffe0c8',
  'bg-hover': '#ffcca8',
  'bg-active': '#ffb088',
  'bg-tabbar': '#ffd8b8',
  'bg-preview': '#fff0e5',
  'text-primary': '#5c2818',
  'text-secondary': '#8a4028',
  'text-tertiary': '#b86850',
  'text-inverse': '#fff0e5',
  'border-color': '#ffb088',
  'border-strong': '#e89060',
  'accent-color': '#e85d2a',
  'accent-hover': '#c44a18',
  'accent-bg': '#ffe0c8',
  'code-bg': '#ffe0c8',
  'code-text': '#5c2818',
  'shadow-sm': '0 1px 2px rgba(92, 40, 24, 0.1)',
  'shadow-md': '0 4px 12px rgba(92, 40, 24, 0.15)',
  'scrollbar-thumb': '#ffb088',
  'scrollbar-thumb-hover': '#e89060',
  'color-scheme': 'light',
}

const nordic: AppThemePalette = {
  'bg-primary': '#f5f7fa',
  'bg-secondary': '#d4dce6',
  'bg-tertiary': '#eef1f5',
  'bg-sidebar': '#e8ecf1',
  'bg-titlebar': '#dde2e9',
  'bg-iconbar': '#dde2e9',
  'bg-tree-child': '#e8ecf1',
  'bg-hover': '#d8dfe6',
  'bg-active': '#c0cad4',
  'bg-tabbar': '#e0e6ec',
  'bg-preview': '#f5f7fa',
  'text-primary': '#2c3e50',
  'text-secondary': '#4a5d72',
  'text-tertiary': '#7a8a9c',
  'text-inverse': '#ffffff',
  'border-color': '#d0d8e0',
  'border-strong': '#b0bccc',
  'accent-color': '#5b8cb8',
  'accent-hover': '#4677a3',
  'accent-bg': '#dde6f0',
  'code-bg': '#e8ecf1',
  'code-text': '#2c3e50',
  'shadow-sm': '0 1px 2px rgba(44, 62, 80, 0.08)',
  'shadow-md': '0 4px 12px rgba(44, 62, 80, 0.12)',
  'scrollbar-thumb': '#c0cad4',
  'scrollbar-thumb-hover': '#a0acb8',
  'color-scheme': 'light',
}

const pastoral: AppThemePalette = {
  'bg-primary': '#f5f7e8',
  'bg-secondary': '#d4d8b8',
  'bg-tertiary': '#eef0d8',
  'bg-sidebar': '#e8ecd0',
  'bg-titlebar': '#dce0c2',
  'bg-iconbar': '#dce0c2',
  'bg-tree-child': '#e8ecd0',
  'bg-hover': '#d8dcb0',
  'bg-active': '#c0c890',
  'bg-tabbar': '#e2e6c0',
  'bg-preview': '#f5f7e8',
  'text-primary': '#3a4818',
  'text-secondary': '#5a6828',
  'text-tertiary': '#7a8850',
  'text-inverse': '#f5f7e8',
  'border-color': '#c0c890',
  'border-strong': '#a8b070',
  'accent-color': '#7a9a3a',
  'accent-hover': '#5e7c28',
  'accent-bg': '#e8ecd0',
  'code-bg': '#e8ecd0',
  'code-text': '#3a4818',
  'shadow-sm': '0 1px 2px rgba(58, 72, 24, 0.08)',
  'shadow-md': '0 4px 12px rgba(58, 72, 24, 0.12)',
  'scrollbar-thumb': '#c0c890',
  'scrollbar-thumb-hover': '#a8b070',
  'color-scheme': 'light',
}

const classicDark: AppThemePalette = {
  ...defaultLight,
}

// ============ 主题注册表 ============
export type AppThemeId =
  | 'light'        // 默认
  | 'dark'         // 暗黑
  | 'classic-dark' // 经典暗黑（界面框架默认亮色，右侧内容暗黑）
  | 'dracula'      // 德古拉
  | 'dune'         // 沙丘
  | 'monet'        // 莫奈（待做）
  | 'newspaper'    // 报纸风（待做）
  | 'forest'       // 森林（待做）
  | 'sunset'       // 落日（待做）
  | 'nordic'       // 北欧（待做）
  | 'pastoral'     // 田园（待做）
  | 'solarized'    // 护眼配色（保留）

export const appThemes: Record<AppThemeId, AppThemePalette> = {
  'light': defaultLight,
  'dark': darknight,
  'classic-dark': classicDark,
  'dracula': dracula,
  'dune': dune,
  'monet': monet,
  'newspaper': newspaper,
  'forest': forest,
  'sunset': sunset,
  'nordic': nordic,
  'pastoral': pastoral,
    'solarized': {
    // Solarized Light 标准色板：base3 #fdf6e3（主背景）、base2 #eee8d5（次背景）
    // 不用随机棕灰色，保持干净的米黄暖色调
    'bg-primary': '#fdf6e3',
    'bg-secondary': '#eee8d5',
    'bg-tertiary': '#eee8d5',
    'bg-sidebar': '#eee8d5',
    'bg-titlebar': '#e5dec8',
    'bg-iconbar': '#eee8d5',
    'bg-tree-child': '#fdf6e3',
    'bg-hover': '#d6cdb7',
    'bg-active': '#c8c0aa',
    'bg-tabbar': '#eee8d5',
    'bg-preview': '#fdf6e3',
    'text-primary': '#586e75',
    'text-secondary': '#657b83',
    'text-tertiary': '#93a1a1',
    'text-inverse': '#fdf6e3',
    'border-color': '#d6cdb7',
    'border-strong': '#c0b894',
    'accent-color': '#268bd2',
    'accent-hover': '#1a6cb0',
    'accent-bg': '#eee8d5',
    'code-bg': '#eee8d5',
    'code-text': '#586e75',
    'shadow-sm': '0 1px 2px rgba(0, 0, 0, 0.05)',
    'shadow-md': '0 4px 12px rgba(0, 0, 0, 0.08)',
    'scrollbar-thumb': '#c0b894',
    'scrollbar-thumb-hover': '#93a1a1',
    'color-scheme': 'light',
  },
}

export const appThemeLabels: Record<AppThemeId, string> = {
  'light': '默认主题',
  'dark': '暗黑',
  'classic-dark': '经典暗黑',
  'dracula': '德古拉',
  'dune': '沙丘',
  'monet': '莫奈',
  'newspaper': '报纸风',
  'forest': '森林',
  'sunset': '落日',
  'nordic': '北欧',
  'pastoral': '田园',
  'solarized': '护眼配色',
}
