import controlPanelImg from '../assets/images/control-panel.jpg'
import feederPillarImg from '../assets/images/feeder-pillar.jpeg'
import panelsImg from '../assets/images/hero-panels.jpg'
import facadeLightingImg from '../assets/images/project-facade-lighting.jpg'
import highMastInstallImg from '../assets/images/project-high-mast-install.jpg'
import highwayLightingImg from '../assets/images/project-highway-lighting.jpg'
import stadiumImg from '../assets/images/project-stadium.jpg'
import tollPlazaImg from '../assets/images/project-toll-plaza.jpg'
import shopFloorImg from '../assets/images/shop-floor-lighting.jpg'
import streetLightImg from '../assets/images/street-light-pole.jpg'
import substationImg from '../assets/images/transformer.jpg'

export const PROJECT_CATEGORIES = [
  'All',
  'Turnkey',
  'Panel Manufacturing',
  'Street Lighting',
  'High Mast',
  'Stadium Lighting',
  'Building Lighting',
  'Feeder Pillars',
]

export const PROJECTS = [
  {
    slug: 'ht-substation-erection',
    title: 'HT Substation Erection & Commissioning',
    category: 'Turnkey',
    image: substationImg,
    location: 'Pune, Maharashtra',
    summary: 'Erection, testing and commissioning of an HT substation for an industrial unit.',
    description:
      'A complete HT substation package executed for an industrial client. The work covered equipment erection, transformer installation, HT and LT cabling, earthing and final commissioning with safety checks at every stage.',
    scope: [
      'HT structure and equipment erection',
      'Transformer installation',
      'HT & LT cabling and earthing',
      'Testing and commissioning',
    ],
  },
  {
    slug: 'industrial-plant-electrification',
    title: 'Industrial Plant Electrification',
    category: 'Turnkey',
    image: panelsImg,
    location: 'Chakan, Pune',
    summary: 'LT distribution and plant electrification for a manufacturing facility.',
    description:
      'End-to-end plant electrification for a manufacturing unit, including LT panels, distribution boards, cable routing, machine power connections and shop-floor lighting.',
    scope: [
      'LT panels and distribution boards',
      'Cable routing and termination',
      'Machine power connections',
      'Shop-floor lighting',
    ],
  },
  {
    slug: 'highway-led-street-lighting',
    title: 'Highway LED Street Lighting',
    category: 'Street Lighting',
    image: highwayLightingImg,
    location: 'Maharashtra',
    summary: 'LED street lighting along a highway stretch with pole supply and installation.',
    description:
      'Supply, assembly and installation of octagonal street light poles with energy efficient LED luminaires, feeder pillars and control gear for a highway lighting stretch.',
    scope: [
      'Octagonal pole supply',
      'LED luminaire installation',
      'Feeder pillar and cabling',
      'Testing and commissioning',
    ],
  },
  {
    slug: 'toll-plaza-lighting',
    title: 'Toll Plaza Lighting',
    category: 'High Mast',
    image: tollPlazaImg,
    location: 'Maharashtra',
    summary: 'High-mast and area lighting for a toll plaza.',
    description:
      'High mast and area lighting for a toll plaza, covering mast supply, flood light installation, LT distribution and commissioning for safe night-time operations.',
    scope: [
      'High mast supply and installation',
      'Toll booth area lighting',
      'LT distribution and control',
      'Commissioning',
    ],
  },
  {
    slug: 'high-mast-installation',
    title: 'High Mast Installation',
    category: 'High Mast',
    image: highMastInstallImg,
    location: 'Pune, Maharashtra',
    summary: 'Octagonal high mast installation for a large open area.',
    description:
      'Assembly and erection of an octagonal high mast with flood light fitment, alignment and commissioning for a large open area.',
    scope: [
      'Foundation coordination',
      'Mast assembly and erection',
      'Flood light installation',
      'Alignment and commissioning',
    ],
  },
  {
    slug: 'stadium-flood-lighting',
    title: 'Stadium Flood Lighting',
    category: 'Stadium Lighting',
    image: stadiumImg,
    location: 'Pune, Maharashtra',
    summary: 'Flood lighting for a sports ground with high-output luminaires.',
    description:
      'Stadium flood lighting designed for uniform illumination across the playing area, including mast installation, luminaire fitment, control switching and aiming.',
    scope: [
      'Flood light design support',
      'Mast and luminaire installation',
      'Control and switching',
      'Aim and commissioning',
    ],
  },
  {
    slug: 'led-facade-lighting',
    title: 'LED Facade Lighting',
    category: 'Building Lighting',
    image: facadeLightingImg,
    location: 'Pune, Maharashtra',
    summary: 'Decorative and functional LED facade lighting for a commercial building.',
    description:
      'LED facade lighting for a commercial building, combining architectural highlighting with functional illumination and reliable driver and control wiring.',
    scope: [
      'Facade lighting layout',
      'LED fixture installation',
      'Driver and control wiring',
      'Testing and handover',
    ],
  },
  {
    slug: 'control-panel-manufacturing',
    title: 'Control Panel Manufacturing',
    category: 'Panel Manufacturing',
    image: controlPanelImg,
    location: 'Chinchwad, Pune',
    summary: 'In-house manufacturing of LT control and distribution panels.',
    description:
      'Design, fabrication, wiring and factory testing of LT control and distribution panels manufactured at our own facility for an industrial installation.',
    scope: [
      'Panel design and fabrication',
      'Wiring and component assembly',
      'Factory testing',
      'Dispatch and installation support',
    ],
  },
  {
    slug: 'feeder-pillar-network',
    title: 'Feeder Pillar Network',
    category: 'Feeder Pillars',
    image: feederPillarImg,
    location: 'Pune, Maharashtra',
    summary: 'Weather-proof feeder pillars for a township distribution network.',
    description:
      'Manufacturing and installation of weather-proof feeder pillars for a township distribution network, including cable termination and outdoor installation.',
    scope: [
      'Feeder pillar manufacturing',
      'Cable termination',
      'Outdoor installation',
      'Testing and commissioning',
    ],
  },
  {
    slug: 'street-light-pole-supply',
    title: 'Street Light Pole Supply',
    category: 'Street Lighting',
    image: streetLightImg,
    location: 'Pune, Maharashtra',
    summary: 'Supply and assembly of octagonal street light poles for a civic project.',
    description:
      'Supply and assembly of octagonal street light poles with luminaire fitment for a civic lighting project, supported by site assembly and installation guidance.',
    scope: [
      'Pole manufacturing and galvanizing',
      'Luminaire fitment',
      'Transport and supply',
      'Site assembly support',
    ],
  },
  {
    slug: 'campus-area-lighting',
    title: 'Campus & Area Lighting',
    category: 'Street Lighting',
    image: shopFloorImg,
    location: 'Pune, Maharashtra',
    summary: 'Area and campus lighting for an industrial establishment.',
    description:
      'Area and campus lighting for an industrial establishment, covering pole and luminaire supply, LT cabling, distribution and commissioning.',
    scope: [
      'Pole and luminaire supply',
      'LT cabling',
      'Distribution board',
      'Testing and commissioning',
    ],
  },
]

export const getProject = (slug) => PROJECTS.find((project) => project.slug === slug)
