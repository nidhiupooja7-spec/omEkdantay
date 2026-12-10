export const defaultSettings = {
  key: 'contact',
  companyName: 'OM Ekdantay Electricals',
  address:
    'Morya Apartment, Shop No. 2, S.No. 156, P.No. 60, Bijalinagar, Chinchwad, Pune – 411033',
  principalContact: 'Amol Ashok Jagtap',
  phones: ['+91 98909 49777', '+91 91305 00032'],
  emails: ['info@omekdantay.com', 'omekdantay@gmail.com'],
  whatsapp: '919890949777',
  mapEmbed:
    'https://www.google.com/maps?q=Morya%20Apartment%2C%20Bijali%20Nagar%2C%20Chinchwad%2C%20Pune%20411033&output=embed',
  workingHours: 'Monday – Saturday, 9:30 AM – 7:00 PM',
  indiamart: 'https://www.indiamart.com/omekdantay-electricals/',
}

const SERVICE_QUALITY_NOTE =
  'Our panels and equipment are fabricated using quality-approved raw materials and components, tested on various parameters prior to dispatch, and designed for durability, high performance, trouble-free operation, low maintenance, and low power consumption.'

const SERVICE_OFFERINGS = [
  'Industrial plants and manufacturing units',
  'Commercial buildings and housing societies',
  'Hospitals, data centers, and educational institutions',
  'NHAI and highway infrastructure projects',
  'MSEB electrical board and turnkey HT/LT work',
]

