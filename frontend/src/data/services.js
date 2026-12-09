import {
  Building2,
  Cable,
  CircuitBoard,
  Lamp,
  LampFloor,
  Power,
  Wrench,
  Zap,
} from 'lucide-react'

import controlPanelImg from '../assets/images/control-panel.jpg'
import feederPillarImg from '../assets/images/feeder-pillar.jpeg'
import highMastImg from '../assets/images/hero-stadium-mast.jpg'
import panelsImg from '../assets/images/hero-panels.jpg'
import shopFloorImg from '../assets/images/shop-floor-lighting.jpg'
import streetLightImg from '../assets/images/street-light-pole.jpg'
import tollPlazaImg from '../assets/images/project-toll-plaza.jpg'
import substationImg from '../assets/images/transformer.jpg'

export const SERVICES = [
  {
    slug: 'lt-ht-turnkey-jobs',
    icon: Zap,
    image: substationImg,
    title: 'LT & HT Turnkey Jobs',
    short: 'Complete electrical contracting from design to commissioning.',
    description:
      'We execute complete LT and HT electrical turnkey jobs for industries, townships and government projects. Our scope covers design, material selection, supply, erection, testing and commissioning with a single point of responsibility.',
    offerings: [
      'Industrial plant electrification',
      'HT & LT cabling, structures and earthing',
      'Government and private turnkey projects',
      'Liaison work with the electricity board',
      'Redesign and modification of existing systems',
    ],
  },
  {
    slug: 'control-panel-manufacturing',
    icon: CircuitBoard,
    image: controlPanelImg,
    title: 'Control Panel Manufacturing',
    short: 'APFC, AMF, PCC, MCC, VFD and synchronizing panels built in-house.',
    description:
      'Every panel is designed, fabricated, wired and tested at our own facility. We build standard and custom panels to industrial quality standards using good quality materials and the latest technology.',
    offerings: [
      'APFC and capacitor panels',
      'AMF, DG and auto load sharing panels',
      'PCC, MCC, LT distribution and metering panels',
      'VFD, synchronizing and control desk panels',
      'Feeder pillar and lighting control panels',
    ],
  },
  {
    slug: 'unitised-substations',
    icon: Building2,
    image: panelsImg,
    title: 'Unitised & Compact Substations',
    short: 'Substations, transformers, RMUs and HT metering kiosks.',
    description:
      'We supply, erect and commission unitised and compact substations for reliable power distribution. Our team also handles transformer supply, HT metering kiosks and the associated structures.',
    offerings: [
      'Unitised and compact substations',
      'OLTC transformers and RMUs',
      'HT metering kiosks',
      'Supply of transformers',
      'Erection, testing and commissioning',
    ],
  },
  {
    slug: 'feeder-pillar-panels',
    icon: Cable,
    image: feederPillarImg,
    title: 'Feeder Pillar Panels',
    short: 'Weather-proof LT feeder pillars for townships and street lighting.',
    description:
      'Feeder pillar panels are used to terminate and distribute control circuits. We manufacture weather-proof, durable feeder pillars for industries, townships, housing societies and street lighting networks.',
    offerings: [
      'LT feeder pillars',
      'Street lighting feeder pillars',
      'Weather-proof galvanized enclosures',
      'Cable termination space',
      'Custom cut-outs and metering options',
    ],
  },
  {
    slug: 'high-mast-stadium-lighting',
    icon: LampFloor,
    image: highMastImg,
    title: 'High Mast & Stadium Lighting',
    short: 'Octagonal high masts, stadium flood lighting and NHAI lighting.',
    description:
      'We supply, assemble and install octagonal high masts and stadium flood lighting systems. Our team also executes NHAI and toll plaza lighting with reliable installation and commissioning.',
    offerings: [
      'Octagonal high mast poles',
      'Stadium and sports flood lighting',
      'NHAI and highway lighting',
      'Toll plaza lighting',
      'High mast installation and commissioning',
    ],
  },
  {
    slug: 'street-light-poles-led',
    icon: Lamp,
    image: streetLightImg,
    title: 'Street Light Poles & LED',
    short: 'Distributor of poles, LED lights, solar lights and high masts.',
    description:
      'As a distributor of street light poles, LED lights and octagonal high masts, we supply products for roads, townships and industrial campuses. We also support installation and maintenance.',
    offerings: [
      'Octagonal and tubular poles',
      'Decorative street light poles',
      'Energy efficient LED street lights',
      'Solar street lighting',
      'Pole supply, assembly and installation',
    ],
  },
  {
    slug: 'dg-amf-synchronizing',
    icon: Power,
    image: tollPlazaImg,
    title: 'DG, AMF & Synchronizing Systems',
    short: 'Genset control, AMF panels and auto load sharing systems.',
    description:
      'We manufacture DG set control panels including AMF, MCC and auto load sharing panels. Our team also handles genset erection, commissioning, sales, service and annual maintenance contracts.',
    offerings: [
      'AMF and DG control panels',
      'Synchronizing and auto load sharing panels',
      'Battery charger sets',
      'Genset erection and commissioning',
      'Genset service and AMC',
    ],
  },
  {
    slug: 'maintenance-special-jobs',
    icon: Wrench,
    image: shopFloorImg,
    title: 'Maintenance & Special Jobs',
    short: 'HT/LT repairs, AMC, test rigs and system upgrades.',
    description:
      'Beyond new projects, we repair and maintain HT and LT structures, redesign existing systems and develop special electro-mechanical test rigs. Annual maintenance contracts keep critical electrical systems running.',
    offerings: [
      'HT and LT structure repair',
      'Annual maintenance contracts',
      'Redesign and modification of existing systems',
      'Special purpose test rigs',
      'Electrical R&D and consulting',
    ],
  },
]

export const getService = (slug) => SERVICES.find((service) => service.slug === slug)
