import type { SectionKey, UnitId, UnitMeta } from '../types';

export const UNITS: UnitMeta[] = [
  {
    id: 1,
    sectionKey: 'unit-1',
    code: 'UNIT 01',
    title: 'Computer Fundamentals, Performance and Addressing Modes',
    shortTitle: 'Fundamentals & Addressing',
    description:
      'Functional units, processor registers, basic performance equation, memory addressing, endianness, RTN, and addressing modes.',
    questionCount: 29,
  },
  {
    id: 2,
    sectionKey: 'unit-2',
    code: 'UNIT 02',
    title: 'Basic Processing Unit',
    shortTitle: 'Basic Processing Unit',
    description:
      'Single-bus & three-bus datapaths, control words, instruction fetch/execution sequences, MFC/WMFC, and branching.',
    questionCount: 30,
  },
  {
    id: 3,
    sectionKey: 'unit-3',
    code: 'UNIT 03',
    title: 'Memory Organization',
    shortTitle: 'Memory Organization',
    description:
      'Memory hierarchy, SRAM, DRAM, SDRAM, ROM/PROM/EPROM/EEPROM/Flash, locality of reference, and cache mapping.',
    questionCount: 38,
  },
  {
    id: 4,
    sectionKey: 'unit-4',
    code: 'UNIT 04',
    title: 'I/O Organization and Arithmetic Algorithms',
    shortTitle: 'I/O & Arithmetic',
    description:
      "Programmed I/O, interrupts, DMA, bus arbitration, synchronous/asynchronous buses, Booth's algorithm, bit-pair recoding, and division.",
    questionCount: 31,
  },
  {
    id: 5,
    sectionKey: 'unit-5',
    code: 'UNIT 05',
    title: 'Computer Architecture, RISC and Pipelining',
    shortTitle: 'RISC & Pipelining',
    description:
      'ISA fundamentals, RISC design principles, 5-stage pipeline (IF, ID, EX, MEM, WB), hazards, forwarding, and stalls.',
    questionCount: 30,
  },
];

export const UNIT_BY_ID: Record<UnitId, UnitMeta> = {
  1: UNITS[0],
  2: UNITS[1],
  3: UNITS[2],
  4: UNITS[3],
  5: UNITS[4],
};

export function getSectionTitle(section: SectionKey): string {
  if (section === 'mixed') {
    return 'Mixed Practice — All 5 Units';
  }
  const unitId = Number(section.replace('unit-', '')) as UnitId;
  const meta = UNIT_BY_ID[unitId];
  return meta ? `${meta.code}: ${meta.title}` : 'Practice Session';
}