export const services = [
  {
    title: 'Synchronizing Panel',
    slug: 'synchronizing-panel',
    iconName: 'Layers',
    image: '/images/synchronizing-panel.jpeg',
    short:
      'Synchronize multiple DG sets for seamless power transfer and load sharing in industrial setups.',
    description:
      'Synchronizing Panel from OM EKDANTAY ELECTRICALS is built for demanding industrial, commercial, and infrastructure environments. Synchronize multiple DG sets for seamless power transfer and load sharing in industrial setups.\n\n' +
      'Synchronization helps different DG sets behave as a virtual single unit and eliminates subdivision of total load. It helps in transferring load from one unit to another during service periods, so the unit requiring service can be shut off without interrupting critical load. During low load, a single unit can be run and more units synchronized as the load increases.\n\n' +
      SERVICE_QUALITY_NOTE,
    offerings: SERVICE_OFFERINGS,
  },
  {
    title: 'AMF Panels',
    slug: 'amf-panels',
    iconName: 'Power',
    image: '/images/amf-panel.jpg',
    short:
      'Automatic Mains Failure panels that switch to DG power during mains failure automatically.',
    description:
      'AMF Panels from OM EKDANTAY ELECTRICALS are built for demanding industrial, commercial, and infrastructure environments. Automatic Mains Failure panels switch to DG power during mains failure automatically.\n\n' +
      'AMF panels automatically detect power failure and transfer the load to the generator, then switch back to the main supply once power is restored. Built with premium components and advanced technology, these panels provide reliable performance, safety, and efficiency.\n\n' +
      SERVICE_QUALITY_NOTE,
    offerings: SERVICE_OFFERINGS,
  },
  {
    title: 'Auto Load Switching Panels',
    slug: 'auto-load-switching-panels',
    iconName: 'Zap',
    image: '/images/auto-load-switching.jpeg',
    short:
      'Intelligent load management panels that distribute power efficiently across circuits.',
    description:
      'Auto Load Switching Panels from OM EKDANTAY ELECTRICALS are built for demanding industrial, commercial, and infrastructure environments. Intelligent load management panels distribute power efficiently across circuits.\n\n' +
      SERVICE_QUALITY_NOTE,
    offerings: SERVICE_OFFERINGS,
  },
  {
    title: 'Battery Charger Set',
    slug: 'battery-charger-set',
    iconName: 'BatteryCharging',
    image: '/images/battery-charger.jpg',
    short:
      'Reliable battery charging systems for backup power and industrial DC applications.',
    description:
      'Battery Charger Set from OM EKDANTAY ELECTRICALS is built for demanding industrial, commercial, and infrastructure environments. Reliable battery charging systems for backup power and industrial DC applications.\n\n' +
      SERVICE_QUALITY_NOTE,
    offerings: SERVICE_OFFERINGS,
  },
  {
    title: 'Conveyor Automation Panel',
    slug: 'conveyor-automation-panel',
    iconName: 'Cog',
    image: '/images/conveyor-automation.jpeg',
    short:
      'Custom control panels for conveyor systems with PLC integration and motor control.',
    description:
      'Conveyor Automation Panel from OM EKDANTAY ELECTRICALS is built for demanding industrial, commercial, and infrastructure environments. Custom control panels for conveyor systems with PLC integration and motor control.\n\n' +
      SERVICE_QUALITY_NOTE,
    offerings: SERVICE_OFFERINGS,
  },
  {
    title: 'DG Manual Change Over Panel',
    slug: 'dg-manual-change-over-panel',
    iconName: 'Settings',
    image: '/images/dg-change-over.jpg',
    short:
      'Manual transfer panels for safe switching between mains and DG power sources.',
    description:
      'DG Manual Change Over Panel from OM EKDANTAY ELECTRICALS is built for demanding industrial, commercial, and infrastructure environments. Manual transfer panels ensure safe switching between mains and DG power sources.\n\n' +
      SERVICE_QUALITY_NOTE,
    offerings: SERVICE_OFFERINGS,
  },
  {
    title: 'DG Panels',
    slug: 'dg-panels',
    iconName: 'Gauge',
    image: '/images/dg-panel.jpg',
    short:
      'Comprehensive diesel generator control panels for industrial and commercial installations.',
    description:
      'DG Panels from OM EKDANTAY ELECTRICALS are built for demanding industrial, commercial, and infrastructure environments. Comprehensive diesel generator control panels engineered for industrial and commercial installations.\n\n' +
      SERVICE_QUALITY_NOTE,
    offerings: SERVICE_OFFERINGS,
  },
  {
    title: 'Testing Panels',
    slug: 'testing-panels',
    iconName: 'ShieldCheck',
    image: '/images/testing-panel.jpg',
    short:
      'Specialized test rigs and testing panels for electrical equipment validation.',
    description:
      'Testing Panels from OM EKDANTAY ELECTRICALS are built for demanding industrial, commercial, and infrastructure environments. Specialized test rigs and testing panels for electrical equipment validation.\n\n' +
      SERVICE_QUALITY_NOTE,
    offerings: SERVICE_OFFERINGS,
  },
  {
    title: 'L.T. Switch Boards',
    slug: 'lt-switch-boards',
    iconName: 'CircuitBoard',
    image: '/images/lt-switch-board.jpeg',
    short:
      'Low tension switch boards for safe power distribution in residential and commercial buildings.',
    description:
      'L.T. Switch Boards from OM EKDANTAY ELECTRICALS are built for demanding industrial, commercial, and infrastructure environments. Low tension switch boards provide safe power distribution in residential and commercial buildings.\n\n' +
      SERVICE_QUALITY_NOTE,
    offerings: SERVICE_OFFERINGS,
  },
  {
    title: 'Metering Panel',
    slug: 'metering-panel',
    iconName: 'Gauge',
    image: '/images/metering-panel.jpg',
    short:
      'Precision metering panels for accurate energy monitoring and billing applications.',
    description:
      'Metering Panel from OM EKDANTAY ELECTRICALS is built for demanding industrial, commercial, and infrastructure environments. Precision metering panels ensure accurate energy monitoring and billing applications.\n\n' +
      SERVICE_QUALITY_NOTE,
    offerings: SERVICE_OFFERINGS,
  },
  {
    title: 'Power Control Center (PCC)',
    slug: 'power-control-center-pcc',
    iconName: 'Factory',
    image: '/images/pcc-panel.jpeg',
    short:
      'Centralized power control with feeder breakers, supply breakers, and motor control systems.',
    description:
      'Power Control Center (PCC) from OM EKDANTAY ELECTRICALS is built for demanding industrial, commercial, and infrastructure environments. Centralized power control with feeder breakers, supply breakers, and motor control systems.\n\n' +
      'Power Control Centre is a main power control panel consisting of feeder breakers, supply breakers, monitoring devices, and control devices. It is used in all industrial control systems to control power supply to various units and equipment as per their load requirement.\n\n' +
      SERVICE_QUALITY_NOTE,
    offerings: SERVICE_OFFERINGS,
  },
  {
    title: 'Power Distribution Panels',
    slug: 'power-distribution-panels',
    iconName: 'Cable',
    image: '/images/power-distribution.jpg',
    short:
      'Robust distribution panels for organized and protected electrical distribution networks.',
    description:
      'Power Distribution Panels from OM EKDANTAY ELECTRICALS are built for demanding industrial, commercial, and infrastructure environments. Robust distribution panels for organized and protected electrical distribution networks.\n\n' +
      SERVICE_QUALITY_NOTE,
    offerings: SERVICE_OFFERINGS,
  },
  {
    title: 'Switching Stations',
    slug: 'switching-stations',
    iconName: 'Building2',
    image: '/images/switching-station.jpg',
    short:
      'Outdoor and indoor switching stations for power network control and isolation.',
    description:
      'Switching Stations from OM EKDANTAY ELECTRICALS are built for demanding industrial, commercial, and infrastructure environments. Outdoor and indoor switching stations for power network control and isolation.\n\n' +
      SERVICE_QUALITY_NOTE,
    offerings: SERVICE_OFFERINGS,
  },
  {
    title: 'MCC Panels',
    slug: 'mcc-panels',
    iconName: 'Settings',
    image: '/images/mcc-panel.jpg',
    short:
      'Motor Control Centre panels for centralized motor starting, protection, and monitoring.',
    description:
      'MCC Panels from OM EKDANTAY ELECTRICALS are built for demanding industrial, commercial, and infrastructure environments. Motor Control Centre panels for centralized motor starting, protection, and monitoring.\n\n' +
      'Motor Control Centre panels are effectively used with motors or submersible pumps to provide sufficient protection from overloads and short circuits. These are high on performance, require low maintenance, and can withstand extreme temperature variations.\n\n' +
      SERVICE_QUALITY_NOTE,
    offerings: SERVICE_OFFERINGS,
  },
  {
    title: 'HT Control / PCC Panel',
    slug: 'ht-control-pcc-panel',
    iconName: 'PlugZap',
    image: '/images/ht-control-pcc.jpg',
    short:
      'High-tension control and power control center panels for heavy industrial applications.',
    description:
      'HT Control / PCC Panel from OM EKDANTAY ELECTRICALS is built for demanding industrial, commercial, and infrastructure environments. High-tension control and power control center panels for heavy industrial applications.\n\n' +
      SERVICE_QUALITY_NOTE,
    offerings: SERVICE_OFFERINGS,
  },
  {
    title: 'APFC Panels',
    slug: 'apfc-panels',
    iconName: 'CircuitBoard',
    image: '/images/apfc-panel.jpeg',
    short:
      'Automatic Power Factor Control panels to optimize electricity costs and improve efficiency.',
    description:
      'APFC Panels from OM EKDANTAY ELECTRICALS are built for demanding industrial, commercial, and infrastructure environments. Automatic Power Factor Control panels optimize electricity costs and improve efficiency.\n\n' +
      'Automatic Power Factor Control panels are used in commercial buildings and industries where there is fluctuation in voltage and power supply. They switch capacitors in and out to maintain power factor and reduce electricity bills.\n\n' +
      SERVICE_QUALITY_NOTE,
    offerings: SERVICE_OFFERINGS,
  },
  {
    title: 'Feeder Pillar Panels',
    slug: 'feeder-pillar-panels',
    iconName: 'Cable',
    image: '/images/feeder-pillar (1).jpeg',
    short:
      'Terminate and distribute control circuits for industrial and municipal power distribution.',
    description:
      'Feeder Pillar Panels from OM EKDANTAY ELECTRICALS are built for demanding industrial, commercial, and infrastructure environments. Terminate and distribute control circuits for industrial and municipal power distribution.\n\n' +
      SERVICE_QUALITY_NOTE,
    offerings: SERVICE_OFFERINGS,
  },
  {
    title: 'Greaves D4 Series Diesel Engines',
    slug: 'greaves-d4-series-diesel-engines',
    iconName: 'Power',
    image: '/images/greaves-d4.jpg',
    short:
      'High-performance Greaves D4 series diesel engines for reliable backup power generation.',
    description:
      'Greaves D4 Series Diesel Engines from OM EKDANTAY ELECTRICALS are built for demanding industrial, commercial, and infrastructure environments. High-performance Greaves D4 series diesel engines provide reliable backup power generation.\n\n' +
      SERVICE_QUALITY_NOTE,
    offerings: SERVICE_OFFERINGS,
  },
  {
    title: 'Greaves D2 Series Diesel Engines',
    slug: 'greaves-d2-series-diesel-engines',
    iconName: 'Power',
    image: '/images/greaves-d2.jpg',
    short:
      'Compact and efficient Greaves D2 series engines ideal for smaller commercial applications.',
    description:
      'Greaves D2 Series Diesel Engines from OM EKDANTAY ELECTRICALS are built for demanding industrial, commercial, and infrastructure environments. Compact and efficient Greaves D2 series engines are ideal for smaller commercial applications.\n\n' +
      SERVICE_QUALITY_NOTE,
    offerings: SERVICE_OFFERINGS,
  },
  {
    title: 'All Types of DG Gensets',
    slug: 'all-types-of-dg-gensets',
    iconName: 'Wrench',
    image: '/images/dg-gensets.jpg',
    short:
      'Sales, service, and annual maintenance for all types of diesel generator sets.',
    description:
      'All Types of DG Gensets from OM EKDANTAY ELECTRICALS are supported for demanding industrial, commercial, and infrastructure environments. We provide sales, service, and annual maintenance for all types of diesel generator sets.\n\n' +
      SERVICE_QUALITY_NOTE,
    offerings: SERVICE_OFFERINGS,
  },
  {
    title: 'Decorative Street Light Poles',
    slug: 'decorative-street-light-poles',
    iconName: 'Lamp',
    image: '/images/decorative-pole.jpg',
    short:
      'Elegant and durable decorative street light poles to enhance outdoor areas across Pune.',
    description:
      'Decorative Street Light Poles from OM EKDANTAY ELECTRICALS are built for demanding industrial, commercial, and infrastructure environments. Elegant and durable decorative street light poles enhance outdoor areas across Pune.\n\n' +
      SERVICE_QUALITY_NOTE,
    offerings: SERVICE_OFFERINGS,
  },
  {
    title: 'High Mast & Street Light Poles',
    slug: 'high-mast-street-light-poles',
    iconName: 'LampFloor',
    image: '/images/high-mast (1).jpg',
    short:
      '25 MTR & 30 MTR high masts with LED flood lights per NHAI specifications.',
    description:
      'High Mast & Street Light Poles from OM EKDANTAY ELECTRICALS are built for demanding industrial, commercial, and infrastructure environments. We supply and install 25 MTR & 30 MTR high masts with LED flood lights per NHAI specifications.\n\n' +
      SERVICE_QUALITY_NOTE,
    offerings: SERVICE_OFFERINGS,
  },
  {
    title: 'Mini High Mast',
    slug: 'mini-high-mast',
    iconName: 'LampFloor',
    image: '/images/mini-high-mast.jpg',
    short:
      'Compact LED mini high mast installations for urban and commercial zones in PCMC area.',
    description:
      'Mini High Mast from OM EKDANTAY ELECTRICALS is built for demanding industrial, commercial, and infrastructure environments. Compact LED mini high mast installations serve urban and commercial zones in the PCMC area.\n\n' +
      SERVICE_QUALITY_NOTE,
    offerings: SERVICE_OFFERINGS,
  },
  {
    title: 'Industrial & Playground LED Lighting',
    slug: 'industrial-playground-led-lighting',
    iconName: 'Lightbulb',
    image: '/images/industrial-led-lighting.jpg',
    short:
      'Energy-efficient LED lighting solutions for industrial facilities and playgrounds.',
    description:
      'Industrial & Playground LED Lighting from OM EKDANTAY ELECTRICALS is built for demanding industrial, commercial, and infrastructure environments. Energy-efficient LED lighting solutions serve industrial facilities and playgrounds.\n\n' +
      SERVICE_QUALITY_NOTE,
    offerings: SERVICE_OFFERINGS,
  },
  {
    title: 'Turnkey HT & LT Projects',
    slug: 'turnkey-ht-lt-projects',
    iconName: 'Zap',
    image: '/images/ht-lt-projects.jpg',
    short:
      'End-to-end high and low tension electrical work for industrial and infrastructure projects.',
    description:
      'Turnkey HT & LT Projects from OM EKDANTAY ELECTRICALS are executed for demanding industrial, commercial, and infrastructure environments. End-to-end high and low tension electrical work covers industrial and infrastructure projects.\n\n' +
      SERVICE_QUALITY_NOTE,
    offerings: SERVICE_OFFERINGS,
  },
  {
    title: 'Toll Plaza Electrification',
    slug: 'toll-plaza-electrification',
    iconName: 'Building2',
    image: '/images/toll-plaza.jpg',
    short:
      'Complete electrical infrastructure for highway toll plazas including lighting and power.',
    description:
      'Toll Plaza Electrification from OM EKDANTAY ELECTRICALS is built for demanding industrial, commercial, and infrastructure environments. We deliver complete electrical infrastructure for highway toll plazas including lighting and power.\n\n' +
      SERVICE_QUALITY_NOTE,
    offerings: SERVICE_OFFERINGS,
  },
  {
    title: 'NHAI Street Light Pole Contracts',
    slug: 'nhai-street-light-pole-contracts',
    iconName: 'Sun',
    image: '/images/nhai-street-light.jpeg',
    short:
      'National highway street light pole supply and installation per NHAI technical standards.',
    description:
      'NHAI Street Light Pole Contracts from OM EKDANTAY ELECTRICALS are executed for demanding industrial, commercial, and infrastructure environments. National highway street light pole supply and installation follow NHAI technical standards.\n\n' +
      SERVICE_QUALITY_NOTE,
    offerings: SERVICE_OFFERINGS,
  },
  {
    title: 'MSEB Electrical Board Work',
    slug: 'mseb-electrical-board-work',
    iconName: 'BadgeCheck',
    image: '/images/mseb-board.jpg',
    short:
      'Authorized MSEB electrical board work including liaison, approvals, and compliance.',
    description:
      'MSEB Electrical Board Work from OM EKDANTAY ELECTRICALS is executed for demanding industrial, commercial, and infrastructure environments. Authorized MSEB electrical board work includes liaison, approvals, and compliance.\n\n' +
      SERVICE_QUALITY_NOTE,
    offerings: SERVICE_OFFERINGS,
  },
  {
    title: 'R&D / Test Rigs for Electrical Systems',
    slug: 'rd-test-rigs-for-electrical-systems',
    iconName: 'Wrench',
    image: '/images/rnd-test-rigs.jpg',
    short:
      'Custom-designed test rigs and R&D solutions for electrical equipment testing.',
    description:
      'R&D / Test Rigs for Electrical Systems from OM EKDANTAY ELECTRICALS are built for demanding industrial, commercial, and infrastructure environments. Custom-designed test rigs and R&D solutions support electrical equipment testing.\n\n' +
      SERVICE_QUALITY_NOTE,
    offerings: SERVICE_OFFERINGS,
  },
]

