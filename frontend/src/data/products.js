import amfPanelImg from '../assets/images/amf-panel.jpg'
import apfcPanelImg from '../assets/images/apfc-panel.jpeg'
import controlPanelImg from '../assets/images/control-panel.jpg'
import conveyorAutomationImg from '../assets/images/conveyor-automation.jpeg'
import feederPillarImg from '../assets/images/feeder-pillar (1).jpeg'
import highMastImg from '../assets/images/high-mast (1).jpg'
import htControlPccImg from '../assets/images/ht-control-pcc.jpg'
import industrialLedImg from '../assets/images/industrial-led-lighting.jpg'
import ltSwitchBoardImg from '../assets/images/lt-switch-board.jpeg'
import mccPanelImg from '../assets/images/mcc-panel.jpg'
import pccPanelImg from '../assets/images/pcc-panel.jpeg'
import powerDistributionImg from '../assets/images/power-distribution.jpg'
import streetLightImg from '../assets/images/street-light-pole.jpg'
import synchronizingPanelImg from '../assets/images/synchronizing-panel.jpeg'
import substationImg from '../assets/images/transformer.jpg'

export const slugifyProduct = (value) =>
  String(value || '')
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')

export const getProductSlug = (product) =>
  product?.slug || slugifyProduct(product?.title) || product?._id || ''

export const PRODUCT_CATEGORIES = ['All', 'Control Panels', 'Distribution', 'Lighting', 'Substations']

export const PRODUCTS = [
  {
    slug: 'synchronizing-panel',
    title: 'Synchronizing Panel',
    category: 'Control Panels',
    image: synchronizingPanelImg,
    description:
      'Synchronizes two or more DG sets so they behave as a single power source. Load can be transferred between units for service without interrupting critical supply.',
    features: [
      'Manual or automatic operation',
      'Load sharing between DG sets',
      'Service without production loss',
    ],
  },
  {
    slug: 'lt-control-mcc-panel',
    title: 'LT Control / MCC Panel',
    category: 'Control Panels',
    image: mccPanelImg,
    description:
      'LT panels receive power from a generator or transformer and distribute it to devices and distribution boards. MCC panels protect motors and submersible pumps from overloads and short circuits.',
    features: ['Rugged industrial construction', 'Low power consumption', 'Low maintenance'],
  },
  {
    slug: 'ht-control-pcc-panel',
    title: 'HT Control / PCC Panel',
    category: 'Control Panels',
    image: htControlPccImg,
    description:
      'Power control centres with feeder breakers, supply breakers, monitoring and control devices. They control power supply to various units as per their load requirement.',
    features: ['Main switchboard application', 'Feeder and supply breakers', 'Monitoring and control devices'],
  },
  {
    slug: 'control-desk-panel',
    title: 'Control Desk Panel',
    category: 'Control Panels',
    image: controlPanelImg,
    description:
      'Fully compartmentalized or non-compartmentalized control desks with indicators and meters for industrial machinery, test kits and boiler control applications.',
    features: ['Indicators and meters', 'Compartmentalized design', 'Custom shapes on request'],
  },
  {
    slug: 'distribution-panel',
    title: 'Distribution Panel',
    category: 'Distribution',
    image: powerDistributionImg,
    description:
      'Distribution panels with or without door interlocks, built with modern fabrication technology and enough space for clean cable termination.',
    features: ['Door interlock options', 'Cable termination space', 'Indoor and outdoor use'],
  },
  {
    slug: 'apfc-panel',
    title: 'APFC Panel',
    category: 'Control Panels',
    image: apfcPanelImg,
    description:
      'Automatic Power Factor Control panels switch capacitors in and out as the load varies. They help reduce electricity bills and protect equipment from voltage fluctuations.',
    features: ['Automatic capacitor switching', 'Suitable for variable loads', 'Reduces power cost'],
  },
  {
    slug: 'vfd-control-panel',
    title: 'VFD Control Panel',
    category: 'Control Panels',
    image: conveyorAutomationImg,
    description:
      'Variable Frequency Drive panels control the speed of electric motors and feed pumps. Widely used in drilling, pumping, tube mills, paper mills, extruders and rolling mills.',
    features: ['Variable speed control', 'Motor and pump applications', 'Tested on speed parameters'],
  },
  {
    slug: 'lighting-control-panel',
    title: 'Lighting Control Panel',
    category: 'Distribution',
    image: ltSwitchBoardImg,
    description:
      'Distribution and lighting control panels for plants, designed around the specific lighting requirements of the client and site.',
    features: ['Plant lighting distribution', 'Custom circuit layout', 'Reliable switching'],
  },
  {
    slug: 'feeder-pillar-panel',
    title: 'Feeder Pillar Panel',
    category: 'Distribution',
    image: feederPillarImg,
    description:
      'Weather-proof feeder pillars used to terminate and distribute control circuits in industries, townships and housing societies.',
    features: ['Weather-proof enclosure', 'Outdoor installation', 'Multiple cut-out options'],
  },
  {
    slug: 'boiler-feeder-panel',
    title: 'Boiler Feeder Panel',
    category: 'Control Panels',
    image: pccPanelImg,
    description:
      'Boiler control panels built with quality-approved raw materials and components, tested on performance parameters before dispatch.',
    features: ['Quality-approved components', 'Factory tested', 'Boiler control applications'],
  },
  {
    slug: 'amf-dg-panel',
    title: 'AMF & DG Panel',
    category: 'Control Panels',
    image: amfPanelImg,
    description:
      'AMF, DG changeover and auto load switching panels for reliable backup power. Options include DG manual changeover, dual MSEB AMF and battery charger sets.',
    features: ['Auto mains failure', 'DG changeover', 'Battery charger options'],
  },
  {
    slug: 'street-light-pole',
    title: 'Street Light Pole',
    category: 'Lighting',
    image: streetLightImg,
    description:
      'Octagonal, tubular and decorative street light poles supplied and assembled for roads, townships and industrial campuses.',
    features: ['Octagonal and tubular designs', 'Decorative options', 'Supply and assembly'],
  },
  {
    slug: 'high-mast-pole',
    title: 'High Mast Pole',
    category: 'Lighting',
    image: highMastImg,
    description:
      'Octagonal high mast poles for large open areas, highways, toll plazas and stadium lighting, with installation and commissioning support.',
    features: ['Octagonal high masts', 'Highway and toll plaza use', 'Installation support'],
  },
  {
    slug: 'led-stadium-lighting',
    title: 'LED & Stadium Lighting',
    category: 'Lighting',
    image: industrialLedImg,
    description:
      'Energy efficient LED street lights and stadium flood lighting for roads, sports grounds and public spaces.',
    features: ['Energy efficient LED', 'Stadium flood lights', 'Solar lighting options'],
  },
  {
    slug: 'unitised-substation-transformer',
    title: 'Unitised Substation & Transformer',
    category: 'Substations',
    image: substationImg,
    description:
      'Unitised and compact substations, OLTC transformers, RMUs and HT metering kiosks for reliable power distribution.',
    features: ['Unitised and compact designs', 'OLTC transformers', 'HT metering kiosks'],
  },
]

export const PRODUCT_STRENGTH = [
  'AMF Panel',
  'Auto Load Switching Panel',
  'Battery Charger Set',
  'Conveyor Automation Panel',
  'DG Manual Change Over Panel',
  'DG Panel',
  'Training Panel',
  'L.T. Switch Board',
  'Metering Panel',
  'Power Control Center',
  'Power Distribution Panel',
  'Power Station DB',
  'Switching Station Test Rig',
  'Control Station',
  'Capacitor Panel',
  'Feeder Pillar',
]
