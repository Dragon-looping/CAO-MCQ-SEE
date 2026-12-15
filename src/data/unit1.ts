import type { Question } from '../types/quiz';

export const UNIT_1_QUESTIONS: Question[] = [
  {
    id: 'u1-q1',
    unitId: 1,
    sourceNumber: 1,
    question:
      'Which functional unit coordinates the activities of the ALU, memory, and input/output units by generating control and timing signals?',
    options: [
      { id: 'a', text: 'Input Unit' },
      { id: 'b', text: 'Memory Unit' },
      { id: 'c', text: 'Control Unit' },
      { id: 'd', text: 'Output Unit' },
    ],
    correctOptionId: 'c',
  },
  {
    id: 'u1-q2',
    unitId: 1,
    sourceNumber: 2,
    question: 'Which statement correctly describes the role of the ALU?',
    options: [
      { id: 'a', text: 'It stores programs permanently' },
      { id: 'b', text: 'It generates timing signals' },
      { id: 'c', text: 'It performs arithmetic and logical operations' },
      { id: 'd', text: 'It controls input devices only' },
    ],
    correctOptionId: 'c',
  },
  {
    id: 'u1-q3',
    unitId: 1,
    sourceNumber: 3,
    question:
      'Consider the instruction Add LOCA, R0. Which sequence correctly represents its basic execution?',
    options: [
      {
        id: 'a',
        text: 'Fetch instruction → Fetch operand → Perform addition → Store result',
      },
      {
        id: 'b',
        text: 'Fetch operand → Fetch instruction → Store result → Perform addition',
      },
      {
        id: 'c',
        text: 'Perform addition → Fetch instruction → Fetch operand → Store result',
      },
      {
        id: 'd',
        text: 'Fetch instruction → Store operand → Perform addition → Fetch result',
      },
    ],
    correctOptionId: 'a',
  },
  {
    id: 'u1-q4',
    unitId: 1,
    sourceNumber: 4,
    question: 'The Program Counter (PC) normally contains:',
    options: [
      { id: 'a', text: 'The current instruction' },
      { id: 'b', text: 'The address of the next instruction to be fetched' },
      { id: 'c', text: 'Data being transferred from memory' },
      { id: 'd', text: 'The address of the current operand' },
    ],
    correctOptionId: 'b',
  },
  {
    id: 'u1-q5',
    unitId: 1,
    sourceNumber: 5,
    question:
      'Which register temporarily holds the instruction fetched from memory before it is decoded?',
    options: [
      { id: 'a', text: 'MAR' },
      { id: 'b', text: 'MDR' },
      { id: 'c', text: 'IR' },
      { id: 'd', text: 'PC' },
    ],
    correctOptionId: 'c',
  },
  {
    id: 'u1-q6',
    unitId: 1,
    sourceNumber: 6,
    question:
      'Which register holds the address of the memory location involved in a memory operation?',
    options: [
      { id: 'a', text: 'IR' },
      { id: 'b', text: 'MAR' },
      { id: 'c', text: 'MDR' },
      { id: 'd', text: 'PC' },
    ],
    correctOptionId: 'b',
  },
  {
    id: 'u1-q7',
    unitId: 1,
    sourceNumber: 7,
    question:
      'Which register holds the data being transferred between the processor and memory?',
    options: [
      { id: 'a', text: 'PC' },
      { id: 'b', text: 'MAR' },
      { id: 'c', text: 'MDR' },
      { id: 'd', text: 'IR' },
    ],
    correctOptionId: 'c',
  },
  {
    id: 'u1-q8',
    unitId: 1,
    sourceNumber: 8,
    question: 'Which statement best describes the role of the processor clock?',
    options: [
      { id: 'a', text: 'It stores instructions temporarily' },
      {
        id: 'b',
        text: 'It provides regular timing signals for processor operations',
      },
      { id: 'c', text: 'It determines the size of main memory' },
      { id: 'd', text: 'It stores the address of an operand' },
    ],
    correctOptionId: 'b',
  },
  {
    id: 'u1-q9',
    unitId: 1,
    sourceNumber: 9,
    question:
      'If the clock period of a processor is reduced, assuming other factors remain unchanged, the clock rate will:',
    options: [
      { id: 'a', text: 'Decrease' },
      { id: 'b', text: 'Remain unchanged' },
      { id: 'c', text: 'Increase' },
      { id: 'd', text: 'Become zero' },
    ],
    correctOptionId: 'c',
  },
  {
    id: 'u1-q10',
    unitId: 1,
    sourceNumber: 10,
    question: 'A processor has a clock period of 2 ns. What is its clock rate?',
    options: [
      { id: 'a', text: '200 MHz' },
      { id: 'b', text: '500 MHz' },
      { id: 'c', text: '1 GHz' },
      { id: 'd', text: '2 GHz' },
    ],
    correctOptionId: 'b',
  },
  {
    id: 'u1-q11',
    unitId: 1,
    sourceNumber: 11,
    question: 'The relationship between clock rate and clock period is:',
    options: [
      { id: 'a', text: 'R=P' },
      { id: 'b', text: 'R=2P' },
      { id: 'c', text: 'R=1/P' },
      { id: 'd', text: 'R=P²' },
    ],
    correctOptionId: 'c',
  },
  {
    id: 'u1-q12',
    unitId: 1,
    sourceNumber: 12,
    question:
      'According to the Basic Performance Equation, processor execution time is given by:',
    options: [
      { id: 'a', text: 'T=N+S+R' },
      { id: 'b', text: 'T=N×S×R' },
      { id: 'c', text: 'T=(N×S)/R' },
      { id: 'd', text: 'T=R/(NxS)' },
    ],
    correctOptionId: 'c',
  },
  {
    id: 'u1-q13',
    unitId: 1,
    sourceNumber: 13,
    question: 'In the equation T=(N×S)/R , what does N represent?',
    options: [
      { id: 'a', text: 'Clock rate' },
      { id: 'b', text: 'Average number of cycles per instruction' },
      { id: 'c', text: 'Number of instructions executed' },
      { id: 'd', text: 'Number of registers' },
    ],
    correctOptionId: 'c',
  },
  {
    id: 'u1-q15',
    unitId: 1,
    sourceNumber: 15,
    question:
      'Two processors execute the same program. Processor A has a clock rate of 1 GHz and requires 2 cycles per instruction, while Processor B has a clock rate of 2 GHz and requires 5 cycles per instruction. Which processor is faster?',
    options: [
      { id: 'a', text: 'Processor A' },
      { id: 'b', text: 'Processor B' },
      { id: 'c', text: 'Both have the same performance' },
      { id: 'd', text: 'Cannot be determined' },
    ],
    correctOptionId: 'a',
  },
  {
    id: 'u1-q16',
    unitId: 1,
    sourceNumber: 16,
    question:
      'Which change would directly reduce execution time according to the Basic Performance Equation, assuming the other parameters remain constant?',
    options: [
      { id: 'a', text: 'Increasing the number of instructions' },
      { id: 'b', text: 'Increasing cycles per instruction' },
      { id: 'c', text: 'Increasing clock rate' },
      { id: 'd', text: 'Decreasing clock rate' },
    ],
    correctOptionId: 'c',
  },
  {
    id: 'u1-q17',
    unitId: 1,
    sourceNumber: 17,
    question:
      'Why is clock rate alone not a sufficient measure of processor performance?',
    options: [
      { id: 'a', text: 'Clock rate has no relation to processor operation' },
      {
        id: 'b',
        text: 'Processors with different clock rates may require different numbers of cycles per instruction',
      },
      { id: 'c', text: 'Clock rate measures only memory capacity' },
      { id: 'd', text: 'Clock rate is used only for input devices' },
    ],
    correctOptionId: 'b',
  },
  {
    id: 'u1-q18',
    unitId: 1,
    sourceNumber: 18,
    question:
      'Which is considered the most meaningful measure of computer performance?',
    options: [
      { id: 'a', text: 'Clock frequency alone' },
      { id: 'b', text: 'Memory capacity' },
      { id: 'c', text: 'Program execution time' },
      { id: 'd', text: 'Number of input devices' },
    ],
    correctOptionId: 'c',
  },
  {
    id: 'u1-q19',
    unitId: 1,
    sourceNumber: 19,
    question: 'SPEC benchmarks are primarily used to:',
    options: [
      { id: 'a', text: 'Determine memory addresses' },
      {
        id: 'b',
        text: 'Compare computer performance using representative programs',
      },
      { id: 'c', text: 'Calculate the number of registers' },
      { id: 'd', text: 'Determine instruction formats' },
    ],
    correctOptionId: 'b',
  },
  {
    id: 'u1-q20',
    unitId: 1,
    sourceNumber: 20,
    question:
      'If a memory contains addressable locations, the highest valid address is:',
    options: [
      { id: 'a', text: '2ᵏ' },
      { id: 'b', text: '2ᵏ+1' },
      { id: 'c', text: '2ᵏ−1' },
      { id: 'd', text: '2ᵏ⁻¹' },
    ],
    correctOptionId: 'c',
  },
  {
    id: 'u1-q21',
    unitId: 1,
    sourceNumber: 21,
    question: 'A 24-bit address provides an address space of:',
    options: [
      { id: 'a', text: '8M locations' },
      { id: 'b', text: '16M locations' },
      { id: 'c', text: '24M locations' },
      { id: 'd', text: '32M locations' },
    ],
    correctOptionId: 'b',
  },
  {
    id: 'u1-q22',
    unitId: 1,
    sourceNumber: 22,
    question:
      'In a byte-addressable system with a 32-bit word, the starting addresses of successive words are:',
    options: [
      { id: 'a', text: '0, 1, 2, 3, ...' },
      { id: 'b', text: '0, 2, 4, 6, ...' },
      { id: 'c', text: '0, 4, 8, 12, ...' },
      { id: 'd', text: '1, 4, 8, 12, ...' },
    ],
    correctOptionId: 'c',
  },
  {
    id: 'u1-q23',
    unitId: 1,
    sourceNumber: 23,
    question: 'In a big-endian system, the lowest byte address contains the:',
    options: [
      { id: 'a', text: 'Least significant byte' },
      { id: 'b', text: 'Most significant byte' },
      { id: 'c', text: 'Middle byte' },
      { id: 'd', text: 'Sign bit only' },
    ],
    correctOptionId: 'b',
  },
  {
    id: 'u1-q24',
    unitId: 1,
    sourceNumber: 24,
    question:
      'Which operation transfers a copy of data from a specified memory location to the processor without changing the memory contents?',
    options: [
      { id: 'a', text: 'Store' },
      { id: 'b', text: 'Write' },
      { id: 'c', text: 'Load' },
      { id: 'd', text: 'Replace' },
    ],
    correctOptionId: 'c',
  },
  {
    id: 'u1-q25',
    unitId: 1,
    sourceNumber: 25,
    question: 'During a Store operation, data is transferred:',
    options: [
      { id: 'a', text: 'From memory to processor' },
      { id: 'b', text: 'From processor to memory' },
      { id: 'c', text: 'From memory to output device only' },
      { id: 'd', text: 'From PC to IR' },
    ],
    correctOptionId: 'b',
  },
  {
    id: 'u1-q26',
    unitId: 1,
    sourceNumber: 26,
    question: 'What does the RTN expression R1 ← [LOC] mean?',
    options: [
      { id: 'a', text: 'Contents of R1 are transferred to LOC' },
      { id: 'b', text: 'Contents of LOC are transferred to R1' },
      { id: 'c', text: 'Address of R1 is transferred to LOC' },
      { id: 'd', text: 'LOC is added to R1' },
    ],
    correctOptionId: 'b',
  },
  {
    id: 'u1-q27',
    unitId: 1,
    sourceNumber: 27,
    question:
      'Consider R3 ← [R1] + [R2]. If R1 contains 15 and R2 contains 25, what will be stored in R3?',
    options: [
      { id: 'a', text: '10' },
      { id: 'b', text: '15' },
      { id: 'c', text: '25' },
      { id: 'd', text: '40' },
    ],
    correctOptionId: 'd',
  },
  {
    id: 'u1-q28',
    unitId: 1,
    sourceNumber: 28,
    question:
      'Consider the instruction Move #200, R0. What does #200 represent?',
    options: [
      { id: 'a', text: 'The address of memory location 200' },
      { id: 'b', text: 'The contents of memory location 200' },
      { id: 'c', text: 'The immediate value 200' },
      { id: 'd', text: 'Register number 200' },
    ],
    correctOptionId: 'c',
  },
  {
    id: 'u1-q29',
    unitId: 1,
    sourceNumber: 29,
    question:
      'For the indexed addressing expression 20(R3), if R3 contains 1000, the effective address is:',
    options: [
      { id: 'a', text: '20' },
      { id: 'b', text: '980' },
      { id: 'c', text: '1000' },
      { id: 'd', text: '1020' },
    ],
    correctOptionId: 'd',
  },
  {
    id: 'u1-q30',
    unitId: 1,
    sourceNumber: 30,
    question:
      'Which addressing mode is used in the following instruction? Move R1, R2',
    options: [
      { id: 'a', text: 'Immediate Addressing' },
      { id: 'b', text: 'Direct (Absolute) Addressing' },
      { id: 'c', text: 'Register Addressing' },
      { id: 'd', text: 'Indirect Addressing' },
    ],
    correctOptionId: 'c',
  },
];