export const projects = [
  {
    title: 'HT Substation Erection & Commissioning',
    slug: 'ht-substation-erection',
    category: 'Turnkey',
    location: 'Pune, Maharashtra',
    image: '/images/transformer.jpg',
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
    title: 'Industrial Plant Electrification',
    slug: 'industrial-plant-electrification',
    category: 'Turnkey',
    location: 'Chakan, Pune',
    image: '/images/hero-panels.jpg',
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
    title: 'Highway LED Street Lighting',
    slug: 'highway-led-street-lighting',
    category: 'Street Lighting',
    location: 'Maharashtra',
    image: '/images/project-highway-lighting.jpg',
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
    title: 'Toll Plaza Lighting',
    slug: 'toll-plaza-lighting',
    category: 'High Mast',
    location: 'Maharashtra',
    image: '/images/project-toll-plaza.jpg',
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
    title: 'High Mast Installation',
    slug: 'high-mast-installation',
    category: 'High Mast',
    location: 'Pune, Maharashtra',
    image: '/images/project-high-mast-install.jpg',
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
    title: 'Stadium Flood Lighting',
    slug: 'stadium-flood-lighting',
    category: 'Stadium Lighting',
    location: 'Pune, Maharashtra',
    image: '/images/project-stadium.jpg',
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
    title: 'LED Facade Lighting',
    slug: 'led-facade-lighting',
    category: 'Building Lighting',
    location: 'Pune, Maharashtra',
    image: '/images/project-facade-lighting.jpg',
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
    title: 'Control Panel Manufacturing',
    slug: 'control-panel-manufacturing',
    category: 'Panel Manufacturing',
    location: 'Chinchwad, Pune',
    image: '/images/control-panel.jpg',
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
    title: 'Feeder Pillar Network',
    slug: 'feeder-pillar-network',
    category: 'Feeder Pillars',
    location: 'Pune, Maharashtra',
    image: '/images/feeder-pillar.jpeg',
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
    title: 'Street Light Pole Supply',
    slug: 'street-light-pole-supply',
    category: 'Street Lighting',
    location: 'Pune, Maharashtra',
    image: '/images/street-light-pole.jpg',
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
    title: 'Campus & Area Lighting',
    slug: 'campus-area-lighting',
    category: 'Street Lighting',
    location: 'Pune, Maharashtra',
    image: '/images/shop-floor-lighting.jpg',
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

export const products = [
  {
    title: 'Synchronizing Panel',
    category: 'Control Panels',
    image: '/images/synchronizing-panel.jpeg',
    description:
      'Synchronizes two or more DG sets so they behave as a single power source. Load can be transferred between units for service without interrupting critical supply.',
    features: [
      'Manual or automatic operation',
      'Load sharing between DG sets',
      'Service without production loss',
    ],
  },
  {
    title: 'LT Control / MCC Panel',
    category: 'Control Panels',
    image: '/images/mcc-panel.jpg',
    description:
      'LT panels receive power from a generator or transformer and distribute it to devices and distribution boards. MCC panels protect motors and submersible pumps from overloads and short circuits.',
    features: ['Rugged industrial construction', 'Low power consumption', 'Low maintenance'],
  },
  {
    title: 'HT Control / PCC Panel',
    category: 'Control Panels',
    image: '/images/ht-control-pcc.jpg',
    description:
      'Power control centres with feeder breakers, supply breakers, monitoring and control devices. They control power supply to various units as per their load requirement.',
    features: ['Main switchboard application', 'Feeder and supply breakers', 'Monitoring and control devices'],
  },
  {
    title: 'Control Desk Panel',
    category: 'Control Panels',
    image: '/images/control-panel.jpg',
    description:
      'Fully compartmentalized or non-compartmentalized control desks with indicators and meters for industrial machinery, test kits and boiler control applications.',
    features: ['Indicators and meters', 'Compartmentalized design', 'Custom shapes on request'],
  },
  {
    title: 'Distribution Panel',
    category: 'Distribution',
    image: '/images/power-distribution.jpg',
    description:
      'Distribution panels with or without door interlocks, built with modern fabrication technology and enough space for clean cable termination.',
    features: ['Door interlock options', 'Cable termination space', 'Indoor and outdoor use'],
  },
  {
    title: 'APFC Panel',
    category: 'Control Panels',
    image: '/images/apfc-panel.jpeg',
    description:
      'Automatic Power Factor Control panels switch capacitors in and out as the load varies. They help reduce electricity bills and protect equipment from voltage fluctuations.',
    features: ['Automatic capacitor switching', 'Suitable for variable loads', 'Reduces power cost'],
  },
  {
    title: 'VFD Control Panel',
    category: 'Control Panels',
    image: '/images/conveyor-automation.jpeg',
    description:
      'Variable Frequency Drive panels control the speed of electric motors and feed pumps. Widely used in drilling, pumping, tube mills, paper mills, extruders and rolling mills.',
    features: ['Variable speed control', 'Motor and pump applications', 'Tested on speed parameters'],
  },
  {
    title: 'Lighting Control Panel',
    category: 'Distribution',
    image: '/images/lt-switch-board.jpeg',
    description:
      'Distribution and lighting control panels for plants, designed around the specific lighting requirements of the client and site.',
    features: ['Plant lighting distribution', 'Custom circuit layout', 'Reliable switching'],
  },
  {
    title: 'Feeder Pillar Panel',
    category: 'Distribution',
    image: '/images/feeder-pillar (1).jpeg',
    description:
      'Weather-proof feeder pillars used to terminate and distribute control circuits in industries, townships and housing societies.',
    features: ['Weather-proof enclosure', 'Outdoor installation', 'Multiple cut-out options'],
  },
  {
    title: 'Boiler Feeder Panel',
    category: 'Control Panels',
    image: '/images/pcc-panel.jpeg',
    description:
      'Boiler control panels built with quality-approved raw materials and components, tested on performance parameters before dispatch.',
    features: ['Quality-approved components', 'Factory tested', 'Boiler control applications'],
  },
  {
    title: 'AMF & DG Panel',
    category: 'Control Panels',
    image: '/images/amf-panel.jpg',
    description:
      'AMF, DG changeover and auto load switching panels for reliable backup power. Options include DG manual changeover, dual MSEB AMF and battery charger sets.',
    features: ['Auto mains failure', 'DG changeover', 'Battery charger options'],
  },
  {
    title: 'Street Light Pole',
    category: 'Lighting',
    image: '/images/street-light-pole.jpg',
    description:
      'Octagonal, tubular and decorative street light poles supplied and assembled for roads, townships and industrial campuses.',
    features: ['Octagonal and tubular designs', 'Decorative options', 'Supply and assembly'],
  },
  {
    title: 'High Mast Pole',
    category: 'Lighting',
    image: '/images/high-mast (1).jpg',
    description:
      'Octagonal high mast poles for large open areas, highways, toll plazas and stadium lighting, with installation and commissioning support.',
    features: ['Octagonal high masts', 'Highway and toll plaza use', 'Installation support'],
  },
  {
    title: 'LED & Stadium Lighting',
    category: 'Lighting',
    image: '/images/industrial-led-lighting.jpg',
    description:
      'Energy efficient LED street lights and stadium flood lighting for roads, sports grounds and public spaces.',
    features: ['Energy efficient LED', 'Stadium flood lights', 'Solar lighting options'],
  },
  {
    title: 'Unitised Substation & Transformer',
    category: 'Substations',
    image: '/images/transformer.jpg',
    description:
      'Unitised and compact substations, OLTC transformers, RMUs and HT metering kiosks for reliable power distribution.',
    features: ['Unitised and compact designs', 'OLTC transformers', 'HT metering kiosks'],
  },
]
