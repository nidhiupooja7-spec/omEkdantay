import {
  Award,
  BadgeCheck,
  BatteryCharging,
  Building2,
  Cable,
  CircuitBoard,
  Cog,
  Factory,
  Gauge,
  Lamp,
  LampFloor,
  Layers,
  Lightbulb,
  PlugZap,
  Power,
  Settings,
  ShieldCheck,
  Sun,
  Wrench,
  Zap,
} from 'lucide-react'

export const ICONS = {
  Zap,
  CircuitBoard,
  Building2,
  Cable,
  LampFloor,
  Lamp,
  Power,
  Wrench,
  Gauge,
  PlugZap,
  Lightbulb,
  Factory,
  ShieldCheck,
  BatteryCharging,
  Sun,
  Layers,
  Settings,
  Cog,
  Award,
  BadgeCheck,
}

export const ICON_NAMES = Object.keys(ICONS)

export const getIcon = (name) => ICONS[name] || Zap
