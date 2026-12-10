import {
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

import amfPanelImg from '../assets/images/amf-panel.jpg'
import apfcPanelImg from '../assets/images/apfc-panel.jpeg'
import autoLoadSwitchingImg from '../assets/images/auto-load-switching.jpeg'
import batteryChargerImg from '../assets/images/battery-charger.jpg'
import conveyorAutomationImg from '../assets/images/conveyor-automation.jpeg'
import decorativePoleImg from '../assets/images/decorative-pole.jpg'
import dgChangeOverImg from '../assets/images/dg-change-over.jpg'
import dgGensetsImg from '../assets/images/dg-gensets.jpg'
import dgPanelImg from '../assets/images/dg-panel.jpg'
import feederPillarImg from '../assets/images/feeder-pillar (1).jpeg'
import greavesD2Img from '../assets/images/greaves-d2.jpg'
import greavesD4Img from '../assets/images/greaves-d4.jpg'
import highMastImg from '../assets/images/high-mast (1).jpg'
import htControlPccImg from '../assets/images/ht-control-pcc.jpg'
import htLtProjectsImg from '../assets/images/ht-lt-projects.jpg'
import industrialLedLightingImg from '../assets/images/industrial-led-lighting.jpg'
import ltSwitchBoardImg from '../assets/images/lt-switch-board.jpeg'
import mccPanelImg from '../assets/images/mcc-panel.jpg'
import meteringPanelImg from '../assets/images/metering-panel.jpg'
import miniHighMastImg from '../assets/images/mini-high-mast.jpg'
import msebBoardImg from '../assets/images/mseb-board.jpg'
import nhaiStreetLightImg from '../assets/images/nhai-street-light.jpeg'
import pccPanelImg from '../assets/images/pcc-panel.jpeg'
import powerDistributionImg from '../assets/images/power-distribution.jpg'
import rndTestRigsImg from '../assets/images/rnd-test-rigs.jpg'
import switchingStationImg from '../assets/images/switching-station.jpg'
import synchronizingPanelImg from '../assets/images/synchronizing-panel.jpeg'
import testingPanelImg from '../assets/images/testing-panel.jpg'
import tollPlazaImg from '../assets/images/toll-plaza.jpg'

const QUALITY_NOTE =
  'Our panels and equipment are fabricated using quality-approved raw materials and components, tested on various parameters prior to dispatch, and designed for durability, high performance, trouble-free operation, low maintenance, and low power consumption.'

const COMMON_OFFERINGS = [
  'Industrial plants and manufacturing units',
  'Commercial buildings and housing societies',
  'Hospitals, data centers, and educational institutions',
  'NHAI and highway infrastructure projects',
  'MSEB electrical board and turnkey HT/LT work',
]

export const SERVICES = [
  {
    slug: 'synchronizing-panel',
    icon: Layers,
    image: synchronizingPanelImg,
    title: 'Synchronizing Panel',
    short:
      'Synchronize multiple DG sets for seamless power transfer and load sharing in industrial setups.',
    description:
      'Synchronizing Panel from OM EKDANTAY ELECTRICALS is built for demanding industrial, commercial, and infrastructure environments. Synchronize multiple DG sets for seamless power transfer and load sharing in industrial setups.\n\n' +
      'Synchronization helps different DG sets behave as a virtual single unit and eliminates subdivision of total load. It helps in transferring load from one unit to another during service periods, so the unit requiring service can be shut off without interrupting critical load. During low load, a single unit can be run and more units synchronized as the load increases.\n\n' +
      QUALITY_NOTE,
    offerings: COMMON_OFFERINGS,
  },
  {
    slug: 'amf-panels',
    icon: Power,
    image: amfPanelImg,
    title: 'AMF Panels',
    short:
      'Automatic Mains Failure panels that switch to DG power during mains failure automatically.',
    description:
      'AMF Panels from OM EKDANTAY ELECTRICALS are built for demanding industrial, commercial, and infrastructure environments. Automatic Mains Failure panels switch to DG power during mains failure automatically.\n\n' +
      'AMF panels automatically detect power failure and transfer the load to the generator, then switch back to the main supply once power is restored. Built with premium components and advanced technology, these panels provide reliable performance, safety, and efficiency.\n\n' +
      QUALITY_NOTE,
    offerings: COMMON_OFFERINGS,
  },
  {
    slug: 'auto-load-switching-panels',
    icon: Zap,
    image: autoLoadSwitchingImg,
    title: 'Auto Load Switching Panels',
    short:
      'Intelligent load management panels that distribute power efficiently across circuits.',
    description:
      'Auto Load Switching Panels from OM EKDANTAY ELECTRICALS are built for demanding industrial, commercial, and infrastructure environments. Intelligent load management panels distribute power efficiently across circuits.\n\n' +
      QUALITY_NOTE,
    offerings: COMMON_OFFERINGS,
  },
  {
    slug: 'battery-charger-set',
    icon: BatteryCharging,
    image: batteryChargerImg,
    title: 'Battery Charger Set',
    short:
      'Reliable battery charging systems for backup power and industrial DC applications.',
    description:
      'Battery Charger Set from OM EKDANTAY ELECTRICALS is built for demanding industrial, commercial, and infrastructure environments. Reliable battery charging systems for backup power and industrial DC applications.\n\n' +
      QUALITY_NOTE,
    offerings: COMMON_OFFERINGS,
  },
  {
    slug: 'conveyor-automation-panel',
    icon: Cog,
    image: conveyorAutomationImg,
    title: 'Conveyor Automation Panel',
    short:
      'Custom control panels for conveyor systems with PLC integration and motor control.',
    description:
      'Conveyor Automation Panel from OM EKDANTAY ELECTRICALS is built for demanding industrial, commercial, and infrastructure environments. Custom control panels for conveyor systems with PLC integration and motor control.\n\n' +
      QUALITY_NOTE,
    offerings: COMMON_OFFERINGS,
  },
  {
    slug: 'dg-manual-change-over-panel',
    icon: Settings,
    image: dgChangeOverImg,
    title: 'DG Manual Change Over Panel',
    short:
      'Manual transfer panels for safe switching between mains and DG power sources.',
    description:
      'DG Manual Change Over Panel from OM EKDANTAY ELECTRICALS is built for demanding industrial, commercial, and infrastructure environments. Manual transfer panels ensure safe switching between mains and DG power sources.\n\n' +
      QUALITY_NOTE,
    offerings: COMMON_OFFERINGS,
  },
  {
    slug: 'dg-panels',
    icon: Gauge,
    image: dgPanelImg,
    title: 'DG Panels',
    short:
      'Comprehensive diesel generator control panels for industrial and commercial installations.',
    description:
      'DG Panels from OM EKDANTAY ELECTRICALS are built for demanding industrial, commercial, and infrastructure environments. Comprehensive diesel generator control panels engineered for industrial and commercial installations.\n\n' +
      QUALITY_NOTE,
    offerings: COMMON_OFFERINGS,
  },
  {
    slug: 'testing-panels',
    icon: ShieldCheck,
    image: testingPanelImg,
    title: 'Testing Panels',
    short:
      'Specialized test rigs and testing panels for electrical equipment validation.',
    description:
      'Testing Panels from OM EKDANTAY ELECTRICALS are built for demanding industrial, commercial, and infrastructure environments. Specialized test rigs and testing panels for electrical equipment validation.\n\n' +
      QUALITY_NOTE,
    offerings: COMMON_OFFERINGS,
  },
  {
    slug: 'lt-switch-boards',
    icon: CircuitBoard,
    image: ltSwitchBoardImg,
    title: 'L.T. Switch Boards',
    short:
      'Low tension switch boards for safe power distribution in residential and commercial buildings.',
    description:
      'L.T. Switch Boards from OM EKDANTAY ELECTRICALS are built for demanding industrial, commercial, and infrastructure environments. Low tension switch boards provide safe power distribution in residential and commercial buildings.\n\n' +
      QUALITY_NOTE,
    offerings: COMMON_OFFERINGS,
  },
  {
    slug: 'metering-panel',
    icon: Gauge,
    image: meteringPanelImg,
    title: 'Metering Panel',
    short:
      'Precision metering panels for accurate energy monitoring and billing applications.',
    description:
      'Metering Panel from OM EKDANTAY ELECTRICALS is built for demanding industrial, commercial, and infrastructure environments. Precision metering panels ensure accurate energy monitoring and billing applications.\n\n' +
      QUALITY_NOTE,
    offerings: COMMON_OFFERINGS,
  },
  {
    slug: 'power-control-center-pcc',
    icon: Factory,
    image: pccPanelImg,
    title: 'Power Control Center (PCC)',
    short:
      'Centralized power control with feeder breakers, supply breakers, and motor control systems.',
    description:
      'Power Control Center (PCC) from OM EKDANTAY ELECTRICALS is built for demanding industrial, commercial, and infrastructure environments. Centralized power control with feeder breakers, supply breakers, and motor control systems.\n\n' +
      'Power Control Centre is a main power control panel consisting of feeder breakers, supply breakers, monitoring devices, and control devices. It is used in all industrial control systems to control power supply to various units and equipment as per their load requirement.\n\n' +
      QUALITY_NOTE,
    offerings: COMMON_OFFERINGS,
  },
  {
    slug: 'power-distribution-panels',
    icon: Cable,
    image: powerDistributionImg,
    title: 'Power Distribution Panels',
    short:
      'Robust distribution panels for organized and protected electrical distribution networks.',
    description:
      'Power Distribution Panels from OM EKDANTAY ELECTRICALS are built for demanding industrial, commercial, and infrastructure environments. Robust distribution panels for organized and protected electrical distribution networks.\n\n' +
      QUALITY_NOTE,
    offerings: COMMON_OFFERINGS,
  },
  {
    slug: 'switching-stations',
    icon: Building2,
    image: switchingStationImg,
    title: 'Switching Stations',
    short:
      'Outdoor and indoor switching stations for power network control and isolation.',
    description:
      'Switching Stations from OM EKDANTAY ELECTRICALS are built for demanding industrial, commercial, and infrastructure environments. Outdoor and indoor switching stations for power network control and isolation.\n\n' +
      QUALITY_NOTE,
    offerings: COMMON_OFFERINGS,
  },
  {
    slug: 'mcc-panels',
    icon: Settings,
    image: mccPanelImg,
    title: 'MCC Panels',
    short:
      'Motor Control Centre panels for centralized motor starting, protection, and monitoring.',
    description:
      'MCC Panels from OM EKDANTAY ELECTRICALS are built for demanding industrial, commercial, and infrastructure environments. Motor Control Centre panels for centralized motor starting, protection, and monitoring.\n\n' +
      'Motor Control Centre panels are effectively used with motors or submersible pumps to provide sufficient protection from overloads and short circuits. These are high on performance, require low maintenance, and can withstand extreme temperature variations.\n\n' +
      QUALITY_NOTE,
    offerings: COMMON_OFFERINGS,
  },
  {
    slug: 'ht-control-pcc-panel',
    icon: PlugZap,
    image: htControlPccImg,
    title: 'HT Control / PCC Panel',
    short:
      'High-tension control and power control center panels for heavy industrial applications.',
    description:
      'HT Control / PCC Panel from OM EKDANTAY ELECTRICALS is built for demanding industrial, commercial, and infrastructure environments. High-tension control and power control center panels for heavy industrial applications.\n\n' +
      QUALITY_NOTE,
    offerings: COMMON_OFFERINGS,
  },
  {
    slug: 'apfc-panels',
    icon: CircuitBoard,
    image: apfcPanelImg,
    title: 'APFC Panels',
    short:
      'Automatic Power Factor Control panels to optimize electricity costs and improve efficiency.',
    description:
      'APFC Panels from OM EKDANTAY ELECTRICALS are built for demanding industrial, commercial, and infrastructure environments. Automatic Power Factor Control panels optimize electricity costs and improve efficiency.\n\n' +
      'Automatic Power Factor Control panels are used in commercial buildings and industries where there is fluctuation in voltage and power supply. They switch capacitors in and out to maintain power factor and reduce electricity bills.\n\n' +
      QUALITY_NOTE,
    offerings: COMMON_OFFERINGS,
  },
  {
    slug: 'feeder-pillar-panels',
    icon: Cable,
    image: feederPillarImg,
    title: 'Feeder Pillar Panels',
    short:
      'Terminate and distribute control circuits for industrial and municipal power distribution.',
    description:
      'Feeder Pillar Panels from OM EKDANTAY ELECTRICALS are built for demanding industrial, commercial, and infrastructure environments. Terminate and distribute control circuits for industrial and municipal power distribution.\n\n' +
      QUALITY_NOTE,
    offerings: COMMON_OFFERINGS,
  },
  {
    slug: 'greaves-d4-series-diesel-engines',
    icon: Power,
    image: greavesD4Img,
    title: 'Greaves D4 Series Diesel Engines',
    short:
      'High-performance Greaves D4 series diesel engines for reliable backup power generation.',
    description:
      'Greaves D4 Series Diesel Engines from OM EKDANTAY ELECTRICALS are built for demanding industrial, commercial, and infrastructure environments. High-performance Greaves D4 series diesel engines provide reliable backup power generation.\n\n' +
      QUALITY_NOTE,
    offerings: COMMON_OFFERINGS,
  },
  {
    slug: 'greaves-d2-series-diesel-engines',
    icon: Power,
    image: greavesD2Img,
    title: 'Greaves D2 Series Diesel Engines',
    short:
      'Compact and efficient Greaves D2 series engines ideal for smaller commercial applications.',
    description:
      'Greaves D2 Series Diesel Engines from OM EKDANTAY ELECTRICALS are built for demanding industrial, commercial, and infrastructure environments. Compact and efficient Greaves D2 series engines are ideal for smaller commercial applications.\n\n' +
      QUALITY_NOTE,
    offerings: COMMON_OFFERINGS,
  },
  {
    slug: 'all-types-of-dg-gensets',
    icon: Wrench,
    image: dgGensetsImg,
    title: 'All Types of DG Gensets',
    short:
      'Sales, service, and annual maintenance for all types of diesel generator sets.',
    description:
      'All Types of DG Gensets from OM EKDANTAY ELECTRICALS are supported for demanding industrial, commercial, and infrastructure environments. We provide sales, service, and annual maintenance for all types of diesel generator sets.\n\n' +
      QUALITY_NOTE,
    offerings: COMMON_OFFERINGS,
  },
  {
    slug: 'decorative-street-light-poles',
    icon: Lamp,
    image: decorativePoleImg,
    title: 'Decorative Street Light Poles',
    short:
      'Elegant and durable decorative street light poles to enhance outdoor areas across Pune.',
    description:
      'Decorative Street Light Poles from OM EKDANTAY ELECTRICALS are built for demanding industrial, commercial, and infrastructure environments. Elegant and durable decorative street light poles enhance outdoor areas across Pune.\n\n' +
      QUALITY_NOTE,
    offerings: COMMON_OFFERINGS,
  },
  {
    slug: 'high-mast-street-light-poles',
    icon: LampFloor,
    image: highMastImg,
    title: 'High Mast & Street Light Poles',
    short:
      '25 MTR & 30 MTR high masts with LED flood lights per NHAI specifications.',
    description:
      'High Mast & Street Light Poles from OM EKDANTAY ELECTRICALS are built for demanding industrial, commercial, and infrastructure environments. We supply and install 25 MTR & 30 MTR high masts with LED flood lights per NHAI specifications.\n\n' +
      QUALITY_NOTE,
    offerings: COMMON_OFFERINGS,
  },
  {
    slug: 'mini-high-mast',
    icon: LampFloor,
    image: miniHighMastImg,
    title: 'Mini High Mast',
    short:
      'Compact LED mini high mast installations for urban and commercial zones in PCMC area.',
    description:
      'Mini High Mast from OM EKDANTAY ELECTRICALS is built for demanding industrial, commercial, and infrastructure environments. Compact LED mini high mast installations serve urban and commercial zones in the PCMC area.\n\n' +
      QUALITY_NOTE,
    offerings: COMMON_OFFERINGS,
  },
  {
    slug: 'industrial-playground-led-lighting',
    icon: Lightbulb,
    image: industrialLedLightingImg,
    title: 'Industrial & Playground LED Lighting',
    short:
      'Energy-efficient LED lighting solutions for industrial facilities and playgrounds.',
    description:
      'Industrial & Playground LED Lighting from OM EKDANTAY ELECTRICALS is built for demanding industrial, commercial, and infrastructure environments. Energy-efficient LED lighting solutions serve industrial facilities and playgrounds.\n\n' +
      QUALITY_NOTE,
    offerings: COMMON_OFFERINGS,
  },
  {
    slug: 'turnkey-ht-lt-projects',
    icon: Zap,
    image: htLtProjectsImg,
    title: 'Turnkey HT & LT Projects',
    short:
      'End-to-end high and low tension electrical work for industrial and infrastructure projects.',
    description:
      'Turnkey HT & LT Projects from OM EKDANTAY ELECTRICALS are executed for demanding industrial, commercial, and infrastructure environments. End-to-end high and low tension electrical work covers industrial and infrastructure projects.\n\n' +
      QUALITY_NOTE,
    offerings: COMMON_OFFERINGS,
  },
  {
    slug: 'toll-plaza-electrification',
    icon: Building2,
    image: tollPlazaImg,
    title: 'Toll Plaza Electrification',
    short:
      'Complete electrical infrastructure for highway toll plazas including lighting and power.',
    description:
      'Toll Plaza Electrification from OM EKDANTAY ELECTRICALS is built for demanding industrial, commercial, and infrastructure environments. We deliver complete electrical infrastructure for highway toll plazas including lighting and power.\n\n' +
      QUALITY_NOTE,
    offerings: COMMON_OFFERINGS,
  },
  {
    slug: 'nhai-street-light-pole-contracts',
    icon: Sun,
    image: nhaiStreetLightImg,
    title: 'NHAI Street Light Pole Contracts',
    short:
      'National highway street light pole supply and installation per NHAI technical standards.',
    description:
      'NHAI Street Light Pole Contracts from OM EKDANTAY ELECTRICALS are executed for demanding industrial, commercial, and infrastructure environments. National highway street light pole supply and installation follow NHAI technical standards.\n\n' +
      QUALITY_NOTE,
    offerings: COMMON_OFFERINGS,
  },
  {
    slug: 'mseb-electrical-board-work',
    icon: BadgeCheck,
    image: msebBoardImg,
    title: 'MSEB Electrical Board Work',
    short:
      'Authorized MSEB electrical board work including liaison, approvals, and compliance.',
    description:
      'MSEB Electrical Board Work from OM EKDANTAY ELECTRICALS is executed for demanding industrial, commercial, and infrastructure environments. Authorized MSEB electrical board work includes liaison, approvals, and compliance.\n\n' +
      QUALITY_NOTE,
    offerings: COMMON_OFFERINGS,
  },
  {
    slug: 'rd-test-rigs-for-electrical-systems',
    icon: Wrench,
    image: rndTestRigsImg,
    title: 'R&D / Test Rigs for Electrical Systems',
    short:
      'Custom-designed test rigs and R&D solutions for electrical equipment testing.',
    description:
      'R&D / Test Rigs for Electrical Systems from OM EKDANTAY ELECTRICALS are built for demanding industrial, commercial, and infrastructure environments. Custom-designed test rigs and R&D solutions support electrical equipment testing.\n\n' +
      QUALITY_NOTE,
    offerings: COMMON_OFFERINGS,
  },
]

export const getService = (slug) => SERVICES.find((service) => service.slug === slug)
