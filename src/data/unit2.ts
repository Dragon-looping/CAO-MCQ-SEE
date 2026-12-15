import type { Question } from '../types/quiz';

export const UNIT_2_QUESTIONS: Question[] = [
  {
    id: 'u2-q1',
    unitId: 2,
    sourceNumber: 1,
    question:
      "In a single-bus processor organization, what is the primary reason each register's output is connected to the bus through a three-state gate rather than being permanently connected?",
    options: [
      { id: 'a', text: "To increase the register's storage capacity" },
      {
        id: 'b',
        text: 'To allow only one register to drive the bus at a time and avoid conflicts',
      },
      { id: 'c', text: 'To reduce the number of registers needed' },
      { id: 'd', text: 'To speed up the clock' },
    ],
    correctOptionId: 'b',
  },
  {
    id: 'u2-q2',
    unitId: 2,
    sourceNumber: 2,
    question:
      'Besides three-state gates, which alternative circuit element can be used to implement the connections between registers and a common bus?',
    options: [
      { id: 'a', text: 'A decoder' },
      { id: 'b', text: 'A multiplexer' },
      { id: 'c', text: 'A full adder' },
      { id: 'd', text: 'A flip-flop only' },
    ],
    correctOptionId: 'b',
  },
  {
    id: 'u2-q3',
    unitId: 2,
    sourceNumber: 3,
    question:
      "In a single-bus organization, why can't the ALU's output be gated directly back onto the same bus that supplies its inputs, within the same clock cycle?",
    options: [
      { id: 'a', text: 'Because the ALU has no output pins' },
      {
        id: 'b',
        text: 'Because that would create a conflict between the operand being read from the bus and the result being placed on it',
      },
      { id: 'c', text: 'Because the ALU works only with memory, not the bus' },
      { id: 'd', text: 'Because the bus is unidirectional' },
    ],
    correctOptionId: 'b',
  },
  {
    id: 'u2-q4',
    unitId: 2,
    sourceNumber: 4,
    question:
      'In the single-bus datapath, the temporary register that holds the first ALU operand while the second operand is being routed onto the bus is called:',
    options: [
      { id: 'a', text: 'MDR' },
      { id: 'b', text: 'Y' },
      { id: 'c', text: 'IR' },
      { id: 'd', text: 'MAR' },
    ],
    correctOptionId: 'b',
  },
  {
    id: 'u2-q5',
    unitId: 2,
    sourceNumber: 5,
    question:
      'In the single-bus datapath, the register that temporarily holds the output of the ALU before it is gated onto the bus is:',
    options: [
      { id: 'a', text: 'Y' },
      { id: 'b', text: 'Z' },
      { id: 'c', text: 'MAR' },
      { id: 'd', text: 'PC' },
    ],
    correctOptionId: 'b',
  },
  {
    id: 'u2-q6',
    unitId: 2,
    sourceNumber: 6,
    question:
      "Why is a temporary register (Z) needed to hold the ALU's result before it is transferred to a destination register?",
    options: [
      { id: 'a', text: 'The ALU cannot produce output directly' },
      {
        id: 'b',
        text: 'The result must pass through the bus, which is also used to bring in operands, so it is latched in Z and gated onto the bus in a later step',
      },
      {
        id: 'c',
        text: 'Z permanently stores the result instead of the destination register',
      },
      { id: 'd', text: 'The ALU output is always negative and needs correcting' },
    ],
    correctOptionId: 'b',
  },
  {
    id: 'u2-q7',
    unitId: 2,
    sourceNumber: 7,
    question:
      'A "control word", as used at the register-transfer level, refers to:',
    options: [
      { id: 'a', text: 'A single bit indicating memory read or write' },
      {
        id: 'b',
        text: 'The set of control signals that are active during one clock cycle',
      },
      { id: 'c', text: 'The opcode field of the current instruction' },
      { id: 'd', text: 'A word stored permanently inside the ALU' },
    ],
    correctOptionId: 'b',
  },
  {
    id: 'u2-q8',
    unitId: 2,
    sourceNumber: 8,
    question:
      'The complete sequence of control words needed to fetch and execute one instruction is called the:',
    options: [
      { id: 'a', text: 'Control sequence' },
      { id: 'b', text: 'Instruction register' },
      { id: 'c', text: 'Bus arbitration sequence' },
      { id: 'd', text: 'Memory map' },
    ],
    correctOptionId: 'a',
  },
  {
    id: 'u2-q9',
    unitId: 2,
    sourceNumber: 9,
    question:
      'Moving data from a source register onto the bus and into a destination register normally requires:',
    options: [
      { id: 'a', text: 'Asserting only the "in" control signal of the destination' },
      {
        id: 'b',
        text: 'Asserting the "out" signal of the source and the "in" signal of the destination in the same clock cycle',
      },
      {
        id: 'c',
        text: 'Asserting the "out" signals of both source and destination',
      },
      { id: 'd', text: 'Two separate clock cycles, always' },
    ],
    correctOptionId: 'b',
  },
  {
    id: 'u2-q10',
    unitId: 2,
    sourceNumber: 10,
    question:
      'To execute an instruction such as Add R1, R2, R3 in a single-bus organization, the two source operands must be:',
    options: [
      { id: 'a', text: 'Added directly on the bus, without using the ALU' },
      {
        id: 'b',
        text: 'Brought to the ALU inputs one at a time, since only one register can drive the bus at once',
      },
      { id: 'c', text: 'Loaded into MDR simultaneously' },
      { id: 'd', text: 'Fetched from memory first' },
    ],
    correctOptionId: 'b',
  },
  {
    id: 'u2-q11',
    unitId: 2,
    sourceNumber: 11,
    question:
      'Which control signal routes a constant value (rather than a register) into the ALU — commonly used to increment the Program Counter?',
    options: [
      { id: 'a', text: 'MDRin' },
      { id: 'b', text: 'Select4 (SelectConstant)' },
      { id: 'c', text: 'Zin' },
      { id: 'd', text: 'Read' },
    ],
    correctOptionId: 'b',
  },
  {
    id: 'u2-q12',
    unitId: 2,
    sourceNumber: 12,
    question:
      'Why does an instruction like Add R1, R2, R3 typically need more than one clock cycle, even when all operands already sit in registers?',
    options: [
      { id: 'a', text: 'Because the ALU is slower than memory' },
      {
        id: 'b',
        text: 'Because operands must be moved onto the bus and into the ALU one at a time, and the result must then travel back through Z and the bus',
      },
      { id: 'c', text: 'Because addition always triggers an interrupt' },
      { id: 'd', text: 'Because R1 must first be cleared' },
    ],
    correctOptionId: 'b',
  },
  {
    id: 'u2-q13',
    unitId: 2,
    sourceNumber: 13,
    question:
      'To fetch a word from memory, the address of that word must first be loaded into:',
    options: [
      { id: 'a', text: 'MDR' },
      { id: 'b', text: 'MAR' },
      { id: 'c', text: 'IR' },
      { id: 'd', text: 'Y' },
    ],
    correctOptionId: 'b',
  },
  {
    id: 'u2-q14',
    unitId: 2,
    sourceNumber: 14,
    question:
      'Once the address is in MAR and a Read signal is issued, the data retrieved from memory appears in:',
    options: [
      { id: 'a', text: 'PC' },
      { id: 'b', text: 'IR' },
      { id: 'c', text: 'MDR' },
      { id: 'd', text: 'Z' },
    ],
    correctOptionId: 'c',
  },
  {
    id: 'u2-q15',
    unitId: 2,
    sourceNumber: 15,
    question:
      'Why does the processor often need to wait after issuing a memory Read signal before the requested data becomes available?',
    options: [
      {
        id: 'a',
        text: 'Because memory access time can exceed one processor clock cycle',
      },
      { id: 'b', text: 'Because the ALU must be reset first' },
      { id: 'c', text: 'Because MAR needs to be cleared' },
      { id: 'd', text: 'Because the bus is always slower than the ALU' },
    ],
    correctOptionId: 'a',
  },
  {
    id: 'u2-q16',
    unitId: 2,
    sourceNumber: 16,
    question:
      'The signal that memory asserts to indicate that a requested read or write operation has finished is called:',
    options: [
      { id: 'a', text: 'WMFC' },
      { id: 'b', text: 'MFC (Memory-Function-Completed)' },
      { id: 'c', text: 'IRin' },
      { id: 'd', text: 'Select4' },
    ],
    correctOptionId: 'b',
  },
  {
    id: 'u2-q17',
    unitId: 2,
    sourceNumber: 17,
    question:
      'The control step labelled "WMFC" instructs the control circuitry to:',
    options: [
      { id: 'a', text: 'Write data to memory immediately' },
      {
        id: 'b',
        text: 'Wait until the Memory-Function-Completed signal is received before proceeding',
      },
      { id: 'c', text: 'Reset the memory address register' },
      { id: 'd', text: 'Increment the Program Counter' },
    ],
    correctOptionId: 'b',
  },
  {
    id: 'u2-q18',
    unitId: 2,
    sourceNumber: 18,
    question:
      'During instruction fetch, once the instruction word has been obtained from memory, it is transferred into:',
    options: [
      { id: 'a', text: 'MAR' },
      { id: 'b', text: 'IR (Instruction Register)' },
      { id: 'c', text: 'Y' },
      { id: 'd', text: 'MDR, permanently' },
    ],
    correctOptionId: 'b',
  },
  {
    id: 'u2-q19',
    unitId: 2,
    sourceNumber: 19,
    question:
      'During instruction fetch, the Program Counter is incremented using:',
    options: [
      { id: 'a', text: 'A separate software routine' },
      {
        id: 'b',
        text: 'The ALU, by adding a constant (e.g., 4) to the current PC value',
      },
      { id: 'c', text: 'A manual reset by the control unit' },
      { id: 'd', text: 'The memory unit directly' },
    ],
    correctOptionId: 'b',
  },
  {
    id: 'u2-q20',
    unitId: 2,
    sourceNumber: 20,
    question:
      'To store a word into memory, which two registers must be loaded before the Write signal is issued?',
    options: [
      { id: 'a', text: 'IR and PC' },
      { id: 'b', text: 'MAR (with the address) and MDR (with the data)' },
      { id: 'c', text: 'Y and Z' },
      { id: 'd', text: 'Only MDR' },
    ],
    correctOptionId: 'b',
  },
  {
    id: 'u2-q21',
    unitId: 2,
    sourceNumber: 21,
    question:
      'Which register connects the internal processor bus to the external memory data bus, for both reads and writes?',
    options: [
      { id: 'a', text: 'MAR' },
      { id: 'b', text: 'MDR' },
      { id: 'c', text: 'PC' },
      { id: 'd', text: 'Z' },
    ],
    correctOptionId: 'b',
  },
  {
    id: 'u2-q22',
    unitId: 2,
    sourceNumber: 22,
    question:
      "In the textbook's worked example, roughly how many control steps (clock cycles) are needed to fully execute Add (R3), R1 — from instruction fetch through storing the final result — in the single-bus organization?",
    options: [
      { id: 'a', text: '2' },
      { id: 'b', text: '7' },
      { id: 'c', text: '15' },
      { id: 'd', text: '1' },
    ],
    correctOptionId: 'b',
  },
  {
    id: 'u2-q23',
    unitId: 2,
    sourceNumber: 23,
    question:
      "Why must the fetch phase (PCout, MARin, Read, ...) always precede the execute phase, regardless of the instruction's opcode?",
    options: [
      {
        id: 'a',
        text: 'Because every instruction must first be brought into IR and decoded before the processor knows what to do',
      },
      { id: 'b', text: 'Because memory can only be read once per program' },
      { id: 'c', text: 'Because ALU operations must occur before fetch' },
      { id: 'd', text: 'Because PC is not used during fetch' },
    ],
    correctOptionId: 'a',
  },
  {
    id: 'u2-q24',
    unitId: 2,
    sourceNumber: 24,
    question:
      'An unconditional branch instruction changes the flow of a program by:',
    options: [
      { id: 'a', text: 'Modifying the contents of a general-purpose register' },
      { id: 'b', text: 'Loading a new target address into the Program Counter' },
      { id: 'c', text: 'Clearing the Instruction Register' },
      { id: 'd', text: 'Halting the ALU' },
    ],
    correctOptionId: 'b',
  },
  {
    id: 'u2-q25',
    unitId: 2,
    sourceNumber: 25,
    question:
      'A conditional branch instruction (e.g., Branch<0) decides whether to branch by checking:',
    options: [
      { id: 'a', text: 'The contents of MDR only' },
      {
        id: 'b',
        text: 'One or more condition-code flags (such as N, Z, V, C) set by a previous instruction',
      },
      { id: 'c', text: 'The value currently in MAR' },
      { id: 'd', text: 'The clock rate' },
    ],
    correctOptionId: 'b',
  },
  {
    id: 'u2-q26',
    unitId: 2,
    sourceNumber: 26,
    question:
      'Why is it efficient for the control sequence of a conditional branch to compute the target address (offset + PC) before checking the condition flag?',
    options: [
      { id: 'a', text: "It isn't efficient; the check must always happen first" },
      {
        id: 'b',
        text: 'Because if the branch is not taken, the sequence can exit early without loading PC; if it is taken, the already-computed target is simply gated into PC in the next step',
      },
      {
        id: 'c',
        text: 'Because the ALU cannot compute offsets after a condition check',
      },
      { id: 'd', text: 'Because condition codes are unrelated to branching' },
    ],
    correctOptionId: 'b',
  },
  {
    id: 'u2-q27',
    unitId: 2,
    sourceNumber: 27,
    question:
      'Compared to a single-bus organization, a three-bus organization generally allows an instruction to execute:',
    options: [
      { id: 'a', text: 'In more clock cycles, due to added complexity' },
      {
        id: 'b',
        text: 'In fewer clock cycles, because several register transfers can occur in the same clock cycle',
      },
      { id: 'c', text: 'In exactly the same number of cycles' },
      { id: 'd', text: 'Only if microprogrammed control is used' },
    ],
    correctOptionId: 'b',
  },
  {
    id: 'u2-q28',
    unitId: 2,
    sourceNumber: 28,
    question:
      "In a typical three-bus organization, the ALU's two inputs are connected to:",
    options: [
      { id: 'a', text: 'The same single bus, one operand after the other' },
      {
        id: 'b',
        text: 'Two separate buses (commonly called bus A and bus B), so both operands can be gated in during the same clock cycle',
      },
      { id: 'c', text: 'MAR and MDR only' },
      { id: 'd', text: 'The external memory bus directly' },
    ],
    correctOptionId: 'b',
  },
  {
    id: 'u2-q29',
    unitId: 2,
    sourceNumber: 29,
    question: 'Overflow in signed arithmetic occurs when:',
    options: [
      { id: 'a', text: 'The destination register is empty' },
      {
        id: 'b',
        text: 'The result cannot be represented using the available signed bit width',
      },
      { id: 'c', text: 'The result is zero' },
      { id: 'd', text: 'A memory read is performed' },
    ],
    correctOptionId: 'b',
  },
  {
    id: 'u2-q30',
    unitId: 2,
    sourceNumber: 30,
    question: 'The normal instruction-execution sequence is:',
    options: [
      { id: 'a', text: 'Execute → Decode → Fetch' },
      { id: 'b', text: 'Decode → Fetch → Execute' },
      { id: 'c', text: 'Fetch → Decode → Execute' },
      { id: 'd', text: 'Store → Fetch → Interrupt' },
    ],
    correctOptionId: 'c',
  },
];
