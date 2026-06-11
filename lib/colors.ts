import type { SectionColor } from '@/types'
import type { IconType } from 'react-icons'
import {
  FaDice,
  FaHashtag,
  FaChartBar,
  FaCompassDrafting,
  FaChartLine,
  FaShuffle,
  FaTable,
  FaMicroscope,
} from 'react-icons/fa6'

// Full literal class strings so Tailwind's JIT keeps them in the build.
export type ColorTheme = {
  dot: string
  bar: string
  problemCard: string
  problemTitle: string
  sidebarActive: string
  badge: string
  accentText: string
  chartStroke: string
  chartFill: string
}

export const sectionColors: Record<SectionColor, ColorTheme> = {
  blue: {
    dot: 'bg-blue-500',
    bar: 'bg-blue-500',
    problemCard: 'border-l-4 border-blue-500 bg-blue-50',
    problemTitle: 'text-blue-900',
    sidebarActive: 'bg-gray-700 border-l-4 border-blue-500',
    badge: 'bg-blue-500 text-white',
    accentText: 'text-blue-700',
    chartStroke: '#3b82f6',
    chartFill: '#bfdbfe',
  },
  purple: {
    dot: 'bg-purple-500',
    bar: 'bg-purple-500',
    problemCard: 'border-l-4 border-purple-500 bg-purple-50',
    problemTitle: 'text-purple-900',
    sidebarActive: 'bg-gray-700 border-l-4 border-purple-500',
    badge: 'bg-purple-500 text-white',
    accentText: 'text-purple-700',
    chartStroke: '#a855f7',
    chartFill: '#e9d5ff',
  },
  green: {
    dot: 'bg-green-500',
    bar: 'bg-green-500',
    problemCard: 'border-l-4 border-green-500 bg-green-50',
    problemTitle: 'text-green-900',
    sidebarActive: 'bg-gray-700 border-l-4 border-green-500',
    badge: 'bg-green-500 text-white',
    accentText: 'text-green-700',
    chartStroke: '#22c55e',
    chartFill: '#bbf7d0',
  },
  amber: {
    dot: 'bg-amber-500',
    bar: 'bg-amber-500',
    problemCard: 'border-l-4 border-amber-500 bg-amber-50',
    problemTitle: 'text-amber-900',
    sidebarActive: 'bg-gray-700 border-l-4 border-amber-500',
    badge: 'bg-amber-500 text-white',
    accentText: 'text-amber-700',
    chartStroke: '#f59e0b',
    chartFill: '#fde68a',
  },
  orange: {
    dot: 'bg-orange-500',
    bar: 'bg-orange-500',
    problemCard: 'border-l-4 border-orange-500 bg-orange-50',
    problemTitle: 'text-orange-900',
    sidebarActive: 'bg-gray-700 border-l-4 border-orange-500',
    badge: 'bg-orange-500 text-white',
    accentText: 'text-orange-700',
    chartStroke: '#f97316',
    chartFill: '#fed7aa',
  },
  red: {
    dot: 'bg-red-500',
    bar: 'bg-red-500',
    problemCard: 'border-l-4 border-red-500 bg-red-50',
    problemTitle: 'text-red-900',
    sidebarActive: 'bg-gray-700 border-l-4 border-red-500',
    badge: 'bg-red-500 text-white',
    accentText: 'text-red-700',
    chartStroke: '#ef4444',
    chartFill: '#fecaca',
  },
  teal: {
    dot: 'bg-teal-500',
    bar: 'bg-teal-500',
    problemCard: 'border-l-4 border-teal-500 bg-teal-50',
    problemTitle: 'text-teal-900',
    sidebarActive: 'bg-gray-700 border-l-4 border-teal-500',
    badge: 'bg-teal-500 text-white',
    accentText: 'text-teal-700',
    chartStroke: '#14b8a6',
    chartFill: '#99f6e4',
  },
  indigo: {
    dot: 'bg-indigo-500',
    bar: 'bg-indigo-500',
    problemCard: 'border-l-4 border-indigo-500 bg-indigo-50',
    problemTitle: 'text-indigo-900',
    sidebarActive: 'bg-gray-700 border-l-4 border-indigo-500',
    badge: 'bg-indigo-500 text-white',
    accentText: 'text-indigo-700',
    chartStroke: '#6366f1',
    chartFill: '#c7d2fe',
  },
}

export const sectionMeta: { id: number; title: string; icon: IconType; color: SectionColor }[] = [
  { id: 1, title: 'Events & Probability', icon: FaDice, color: 'blue' },
  { id: 2, title: 'Combinatorics', icon: FaHashtag, color: 'purple' },
  { id: 3, title: 'Probability Distributions', icon: FaChartBar, color: 'green' },
  { id: 4, title: 'Discovering Formalism', icon: FaCompassDrafting, color: 'amber' },
  { id: 5, title: 'PMF, PDF, and CDF', icon: FaChartLine, color: 'orange' },
  { id: 6, title: 'Conditional Probability', icon: FaShuffle, color: 'red' },
  { id: 7, title: 'Data Analysis', icon: FaTable, color: 'teal' },
  { id: 8, title: 'Statistical Inference', icon: FaMicroscope, color: 'indigo' },
]
