/**
 * Short, beginner-friendly, technically accurate explanations keyed by question ID.
 * Kept strictly separate from the source question bank.
 */
export const EXPLANATIONS: Record<string, string> = {
  // Unit 1
  'u1-q1':
    'The Control Unit acts as the CPU coordinator, issuing timing and control signals to direct data flow between the ALU, memory, and I/O units.',
  'u1-q2':
    'The Arithmetic Logic Unit (ALU) is responsible for performing arithmetic operations (like addition/subtraction) and logical operations (like AND, OR, comparisons).',
  'u1-q3':
    'To execute Add LOCA, R0, the processor first fetches the instruction, fetches the operand from LOCA, adds it to R0, and stores the sum back in R0.',
  'u1-q4':
    'The Program Counter (PC) holds the memory address of the next instruction to be fetched and executed.',
  'u1-q5':
    'The Instruction Register (IR) holds the current instruction after it is fetched from memory while it is decoded and executed.',
  'u1-q6':
    'The Memory Address Register (MAR) holds the memory address for the current read or write operation.',
  'u1-q7':
    'The Memory Data Register (MDR) buffers the data being transferred to or from memory.',
  'u1-q8':
    'The processor clock generates regular, periodic timing pulses that synchronize all internal processor steps.',
  'u1-q9':
    'Clock rate R = 1/P. Reducing the clock period P increases the clock rate R.',
  'u1-q10':
    'Clock rate = 1 / (2 × 10⁻⁹ s) = 0.5 × 10⁹ Hz = 500 MHz.',
  'u1-q11':
    'Clock rate (frequency) R is the reciprocal of the clock period P: R = 1/P.',
  'u1-q12':
    'The Basic Performance Equation is T = (N × S) / R, where N is instruction count, S is cycles per instruction, and R is clock rate.',
  'u1-q13':
    'In T = (N × S) / R, N is the total number of machine instructions executed for the program.',
  'u1-q15':
    'Time per instruction: Processor A = 2 / 1 GHz = 2 ns; Processor B = 5 / 2 GHz = 2.5 ns. Lower execution time means Processor A is faster.',
  'u1-q16':
    'In T = (N × S) / R, increasing the clock rate R (the denominator) directly reduces execution time T.',
  'u1-q17':
    'A processor with a higher clock rate may require more clock cycles per instruction (CPI) or execute more instructions, so clock rate alone does not determine speed.',
  'u1-q18':
    'Actual program execution time measures how fast a computer completes real work, making it the most meaningful performance metric.',
  'u1-q19':
    'SPEC benchmarks use a standardized suite of real-world representative programs to compare computer system performance fairly.',
  'u1-q20':
    'With 2ᵏ addressable locations starting at address 0, the valid addresses range from 0 to 2ᵏ − 1.',
  'u1-q21':
    'A 24-bit address can address 2²⁴ = 2⁴ × 2²⁰ = 16 × 1M = 16M memory locations.',
  'u1-q22':
    'A 32-bit word is 4 bytes, so in a byte-addressable memory, successive words start at addresses 0, 4, 8, 12, and so on.',
  'u1-q23':
    'In big-endian byte ordering, the most significant byte (MSB) is stored at the lowest memory address.',
  'u1-q24':
    'A Load operation reads a copy of data from memory into a processor register without altering the contents in memory.',
  'u1-q25':
    'A Store operation writes data from a processor register into a specified memory location.',
  'u1-q26':
    'In Register Transfer Notation (RTN), [LOC] means the contents of location LOC, and ← indicates transfer into R1.',
  'u1-q27':
    'R3 receives the sum of the contents of R1 and R2: 15 + 25 = 40.',
  'u1-q28':
    'The # prefix indicates immediate addressing, meaning 200 is the literal operand value itself rather than an address.',
  'u1-q29':
    'In indexed addressing 20(R3), the effective address is the offset plus the register contents: 20 + 1000 = 1020.',
  'u1-q30':
    'Both operands R1 and R2 are processor registers, which is Register Addressing mode.',

  // Unit 2
  'u2-q1':
    'Three-state gates disconnect non-selected register outputs (high-impedance state) so only one register drives the shared bus at a time.',
  'u2-q2':
    'A multiplexer can select one of several register outputs to place onto a common bus without using three-state buffers.',
  'u2-q3':
    'In a single-bus datapath, the bus is already carrying the second ALU operand during execution, so placing the ALU output on the same bus simultaneously would cause a bus conflict.',
  'u2-q4':
    'Register Y temporarily holds the first operand while the second operand is placed on the bus and fed to the ALU.',
  'u2-q5':
    'Register Z latches the ALU output so it can be placed onto the common bus in the next clock cycle.',
  'u2-q6':
    'Because the single bus is occupied bringing in the second operand during the ALU cycle, the ALU result must be latched in Z and transferred over the bus in a subsequent step.',
  'u2-q7':
    'A control word specifies all the control signals (such as register in/out, ALU function, Read/Write) asserted during a single clock cycle.',
  'u2-q8':
    'The ordered list of control words executed to fetch and complete an instruction is called its control sequence.',
  'u2-q9':
    'To transfer data over the bus in one cycle, the source register asserts its "out" signal and the destination register asserts its "in" signal simultaneously.',
  'u2-q10':
    'Since only one register can use the single bus at a time, operands must be transferred to the ALU inputs sequentially across cycles (first into Y, then the second via the bus).',
  'u2-q11':
    'Select4 (SelectConstant) routes the constant 4 (for 32-bit word addressing) into the ALU multiplexer to increment PC.',
  'u2-q12':
    'A single-bus datapath must serialize operand transfers (first operand → Y, second operand + ALU → Z, Z → destination), requiring multiple clock cycles.',
  'u2-q13':
    'Before memory can be read, the target address must be placed in the Memory Address Register (MAR).',
  'u2-q14':
    'When a memory Read completes, the fetched data word is placed into the Memory Data Register (MDR).',
  'u2-q15':
    'Main memory is slower than the CPU clock, so a read or write often spans multiple processor clock cycles.',
  'u2-q16':
    'Memory asserts MFC (Memory-Function-Completed) to signal the processor that the requested read or write operation has finished.',
  'u2-q17':
    'WMFC (Wait for Memory-Function-Completed) pauses the control sequence until memory asserts the MFC signal.',
  'u2-q18':
    'Once the instruction word arrives in MDR, it is moved into the Instruction Register (IR) for decoding.',
  'u2-q19':
    'During fetch, the ALU adds a constant (such as 4) to PC via Select4, latches it in Z, and writes it back to PC.',
  'u2-q20':
    'A memory write requires the target address in MAR and the data to be written in MDR before asserting Write.',
  'u2-q21':
    'MDR bridges the internal processor bus and the external memory data lines for both read and write transfers.',
  'u2-q22':
    'In the standard single-bus textbook example, Add (R3), R1 takes 7 control steps: 3 for instruction fetch and 4 for operand fetch, addition, and storing into R1.',
  'u2-q23':
    'The processor does not know what operation an instruction specifies until it fetches the instruction into IR and decodes it.',
  'u2-q24':
    'An unconditional branch updates the Program Counter (PC) with the branch target address, redirecting execution flow.',
  'u2-q25':
    'Conditional branches inspect processor status flags (N, Z, V, C) set by prior ALU operations to decide whether to jump.',
  'u2-q26':
    'Computing PC + offset early lets the sequence terminate immediately if the condition fails, or load PC in one step if the condition holds.',
  'u2-q27':
    'A three-bus organization allows two source operands and one result to travel simultaneously, reducing the number of clock cycles per instruction.',
  'u2-q28':
    'In a three-bus datapath, Bus A and Bus B feed the two ALU inputs in parallel during the same clock cycle.',
  'u2-q29':
    'Signed overflow occurs when the true arithmetic result exceeds the range representable by the available signed bit width.',
  'u2-q30':
    'Every instruction follows the fundamental Fetch → Decode → Execute cycle.',

  // Unit 3
  'u3-q1':
    'An ideal memory system would be fast (for CPU speed), large (to hold programs/data), and inexpensive.',
  'u3-q2':
    'Faster memory technologies (like SRAM) cost significantly more per bit than slower, denser technologies (like DRAM or disk).',
  'u3-q3':
    'Memory hierarchy goes from fastest/smallest to slowest/largest: Registers → Cache → Main Memory → Secondary Storage.',
  'u3-q4':
    'Combining fast small caches with large slower main memory gives effective speed close to cache at a cost close to main memory.',
  'u3-q5':
    'RAM stands for Random Access Memory, meaning any location can be accessed directly in roughly constant time.',
  'u3-q6':
    'Address lines carry the binary address that selects the specific memory cell/word to read or write.',
  'u3-q7':
    '4K locations × 8 bits per location = 32K bits total storage.',
  'u3-q8':
    'In M × N notation, M is the number of words (1M) and N is the word size in bits (8 bits).',
  'u3-q9':
    '1M = 2²⁰ locations, so 20 address bits are needed to uniquely address each location.',
  'u3-q10':
    'The chip-select (CS) signal enables a specific memory chip when multiple chips form a larger memory.',
  'u3-q11':
    'SRAM stands for Static Random Access Memory.',
  'u3-q12':
    'SRAM cells use bistable flip-flop circuits (typically 6 transistors) to hold each bit as long as power is supplied.',
  'u3-q13':
    'Unlike DRAM, SRAM holds its state in flip-flops and does not need periodic refreshing.',
  'u3-q14':
    'Because SRAM is very fast (though expensive and lower density), it is used for CPU cache memory.',
  'u3-q15':
    'SRAM requires more transistors per bit than DRAM, giving it lower storage density and higher cost per bit.',
  'u3-q16':
    'DRAM stands for Dynamic Random Access Memory.',
  'u3-q17':
    'Each DRAM cell stores a bit as electric charge on a tiny capacitor (paired with one access transistor).',
  'u3-q18':
    'The capacitor in a DRAM cell gradually leaks charge over time, so it must be periodically read and rewritten (refreshed).',
  'u3-q19':
    'DRAM uses a single transistor and capacitor per bit, allowing much higher density and lower cost per bit than SRAM.',
  'u3-q20':
    'Asynchronous DRAM responds to external control signals (such as RAS and CAS) rather than a synchronized system clock.',
  'u3-q21':
    'SDRAM stands for Synchronous Dynamic Random Access Memory.',
  'u3-q22':
    'SDRAM coordinates its internal operations with the system clock for predictable, pipelined transfers.',
  'u3-q23':
    'Synchronizing with the system clock eliminates wait-state overhead and allows pipelined burst transfers.',
  'u3-q24':
    'SDRAM is a synchronous variant of Dynamic RAM (DRAM); PROM, EPROM, and EEPROM are non-volatile ROM variants.',
  'u3-q25':
    'Mask-programmed ROM has its contents permanently written during chip fabrication.',
  'u3-q26':
    'PROM (Programmable ROM) is manufactured blank and can be programmed once by the user (typically by blowing fuses).',
  'u3-q27':
    'EPROM (Erasable Programmable ROM) has a quartz window and is erased by exposing the chip to ultraviolet (UV) light.',
  'u3-q28':
    'EEPROM (Electrically Erasable Programmable ROM) can be erased and reprogrammed using electrical signals without removing it from the circuit.',
  'u3-q29':
    'EEPROM erases/writes byte-by-byte, whereas flash memory erases and writes in larger blocks, enabling higher density and speed.',
  'u3-q30':
    'Cache memory is built with fast SRAM and sits closest to the CPU, making it much faster than main memory or disks.',
  'u3-q31':
    'Main memory (DRAM) sits below cache in the hierarchy: it has much larger capacity but slower access speed.',
  'u3-q32':
    'Higher speed and larger capacity both drive up manufacturing cost in memory systems.',
  'u3-q33':
    'Cache memory sits between the CPU and main memory to reduce average memory access time.',
  'u3-q34':
    'Programs tend to access a small set of instructions/data repeatedly or nearby (locality of reference), making small caches highly effective.',
  'u3-q35':
    'Temporal locality means recently accessed items are likely to be accessed again in the near future (e.g., loop variables).',
  'u3-q36':
    'Direct mapping assigns each main-memory block to exactly one fixed cache block index (block number mod cache blocks).',
  'u3-q37':
    'Fully associative mapping allows any main-memory block to be placed in any available cache block.',
  'u3-q38':
    'Set-associative mapping maps each main-memory block to one specific set, where it can occupy any block within that set.',

  // Unit 4
  'u4-q1':
    'An I/O interface adapts signal levels, data formats, and timing between peripheral devices and the system bus.',
  'u4-q2':
    'In programmed I/O (polling), the CPU repeatedly checks the device status register until the device is ready.',
  'u4-q3':
    'Interrupt-driven I/O frees the CPU to execute other work instead of busy-waiting; the device signals the CPU when ready.',
  'u4-q4':
    'An interrupt is a hardware or software signal requesting the CPU to pause its current task and handle an event.',
  'u4-q5':
    'When servicing an interrupt, the CPU saves its current context (like PC and status flags) and jumps to the Interrupt Service Routine (ISR).',
  'u4-q6':
    'DMA stands for Direct Memory Access.',
  'u4-q7':
    'DMA allows a dedicated controller to transfer blocks of data directly between I/O and memory with minimal CPU intervention.',
  'u4-q8':
    'To read/write main memory directly, the DMA controller must temporarily become bus master and control the system bus.',
  'u4-q9':
    'When multiple bus masters (such as CPU and DMA controllers) request the bus at once, bus arbitration resolves who gets access.',
  'u4-q10':
    'Bus arbitration decides which requesting device is granted control of the shared bus next.',
  'u4-q11':
    'A synchronous bus uses a shared system clock to time all bus transactions.',
  'u4-q12':
    'An asynchronous bus has no common clock; instead, devices coordinate transfers using control signals.',
  'u4-q13':
    'Asynchronous buses rely on handshaking signals (e.g., Master-Ready / Slave-Ready) to coordinate sender and receiver.',
  'u4-q14':
    'Synchronous buses have simpler timing control because every event aligns to fixed clock edges.',
  'u4-q15':
    "Booth's algorithm multiplies signed binary numbers in two's complement representation.",
  'u4-q16':
    "Booth's algorithm handles positive and negative two's complement operands uniformly without needing sign conversion.",
  'u4-q17':
    "At each step, Booth's algorithm inspects the least significant bit of the multiplier (Q₀) and the previous bit (Q₋₁).",
  'u4-q18':
    "In Booth's algorithm, bit pair 01 marks the end of a string of 1s, so the multiplicand is added (+M).",
  'u4-q19':
    "In Booth's algorithm, bit pair 10 marks the start of a string of 1s, so the multiplicand is subtracted (−M).",
  'u4-q20':
    "For bit pairs 00 and 11 in Booth's algorithm, no addition or subtraction is performed—only an arithmetic shift.",
  'u4-q21':
    "Each step in Booth's algorithm finishes with an arithmetic right shift of the accumulator and multiplier.",
  'u4-q22':
    'An arithmetic right shift replicates the most significant bit (sign bit), preserving the sign of negative numbers.',
  'u4-q23':
    'Bit-pair recoding halves the number of summands/steps, speeding up binary multiplication.',
  'u4-q24':
    'By examining two multiplier bits at a time, bit-pair recoding cuts the maximum number of partial products in half.',
  'u4-q25':
    'Bit-pair recoding groups the multiplier into 2-bit pairs (overlapping with the previous bit) to select 0, ±M, or ±2M.',
  'u4-q26':
    "Both Booth's algorithm and bit-pair recoding are standard fast signed multiplication techniques.",
  'u4-q27':
    'Integer division produces two results: an integer quotient and a remainder.',
  'u4-q28':
    '17 = 5 × 3 + 2, so Quotient = 3 and Remainder = 2.',
  'u4-q29':
    'In restoring division, the combined A and Q register (partial remainder and dividend) is shifted left at each step.',
  'u4-q30':
    'By the division theorem, Dividend = Divisor × Quotient + Remainder.',
  'u4-q31':
    'Non-restoring division skips immediately restoring a negative partial remainder and instead corrects it by adding the divisor in the next step.',

  // Unit 5
  'u5-q1':
    'Computer architecture refers to the programmer-visible attributes of a system, such as the instruction set, data types, and addressing modes.',
  'u5-q2':
    'ISA stands for Instruction Set Architecture.',
  'u5-q3':
    'The ISA serves as the contract/interface between software (compilers/programs) and the underlying hardware.',
  'u5-q4':
    'Instruction formats, opcodes, registers, and addressing modes are core parts of an ISA.',
  'u5-q5':
    'The instruction set defines the complete collection of machine instructions a processor can decode and execute.',
  'u5-q6':
    'Computer architects constantly balance performance, hardware cost, and power/energy consumption.',
  'u5-q7':
    'Pipelining overlaps the execution stages of multiple instructions (like an assembly line) to increase throughput.',
  'u5-q8':
    'Pipelining does not speed up a single instruction, but it increases instruction throughput (instructions completed per unit time).',
  'u5-q9':
    'In a pipeline, each stage works on a different instruction at the same time.',
  'u5-q10':
    'RISC stands for Reduced Instruction Set Computer.',
  'u5-q11':
    'RISC ISAs favor simple, uniform, regular instructions that can execute quickly in a pipeline.',
  'u5-q12':
    'RISC processors perform arithmetic and logic operations on registers (register-to-register), avoiding slow memory accesses during ALU instructions.',
  'u5-q13':
    'In a load/store architecture, only dedicated Load and Store instructions access memory; all other instructions use registers.',
  'u5-q14':
    'Fixed-length instructions (e.g., 32 bits) simplify instruction fetch and decoding in RISC pipelines.',
  'u5-q15':
    'Highly complex, multi-cycle instructions are characteristic of CISC, not RISC.',
  'u5-q16':
    'The classic RISC pipeline has 5 stages: IF, ID, EX, MEM, WB.',
  'u5-q17':
    'The first stage is Instruction Fetch (IF), which reads the instruction from memory using the PC.',
  'u5-q18':
    'In Instruction Decode (ID), the control unit decodes the opcode and reads the source registers from the register file.',
  'u5-q19':
    'In Execute (EX), the ALU performs arithmetic/logic calculations or computes effective memory/branch addresses.',
  'u5-q20':
    'The Memory Access (MEM) stage reads from or writes to data memory for load and store instructions.',
  'u5-q21':
    'Write Back (WB) is the fifth and final stage of the classic RISC pipeline.',
  'u5-q22':
    'During Write Back (WB), the computed ALU result or loaded memory data is written into the destination register.',
  'u5-q23':
    'A pipeline hazard is any structural, data, or control condition that prevents the next instruction from executing in its scheduled clock cycle.',
  'u5-q24':
    'The three classic categories of pipeline hazards are Structural, Data, and Control hazards (not arithmetic overflow).',
  'u5-q25':
    'A structural hazard arises when two instructions in different pipeline stages need the same hardware unit simultaneously.',
  'u5-q26':
    'A data hazard occurs when an instruction depends on the result of a previous instruction still in the pipeline.',
  'u5-q27':
    'Control hazards (branch hazards) happen because branch or jump instructions change the PC, making the next instruction address uncertain until resolved.',
  'u5-q28':
    'Forwarding (bypassing) routes an ALU result directly to a dependent instruction in the next cycle without waiting for Write Back.',
  'u5-q29':
    'A pipeline stall (bubble) temporarily pauses part of the pipeline to wait for a hazard to resolve.',
  'u5-q30':
    'Pipelining increases instruction throughput by overlapping stages of multiple instructions, even though individual instruction latency may stay the same or slightly increase.',
};
