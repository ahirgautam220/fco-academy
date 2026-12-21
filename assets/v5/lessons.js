const DATA=[
  {
    "p": 1,
    "title": "Q1(a)(1) Digital computer block diagram",
    "simple": "Imagine a school student solving a sum. Eyes receive the question (input), brain thinks (CPU), notebook holds work (memory), and mouth gives the answer (output).",
    "answer": " A computer accepts data, processes it according to stored instructions, stores intermediate\n and final results, and produces output. Input unit converts data to machine-readable form.\n Memory stores programs and data. The CPU contains the control unit (CU), arithmetic logic\n unit (ALU) and registers. CU fetches and decodes instructions and generates control signals.\n ALU performs arithmetic and logical operations. Registers hold operands and intermediate\n results at high speed. Output unit presents results to users. Secondary storage retains data\n permanently.\n                   +-------------------+\n  Input ---------> | CPU: CU, ALU, Reg | --------> Output\n                   +---------+---------+\n                             |\n                      +------v------+\n                      | Main memory |\n                      +------+------+\n                             |\n                      Secondary storage",
    "steps": "Example: You type 5 + 3. The keyboard sends codes to memory. The control unit fetches the add instruction, the ALU calculates 8, a register temporarily holds 8, and the display shows it. The SSD saves the result if requested. The CU coordinates operations; it does not itself do the calculation. RAM and storage communicate with the CPU through buses.",
    "question": "Draw the block diagram of a digital computer.",
    "marks": 2
  },
  {
    "p": 1,
    "title": "Q1(a)(2) Circuit for F = AB + A'C",
    "simple": "Think of switches controlling a lamp. AND requires both switches on; OR needs at least one; NOT reverses a switch.",
    "answer": "  A,B --> [AND] --------+\n  A --> [NOT] --+       +--> [OR] --> F\n  C ------------+>[AND]-+",
    "steps": "Read the expression from inside to outside. First draw NOT gates for complemented inputs. Next draw one gate for each bracket or product. Finally connect those outputs to the last gate. For AB + A'C, when A=0, F=C; when A=1, F=B. For the two Summer 2025 expressions, the first is 1 when A and B differ; the second is 1 when they match. The final output is the OR of the two products or AND of the two sums respectively.",
    "question": "Draw the circuit diagram for the expression F = AB + A′C.",
    "marks": 1
  },
  {
    "p": 1,
    "title": "Q1(a)(3) Complement",
    "simple": "Imagine reversing a yes/no rule. Not (both doors are open) means at least one door is closed. Not (either door is open) means both are closed.",
    "answer": " F=AB+C'D'+B'D. Applying De Morgan: F'=(A'+B')(C+D)(B+D').",
    "steps": "To complement a whole expression, change every AND into OR and every OR into AND, complement each literal, and retain grouping. A double complement cancels. In a truth table, list all 2^n input combinations, compute the expression inside the brackets first, then invert it. Compute the right side independently. Matching columns prove equality for every possible input.",
    "question": "Give the complement for the expression F = AB + C′D′ + B′D.",
    "marks": 2
  },
  {
    "p": 1,
    "title": "Q1(a)(4) Three-variable De Morgan theorem",
    "simple": "Imagine reversing a yes/no rule. Not (both doors are open) means at least one door is closed. Not (either door is open) means both are closed.",
    "answer": "   A    B   C     (ABC)'    A'+B'+C'\n   0    0   0     1         1\n   0    0   1     1         1\n   0    1   0     1         1\n   0    1   1     1         1\n   1    0   0     1         1\n   1    0   1     1         1\n   1    1   0     1         1\n   1    1   1     0         0\n\n Both columns are identical, so the theorem is valid.",
    "steps": "To complement a whole expression, change every AND into OR and every OR into AND, complement each literal, and retain grouping. A double complement cancels. In a truth table, list all 2^n input combinations, compute the expression inside the brackets first, then invert it. Compute the right side independently. Matching columns prove equality for every possible input.",
    "question": "Determine by means of a truth table the validity of De Morgan’s theorem for three variables: (ABC)′ = A′ + B′ + C′.",
    "marks": 2
  },
  {
    "p": 1,
    "title": "Q1(b) Number operations",
    "simple": "A number system is a way to count. Decimal has ten digits, binary has two, octal has eight and hexadecimal has sixteen (0-9, A-F). Each position is worth a power of the base.",
    "answer": " 1. (101110.0101)2 = 32+8+4+2+1/4+1/16 = (46.3125)10. Group in threes: 101 110 . 010\n 100 = (56.24)8. Group in fours: 0010 1110 . 0101 = (2E.5)16.\n\n 2. 10010 + 10011 = 100101 (18+19=37).\n\n 3. 8620 in BCD = 1000 0110 0010 0000; Excess-3 = 1011 1001 0101 0011 (add 3 to each\n digit).",
    "steps": "For base-to-decimal, multiply each digit by its positional weight and add. To convert a decimal integer to another base, repeatedly divide by the new base and read remainders from bottom to top. For fractions, repeatedly multiply by the base and read integer parts from top to bottom. One octal digit corresponds to 3 binary bits; one hexadecimal digit to 4 bits. Pad only at the outside ends of the binary groups. BCD encodes each decimal digit separately in four bits; Excess-3 first adds 3 to each digit. Binary addition works right to left with a carry, just like decimal addition.",
    "question": "Perform the following operations:\n1. Convert the given binary 101110.0101 to decimal, octal and hexadecimal.\n2. Perform the following addition: 10010 + 10011.\n3. Represent the number 8620 using BCD and excess-3 code.",
    "marks": 7
  },
  {
    "p": 1,
    "title": "Q2(a) All logic gates",
    "simple": "A logic gate is a tiny decision maker. Imagine two switches A and B and a lamp F. A 1 means ON, and 0 means OFF.",
    "answer": " Logic gates implement Boolean functions on binary inputs. AND outputs 1 only if both inputs\n are 1; OR outputs 1 if any input is 1; NOT inverts one input. NAND and NOR complement AND\n and OR respectively. XOR outputs 1 for unequal inputs; XNOR outputs 1 for equal inputs.\n NAND and NOR are universal because each alone can implement any Boolean function.\n   A   B   AND      OR    NAND    NOR    XOR     XNOR\n   0   0   0        0     1       1      0       1\n   0   1   0        1     1       0      1       0\n   1   0   0        1     1       0      1       0\n   1   1   1        1     0       0      0       1\n   A   NOT A\n   0   1\n   1   0\n  A ---|AND |--- AB       A ---|OR |--- A+B\n  B ---|     |            B ---|    |\n  A ---|AND |o-- (AB)'    A ---|OR |o-- (A+B)'\n  B ---|     |            B ---|    |\n  A ---|XOR |--- A XOR B A ---|XOR |o-- XNOR\n  B ---|     |            B ---|    |\n  A ---|NOT |>o--- A'   (o = inversion bubble)",
    "steps": "AND: both switches must be ON. OR: at least one is ON. NOT: reverses the input. NAND: lamp is OFF only when both switches are ON. NOR: lamp is ON only when both are OFF. XOR: exactly one switch is ON. XNOR: the switches agree. Algebraic symbols are AB, A+B, A', (AB)', (A+B)', A'B+AB', and AB+A'B', respectively. A bubble on a gate output denotes inversion. NAND and NOR are universal because NOT, AND and OR can all be constructed from either type alone. For NAND-only OR, invert both inputs with tied-input NANDs, then NAND the results. This is De Morgan's law in hardware.",
    "question": "What are Gates? Mention their names, graphic symbols, algebraic functions and truth tables for all the gates.",
    "marks": 7
  },
  {
    "p": 1,
    "title": "Q2(b) F=xy'z+x'y'z+xyz",
    "simple": "Simplifying a Boolean expression is like shortening a long instruction without changing what it tells you to do. Fewer gates generally mean a simpler circuit.",
    "answer": " F=y'z(x+x')+xyz=y'z+xyz=z(y'+xy)=z(y'+x).\n   x   y   z    Original   Simplified\n   0   0   0    0          0\n   0   0   1    1          1\n   0   1   0    0          0\n   0   1   1    0          0\n   1   0   0    0          0\n   1   0   1    1          1\n   1   1   0    0          0\n   1   1   1    1          1\n  Original: (x,y',z) --> AND --+\n             (x',y',z) -> AND --+--> OR --> F\n             (x,y,z) ---> AND --+\n  Simplified: y --> NOT --+\n               x ----------+--> OR --+--> AND --> F\n               z --------------------+",
    "steps": "Use x+x'=1, x·1=x, x+xy=x, and x+ x'y=x+y. Factor common terms first, then remove complementary pairs. Check the result by substituting each binary input combination. In the three-variable example, z=0 always makes F=0; if z=1, F=1 whenever x=1 or y=0. In the two-variable example, the only zero output occurs at A=B=1, so one NAND replaces the original network.",
    "question": "Given the Boolean function F = xy′z + x′y′z + xyz:\n(a) List the truth table of the function.\n(b) Draw the logic diagram using the original expression.\n(c) Simplify the expression using Boolean Algebra properties.\n(d) List the truth table of the simplified expression and show it is the same.\n(e) Draw the logic diagram of the simplified expression.",
    "marks": 7
  },
  {
    "p": 1,
    "title": "Q2(b) OR: SOP and POS from truth table",
    "simple": "SOP is a list of ways to turn a lamp ON. POS is a list of conditions that must all be satisfied for the lamp to stay ON.",
    "answer": " Ones at 1,2,4,7: F=x'y'z+x'yz'+xy'z'+xyz. Zeros at 0,3,5,6:\n F=(x+y+z)(x+y'+z')(x'+y+z')(x'+y'+z). No adjacent equal cells can combine; canonical\n SOP/POS are minimal in two-level form. Equivalent XOR form: x XOR y XOR z.",
    "steps": "A minterm is an AND term that is 1 for exactly one input row. Write a complemented variable for 0 and an ordinary variable for 1. A maxterm is an OR term that is 0 for exactly one row; write ordinary variables for 0 and complemented variables for 1. For XOR, rows 01 and 10 give SOP A'B+AB'; rows 00 and 11 give POS (A+B)(A'+B'). SOP uses an AND stage followed by OR; POS uses OR followed by AND. Canonical expressions include every variable in each term. To simplify SOP group ones; to simplify POS group zeros.",
    "question": "Given the truth table below:\n(a) Obtain the simplified functions in SOP.\n(b) Obtain the simplified functions in POS.",
    "marks": 7,
    "questionTable": [
      [
        "x",
        "y",
        "z",
        "F1"
      ],
      [
        0,
        0,
        0,
        0
      ],
      [
        0,
        0,
        1,
        1
      ],
      [
        0,
        1,
        0,
        1
      ],
      [
        0,
        1,
        1,
        0
      ],
      [
        1,
        0,
        0,
        1
      ],
      [
        1,
        0,
        1,
        0
      ],
      [
        1,
        1,
        0,
        0
      ],
      [
        1,
        1,
        1,
        1
      ]
    ]
  },
  {
    "p": 1,
    "title": "Q3(a) Instruction cycle",
    "simple": "Imagine following a recipe: read the next instruction, understand it, do it, then check whether someone needs your attention. The CPU repeats this very quickly.",
    "answer": " The instruction cycle is the sequence required to execute an instruction. Fetch: AR <- PC; IR <-\n M[AR]; PC <- PC+1. Decode: CU interprets opcode and addressing mode; AR <- address field.\n Indirect cycle: if required, AR <- M[AR] address field. Execute: perform ALU, memory or control\n operation and store result. Interrupt check: if\n\n enabled pending interrupt exists, save return address/status, jump to service routine and\n restore on return. Repeat for next instruction.\n  Fetch --> Decode --> Effective address --> Execute\n    ^                                           |\n    +------- Interrupt check / service <--------+",
    "steps": "PC is like a bookmark pointing to the next instruction. IR holds the instruction being executed; AR holds the memory address. For example, if PC=100, fetch the instruction at memory[100], place it in IR and advance PC to 101. If the instruction is ADD, decode the opcode, obtain the operand and add it to the accumulator. The interrupt check happens after an instruction in the basic model; when an interrupt is accepted, the processor saves the return location before running the handler.",
    "question": "Write a short account on Instruction cycle.",
    "marks": 7
  },
  {
    "p": 1,
    "title": "Q3(b) Shift micro-operations",
    "simple": "Imagine four children sitting in a row. A shift moves everybody one seat left or right. A circular shift sends the child leaving one end to the other end.",
    "answer": " Shift micro-operations move bits within a register. Logical shift left inserts 0 at the right;\n logical right inserts 0 at the left. Example R=1011: shl R=0110, shr R=0101. Circular shift\n rotates the outgoing bit into the opposite end: cil R=0111, cir R=1101. Arithmetic right shift\n preserves the sign bit: 1010 becomes 1101 (-6 becomes -3 in 4-bit two’s complement).\n Arithmetic left shift is like logical left, but signed overflow must be checked. Shifts support\n multiplication/division by powers of two, serial transfer and bit manipulation.",
    "steps": "Logical shifts fill an empty position with 0. Arithmetic right shift copies the original sign bit, while arithmetic left shift needs an overflow check. For unsigned 0011 (3), left shift yields 0110 (6); right shift yields 0001 (1), discarding the remainder. Circular left and right preserve all original bits. Hardware can implement shifts with multiplexers or a barrel shifter. In register transfer language, R <- shl R means replace R with its left-shifted value. Arithmetic operations act on numerical values; logic operations act independently on bits.",
    "question": "Write a brief note on Shift Micro-operations.",
    "marks": 7
  },
  {
    "p": 1,
    "title": "Q3(a) OR: Bus types",
    "simple": "A bus is like a road between the CPU and memory. The address says which house to visit, the data is the parcel, and the control signal says whether to collect or deliver it.",
    "answer": " A bus is a shared set of communication lines connecting CPU, memory and I/O devices.\n Address bus carries the address of the selected memory or I/O location, normally from CPU; n\n address lines can address 2^n locations. Data bus carries instructions and data in both\n directions; width affects the amount transferred per operation. Control bus carries read, write,\n interrupt, clock, reset and acknowledgement signals. A single-bus organization is inexpensive\n but may suffer contention; multiple buses separate CPU-memory and I/O traffic and improve\n throughput. Bus arbitration selects one master at a time.\n  CPU <======== Data bus ========> Memory / I/O\n  CPU -------- Address bus ------> Memory / I/O\n  CPU <------- Control bus ------> Memory / I/O",
    "steps": "Example: CPU reads memory address 1000. It places 1000 on the address bus, asserts READ on the control bus, and receives the word on the data bus. During a write, the CPU instead supplies the data and asserts WRITE. With 16 address lines there are 65,536 possible addresses. A 32-bit data bus carries 4 bytes per full-width transfer. A shared bus is cheaper but devices must take turns; separate buses allow more concurrent transfers.",
    "question": "What is Bus? Explain Address Bus, Data Bus and Control Bus.",
    "marks": 7
  },
  {
    "p": 1,
    "title": "Q3(b) OR: Logic micro-operations",
    "simple": "Think of each register as a row of four switches. Logic operations compare switches at the same position, without carrying anything to the next position.",
    "answer": " Logic micro-operations act independently on corresponding register bits. For A=1010 and\n B=1100: R <- A AND B =1000 (masking); R <- A OR B =1110 (set bits); R <- A XOR B =0110\n (toggle or compare); R <- NOT A =0101 (complement). Selective clearing uses A AND NOT B.\n These operations are implemented by parallel logic gates and a multiplexer that selects the\n required function.",
    "steps": "AND is useful to clear unwanted bits: 1010 AND 0011 = 0010. OR sets selected bits: 1010 OR 0001 = 1011. XOR flips selected bits: 1010 XOR 0011 = 1001. NOT flips every bit. A mask is a bit pattern selecting positions to change. Unlike arithmetic addition, there is no carry between positions, so each bit can use a separate gate.",
    "question": "Write a brief note on Logic Micro-operations.",
    "marks": 7
  },
  {
    "p": 1,
    "title": "Q4(a) Binary adder-subtractor",
    "simple": "A calculator can add and subtract with the same circuit. A mode switch decides whether to use B normally or turn it into a negative number before addition.",
    "answer": " A 4-bit circuit uses four full adders. Each B bit passes through XOR with mode M, and initial\n carry C0=M. M=0 gives A+B; M=1 gives A+B complement+1 = A-B. Each full adder produces\n Si=Ai XOR Bi* XOR Ci and Ci+1=AiBi*+Ci(Ai XOR Bi*).\n\n (a) M=0: 0111+0110=01101; S3..S0=1101, C4=0.\n\n (b) M=0: 1000+1001=10001; S3..S0=0001, C4=1.\n  B0 XOR M   B1 XOR M   B2 XOR M   B3 XOR M\n      |           |          |          |\n  A0->[FA0]--C1->[FA1]--C2->[FA2]--C3->[FA3]--> C4\n        ^ |      A1 |      A2 |      A3 |\n   C0=M S0          S1          S2      S3",
    "steps": "A full adder has inputs A, B and carry-in, with sum and carry-out outputs. XOR with 0 leaves a bit unchanged; XOR with 1 inverts it. Thus M=0 selects B and initial carry 0; M=1 selects B complement and initial carry 1. This implements two's complement subtraction. For 7-3, use 0111 + 1100 + 1 = 10100; the 4-bit result is 0100. In unsigned addition the final carry indicates a result beyond four bits; signed overflow is a separate condition.",
    "question": "Write a short note on Binary Adder-Subtractor along with its circuit diagram.\nThe adder-subtractor circuit has the following values for input M and data inputs A and B. Find the values of S3, S2, S1, S0, C4 for each case.",
    "marks": 7,
    "questionTable": [
      [
        "Case",
        "M",
        "A",
        "B"
      ],
      [
        "a",
        "0",
        "0111",
        "0110"
      ],
      [
        "b",
        "0",
        "1000",
        "1001"
      ]
    ]
  },
  {
    "p": 1,
    "title": "Q4(b) Four-variable K-map",
    "simple": "A K-map is a puzzle grid. Put a 1 in every square where the lamp should turn on, then join neighboring 1s into the biggest possible rectangles.",
    "answer": " Given F = Σ(3, 7, 11, 13, 14, 15).\n\n Place 1s at the listed minterms, X at don’t-care cells, and 0 elsewhere. Use Gray-code order\n and largest power-of-two groups; edges wrap around.\n   AB / CD      00     01     11     10\n   00           0      0      1      0\n   01           0      0      1      0\n   11           0      1      1      1\n   AB / CD      00   01     11     10\n   10           0    0      1      0\n\n Minimized SOP: (C AND D) OR (A AND B AND C) OR (A AND B AND D)\n\n Groups: (3,7,11,15) = CD; (13,15) = ABD; (14,15) = ABC.",
    "steps": "Step 1: Write each minterm number in binary (e.g. 13=1101, so AB=11 and CD=01). Step 2: Put 1 in its square, and 0 in all other squares unless marked X. Step 3: Use Gray order 00, 01, 11, 10, not ordinary binary order. Step 4: Make groups of 1, 2, 4, 8 or 16 cells; opposite edges touch, diagonals do not. Step 5: In each group, keep only variables that never change; constant 0 becomes complemented and constant 1 stays normal. OR the resulting terms. Groups may overlap. X cells may be used only if helpful, and need not be covered. A group of four removes two variables; a group of two removes one.",
    "question": "Simplify the following Boolean function using 4-variable K-map: F(A, B, C, D) = Σ(3, 7, 11, 13, 14, 15).",
    "marks": 7
  },
  {
    "p": 1,
    "title": "Q4(a) OR: 8-bit binary incrementer",
    "simple": "An incrementer is a circuit that adds exactly one, like a counter moving from 9 to 10.",
    "answer": " An incrementer adds one to an 8-bit input. Use eight half adders with C0=1. For i=0..7: Si=Ai\n XOR Ci; Ci+1=Ai AND Ci. Thus S0=A0 complement, C1=A0, and carry propagates through\n consecutive low-order 1s. Example 00101111 + 1 = 00110000; 11111111 + 1 = 00000000\n with C8=1. C0=1 -> HA0 -> HA1 -> HA2 -> HA3 -> HA4 -> HA5 -> HA6 -> HA7 -> C8\n            A0      A1      A2       A3   A4   A5    A6     A7\n            S0      S1      S2       S3   S4   S5    S6     S7",
    "steps": "Begin with carry=1 at the least significant bit. A half adder produces sum A XOR carry and next carry A AND carry. If the bit is 0, it becomes 1 and carry stops. If it is 1, it becomes 0 and carry continues. Example 00000111 + 1: the last three 1s become 0, then the next 0 becomes 1, giving 00001000. Eight half adders can implement the eight-bit circuit; the last carry indicates wraparound.",
    "question": "Design an 8-bit Binary Incrementer. Also draw its combinational circuit diagram.",
    "marks": 7
  },
  {
    "p": 1,
    "title": "Q4(b) OR: K-map with don’t cares",
    "simple": "A K-map is a puzzle grid. Put a 1 in every square where the lamp should turn on, then join neighboring 1s into the biggest possible rectangles.",
    "answer": " Given F = Σ(0, 1, 2, 3, 7, 8, 10), d = Σ(5, 6, 11, 15).\n\n Place 1s at the listed minterms, X at don’t-care cells, and 0 elsewhere. Use Gray-code order\n and largest power-of-two groups; edges wrap around.\n   AB / CD      00   01    11    10\n   00           1    1     1     1\n   01           0    X     1     X\n   11           0    0     X     0\n   10           1    0     X     1\n\n Minimized SOP: (D AND NOT A) OR (NOT B AND NOT D)\n\n Groups (0,2,8,10) = B'D'; (1,3,5,7) = A'D. These two groups cover every required minterm.",
    "steps": "Step 1: Write each minterm number in binary (e.g. 13=1101, so AB=11 and CD=01). Step 2: Put 1 in its square, and 0 in all other squares unless marked X. Step 3: Use Gray order 00, 01, 11, 10, not ordinary binary order. Step 4: Make groups of 1, 2, 4, 8 or 16 cells; opposite edges touch, diagonals do not. Step 5: In each group, keep only variables that never change; constant 0 becomes complemented and constant 1 stays normal. OR the resulting terms. Groups may overlap. X cells may be used only if helpful, and need not be covered. A group of four removes two variables; a group of two removes one.",
    "question": "Simplify the following Boolean function using 4-variable K-map:\nF(A, B, C, D) = Σ(0, 1, 2, 3, 7, 8, 10)\nd(A, B, C, D) = Σ(5, 6, 11, 15).",
    "marks": 7
  },
  {
    "p": 1,
    "title": "Q5(a) Semiconductor RAM",
    "simple": "RAM is like a whiteboard where you work on homework. Turn off the computer and the work disappears. ROM is like a printed instruction book that stays after power is off.",
    "answer": " Semiconductor RAM is volatile read/write memory with random access to any location. SRAM\n uses bistable flip-flop cells (typically six transistors), retains data while powered without\n refresh, is fast and expensive, and is used in caches. DRAM uses a transistor and capacitor per\n bit, requires periodic refresh because charge leaks, is denser and cheaper, and is used as\n main memory. SDRAM synchronizes with clock; DDR transfers data on both clock edges. RAM\n characteristics include capacity, access time, bandwidth, volatility and cost per bit. Address\n decoder selects a word, read/write control selects operation and data lines transfer bits.",
    "steps": "A RAM chip has address pins, data pins and control signals. For a read, the decoder selects a location and the contents appear on data lines; a write stores new bits. SRAM uses a stable circuit per bit, making it fast but less dense. DRAM stores charge in a tiny capacitor, which must be refreshed regularly. A laptop usually uses DRAM for main memory and SRAM for CPU cache. Volatile means contents are lost when power is removed; random access means locations can be selected directly. Firmware is kept in nonvolatile memory, often flash.",
    "question": "Write a short note on semiconductor RAM memories.",
    "marks": 7
  },
  {
    "p": 1,
    "title": "Q5(b) Addressing modes",
    "simple": "Imagine a teacher telling you where to find a book: directly giving it to you, naming a shelf, or giving you a note that points to another shelf. Each is a different addressing mode.",
    "answer": " Addressing mode specifies how an instruction obtains its operand. Immediate: MOV R1,#5\n uses literal 5. Direct: LOAD R1,[1000] uses memory[1000]. Indirect: if M[1000]=2000, operand\n is M[2000]. Register: ADD R1,R2 uses R2. Register indirect: LOAD R1,[R2] uses address held in\n R2. Indexed: EA=address+index (e.g. 1000+20=1020). Base displacement: EA=base\n register+offset. Relative: EA=PC+signed displacement, useful in branches.\n Auto-increment/decrement updates pointer after/before access. Implied: operand is implicit,\n e.g. complement accumulator. EA means effective address.",
    "steps": "Suppose R2=1000, M[1000]=2000, M[2000]=35 and PC=500. Immediate #5 gives 5 itself; direct [1000] gives 2000; indirect through [1000] gives 35; register R2 gives 1000; register indirect [R2] gives 2000. Indexed 1000+20 selects address 1020; base plus displacement R2+4 selects 1004; relative PC+20 selects 520. Auto-increment is useful when traversing arrays: read using the pointer, then advance it by the operand size. Effective address is the actual memory location used, not necessarily the operand value.",
    "question": "Write a short note on various addressing modes.",
    "marks": 7
  },
  {
    "p": 1,
    "title": "Q5(a) OR: Classes of interrupts",
    "simple": "An interrupt is like a doorbell while you are studying. You stop, remember where you were, answer the door, then return to the same work.",
    "answer": " Interrupts temporarily suspend normal execution to run a service routine. Program interrupts\n arise from exceptions such as divide by zero or invalid opcode. Timer interrupts occur\n periodically for scheduling. I/O interrupts report completion or errors from devices. Hardware\n failure interrupts report power or memory faults. External hardware interrupts may be\n maskable or non-maskable; software interrupts are triggered by instructions.\n\n Vectored interrupts supply a service routine address. CPU saves context, identifies source,\n services it, restores context and resumes execution.",
    "steps": "A keyboard or disk sends an I/O interrupt, a timer signals that a process time slice ended, and a program exception signals a problem such as division by zero. Hardware faults may have high priority. A maskable interrupt can be temporarily disabled; non-maskable interrupts are reserved for urgent conditions. The CPU saves program counter and relevant status, selects an interrupt service routine (ISR), executes it, restores saved state and returns. This avoids continuously asking devices whether they are ready.",
    "question": "List and explain classes of Interrupts.",
    "marks": 7
  },
  {
    "p": 1,
    "title": "Q5(b) OR: Secondary storage devices",
    "simple": "RAM is the desk where you work today; secondary storage is the cupboard where you keep books even after leaving the room.",
    "answer": " Secondary storage is nonvolatile, high-capacity and slower than RAM. HDD uses rotating\n magnetic platters and read/write heads; access includes seek and rotational latency. SSD uses\n NAND flash and a controller, no moving parts, fast random access. Optical discs\n (CD/DVD/Blu-ray) use laser reading and writing. Magnetic tape provides sequential access and\n low-cost archival storage. USB flash drives and memory cards offer portability. Compare\n capacity, latency, bandwidth, durability and cost. Used for OS, files, backups and archives.",
    "steps": "HDD stores bits magnetically and is economical for large files; SSD stores bits in flash and has no mechanical seek delay. Optical disks use a laser and removable media. Tape is sequential, so reaching a particular file can take longer, but it is economical for large archives. USB flash is portable. Secondary storage is nonvolatile and typically has greater capacity than RAM but slower access. Backups should be separate copies, not just files on the same drive.",
    "question": "Write a short note on secondary memory storage devices.",
    "marks": 7
  },
  {
    "p": 2,
    "title": "Q1(a) Basic logic gates",
    "simple": "A logic gate is a tiny decision maker. Imagine two switches A and B and a lamp F. A 1 means ON, and 0 means OFF.",
    "answer": " Logic gates implement Boolean functions on binary inputs. AND outputs 1 only if both inputs\n are 1; OR outputs 1 if any input is 1; NOT inverts one input. NAND and NOR complement AND\n and OR respectively. XOR outputs 1 for unequal inputs; XNOR outputs 1 for equal inputs.\n NAND and NOR are universal because each alone can implement any Boolean function.\n   A     B   AND       OR        NAND     NOR    XOR   XNOR\n   0     0   0         0         1        1      0     1\n   0     1   0         1         1        0      1     0\n   1     0   0         1         1        0      1     0\n   1     1   1         1         0        0      0     1\n   A     NOT A\n   0     1\n   1     0\n  A ---|AND |--- AB         A ---|OR |--- A+B\n  B ---|     |              B ---|    |\n  A ---|AND |o-- (AB)'      A ---|OR |o-- (A+B)'\n  B ---|     |              B ---|    |\n  A ---|XOR |--- A XOR B A ---|XOR |o-- XNOR\n  B ---|     |              B ---|    |\n  A ---|NOT |>o--- A'     (o = inversion bubble)",
    "steps": "AND: both switches must be ON. OR: at least one is ON. NOT: reverses the input. NAND: lamp is OFF only when both switches are ON. NOR: lamp is ON only when both are OFF. XOR: exactly one switch is ON. XNOR: the switches agree. Algebraic symbols are AB, A+B, A', (AB)', (A+B)', A'B+AB', and AB+A'B', respectively. A bubble on a gate output denotes inversion. NAND and NOR are universal because NOT, AND and OR can all be constructed from either type alone. For NAND-only OR, invert both inputs with tied-input NANDs, then NAND the results. This is De Morgan's law in hardware.",
    "question": "What is Logical Gates? Write a detailed note on Basic Logic Gates with its Truth Table and Graphical Symbol.",
    "marks": 7
  },
  {
    "p": 2,
    "title": "Q1(b) Number conversions",
    "simple": "A number system is a way to count. Decimal has ten digits, binary has two, octal has eight and hexadecimal has sixteen (0-9, A-F). Each position is worth a power of the base.",
    "answer": " (i) (736.4)8 = 7*64+3*8+6+4/8 = (478.5)10.\n\n (ii) 631 / 16 = 39 remainder 7; 39 / 16 = 2 remainder 7; 2 / 16 = 0 remainder 2. Fraction\n 0.25*16=4. Hence (631.25)10=(277.4)16.",
    "steps": "For base-to-decimal, multiply each digit by its positional weight and add. To convert a decimal integer to another base, repeatedly divide by the new base and read remainders from bottom to top. For fractions, repeatedly multiply by the base and read integer parts from top to bottom. One octal digit corresponds to 3 binary bits; one hexadecimal digit to 4 bits. Pad only at the outside ends of the binary groups. BCD encodes each decimal digit separately in four bits; Excess-3 first adds 3 to each digit. Binary addition works right to left with a carry, just like decimal addition.",
    "question": "Convert the given following:\n(i) (736.4)₈ into Decimal number system.\n(ii) (631.25)₁₀ into Hexadecimal number system.",
    "marks": 7
  },
  {
    "p": 2,
    "title": "Q2(a) Logic circuits",
    "simple": "Think of switches controlling a lamp. AND requires both switches on; OR needs at least one; NOT reverses a switch.",
    "answer": "  (i) A --> NOT --+--> AND --+\n      B ----------+          +--> OR --> F (XOR)\n      A ----------+--> AND --+\n      B --> NOT --+\n  (ii) A,B' --> OR --+\n       A',B --> OR --+--> AND --> F (XNOR)",
    "steps": "Read the expression from inside to outside. First draw NOT gates for complemented inputs. Next draw one gate for each bracket or product. Finally connect those outputs to the last gate. For AB + A'C, when A=0, F=C; when A=1, F=B. For the two Summer 2025 expressions, the first is 1 when A and B differ; the second is 1 when they match. The final output is the OR of the two products or AND of the two sums respectively.",
    "question": "Draw the Circuit Diagram for the given Boolean Expressions:\n(i) F = A′B + AB′\n(ii) F = (A + B′)(A′ + B).",
    "marks": 7
  },
  {
    "p": 2,
    "title": "Q2(b)(i) Three-variable K-map",
    "simple": "A K-map is a puzzle grid. Put a 1 in every square where the lamp should turn on, then join neighboring 1s into the biggest possible rectangles.",
    "answer": " Given F = Σ(1, 2, 3, 6, 7).\n\n Place 1s at the listed minterms, X at don’t-care cells, and 0 elsewhere. Use Gray-code order\n and largest power-of-two groups; edges wrap around.\n   x / yz    00    01        11      10\n   0         0     1         1       1\n   1         0     0         1       1\n\n Minimized SOP: y OR (z AND NOT x)\n\n Groups (2,3,6,7)=y; (1,3)=x'z.",
    "steps": "Step 1: Write each minterm number in binary (e.g. 13=1101, so AB=11 and CD=01). Step 2: Put 1 in its square, and 0 in all other squares unless marked X. Step 3: Use Gray order 00, 01, 11, 10, not ordinary binary order. Step 4: Make groups of 1, 2, 4, 8 or 16 cells; opposite edges touch, diagonals do not. Step 5: In each group, keep only variables that never change; constant 0 becomes complemented and constant 1 stays normal. OR the resulting terms. Groups may overlap. X cells may be used only if helpful, and need not be covered. A group of four removes two variables; a group of two removes one.",
    "question": "What is Karnaugh Map? Simplify the given Boolean Functions by using 3-variable K-map:\n(i) F(x, y, z) = Σ(1, 2, 3, 6, 7).",
    "marks": "7 (shared with other subpart)"
  },
  {
    "p": 2,
    "title": "Q2(b)(ii) Three-variable K-map",
    "simple": "A K-map is a puzzle grid. Put a 1 in every square where the lamp should turn on, then join neighboring 1s into the biggest possible rectangles.",
    "answer": " Given F = Σ(3, 5, 6, 7).\n\n Place 1s at the listed minterms, X at don’t-care cells, and 0 elsewhere. Use Gray-code order\n and largest power-of-two groups; edges wrap around.\n   x / yz     00          01         11   10\n   0          0           0          1    0\n   1          0           1          1    1\n\n Minimized SOP: (x AND y) OR (x AND z) OR (y AND z)\n\n Groups (3,7)=yz; (5,7)=xz; (6,7)=xy.",
    "steps": "Step 1: Write each minterm number in binary (e.g. 13=1101, so AB=11 and CD=01). Step 2: Put 1 in its square, and 0 in all other squares unless marked X. Step 3: Use Gray order 00, 01, 11, 10, not ordinary binary order. Step 4: Make groups of 1, 2, 4, 8 or 16 cells; opposite edges touch, diagonals do not. Step 5: In each group, keep only variables that never change; constant 0 becomes complemented and constant 1 stays normal. OR the resulting terms. Groups may overlap. X cells may be used only if helpful, and need not be covered. A group of four removes two variables; a group of two removes one.",
    "question": "What is Karnaugh Map? Simplify the given Boolean Functions by using 3-variable K-map:\n(ii) F(x, y, z) = Σ(3, 5, 6, 7).",
    "marks": "7 (shared with other subpart)"
  },
  {
    "p": 2,
    "title": "Q2(b) OR (i) Four-variable K-map",
    "simple": "A K-map is a puzzle grid. Put a 1 in every square where the lamp should turn on, then join neighboring 1s into the biggest possible rectangles.",
    "answer": " Given F = Σ(4, 6, 7, 15).\n\n Place 1s at the listed minterms, X at don’t-care cells, and 0 elsewhere. Use Gray-code order\n and largest power-of-two groups; edges wrap around.\n   AB / CD          00         01    11        10\n   00               0          0     0         0\n   01               1          0     1         1\n   11               0          0     1         0\n   10               0          0     0         0\n\n Minimized SOP: (B AND C AND D) OR (B AND NOT A AND NOT D)\n\n Groups (4,6)=A'BD'; (7,15)=BCD.",
    "steps": "Step 1: Write each minterm number in binary (e.g. 13=1101, so AB=11 and CD=01). Step 2: Put 1 in its square, and 0 in all other squares unless marked X. Step 3: Use Gray order 00, 01, 11, 10, not ordinary binary order. Step 4: Make groups of 1, 2, 4, 8 or 16 cells; opposite edges touch, diagonals do not. Step 5: In each group, keep only variables that never change; constant 0 becomes complemented and constant 1 stays normal. OR the resulting terms. Groups may overlap. X cells may be used only if helpful, and need not be covered. A group of four removes two variables; a group of two removes one.",
    "question": "Define K-map. Simplify the given Boolean Functions by using 4-variable K-map:\n(i) F(A, B, C, D) = Σ(4, 6, 7, 15).",
    "marks": "7 (shared with other subpart)"
  },
  {
    "p": 2,
    "title": "Q2(b) OR (ii) Four-variable K-map",
    "simple": "A K-map is a puzzle grid. Put a 1 in every square where the lamp should turn on, then join neighboring 1s into the biggest possible rectangles.",
    "answer": " Given F = Σ(3, 7, 11, 13, 14, 15).\n\n Place 1s at the listed minterms, X at don’t-care cells, and 0 elsewhere. Use Gray-code order\n and largest power-of-two groups; edges wrap around.\n   AB / CD          00         01     11       10\n   00               0          0      1        0\n   01               0          0      1        0\n   11               0          1      1        1\n   10               0          0      1        0\n\n Minimized SOP: (C AND D) OR (A AND B AND C) OR (A AND B AND D)\n\n Groups (3,7,11,15), (13,15), (14,15).",
    "steps": "Step 1: Write each minterm number in binary (e.g. 13=1101, so AB=11 and CD=01). Step 2: Put 1 in its square, and 0 in all other squares unless marked X. Step 3: Use Gray order 00, 01, 11, 10, not ordinary binary order. Step 4: Make groups of 1, 2, 4, 8 or 16 cells; opposite edges touch, diagonals do not. Step 5: In each group, keep only variables that never change; constant 0 becomes complemented and constant 1 stays normal. OR the resulting terms. Groups may overlap. X cells may be used only if helpful, and need not be covered. A group of four removes two variables; a group of two removes one.",
    "question": "Define K-map. Simplify the given Boolean Functions by using 4-variable K-map:\n(ii) F(A, B, C, D) = Σ(3, 7, 11, 13, 14, 15).",
    "marks": "7 (shared with other subpart)"
  },
  {
    "p": 2,
    "title": "Q3(a) Classification of computer types",
    "simple": "Computers come in different sizes and types, just as vehicles range from bicycles to buses and trucks. Their design depends on the job.",
    "answer": " By data representation: analog computers process continuous quantities (analog measuring\n systems); digital computers process discrete binary data (PC); hybrid computers combine\n analog measurement and digital control (medical monitoring). By size/capability:\n microcomputer (desktop/laptop); workstation (engineering design); minicomputer (historical\n midrange multiuser system); mainframe (bank transaction processing); supercomputer\n (weather simulation). By purpose: general-purpose systems run many applications;\n special-purpose embedded systems perform dedicated tasks, e.g. washing machine controller.\n Servers provide services to clients; mobile systems prioritize portability.",
    "steps": "Analog systems represent continuously varying physical quantities, while digital systems represent discrete values in binary. Hybrid systems combine both, for example a medical system that measures analog signals and computes digital results. A microcomputer serves a person, a workstation handles technical tasks, a mainframe serves many concurrent transactions, and a supercomputer executes large scientific calculations. Minicomputers are a historical midrange category. Embedded systems are designed for a particular device; general-purpose computers run many programs.",
    "question": "Explain in detail classification of Computer Types with example.",
    "marks": 7
  },
  {
    "p": 2,
    "title": "Q3(b) Multiprocessor vs multicomputer",
    "simple": "Imagine several cooks sharing one kitchen versus several separate kitchens exchanging orders by telephone. The first is a multiprocessor; the second resembles a multicomputer.",
    "answer": " A multiprocessor contains two or more processors sharing main memory and I/O under a\n coordinated OS. Symmetric multiprocessing gives processors equal access; asymmetric\n multiprocessing assigns a master and subordinate processors. UMA has uniform memory\n latency; NUMA has local and remote memory with different latency. Benefits include parallel\n execution, throughput, resource sharing and improved availability; challenges include\n synchronization, cache coherence, contention and limited scaling. A multicomputer instead\n has separate memory and OS instances or nodes, communicates by messages over a network,\n scales independently, and has higher communication latency. Examples: multicore server\n versus a compute cluster.",
    "steps": "A multiprocessor shares an address space and usually runs one operating system. In SMP, processors have equal status; in AMP, a master may coordinate others. Shared memory makes communication convenient but requires synchronization and cache coherence. A multicomputer has independent nodes with local memory, so data must travel as messages. This makes scaling across many machines easier but adds network latency. Example: a dual-socket server versus a cluster of independent servers. Parallelism improves throughput only when the workload can be divided effectively.",
    "question": "Differentiate: Multiprocessors V/s. Multicomputer.",
    "marks": 7
  },
  {
    "p": 2,
    "title": "Q3(a) OR: Bus structures",
    "simple": "A bus is like a road between the CPU and memory. The address says which house to visit, the data is the parcel, and the control signal says whether to collect or deliver it.",
    "answer": " A bus is a shared set of communication lines connecting CPU, memory and I/O devices.\n Address bus carries the address of the selected memory or I/O location, normally from CPU; n\n address lines can address 2^n locations. Data bus carries instructions and data in both\n directions; width affects the amount transferred per operation. Control bus carries read, write,\n interrupt, clock, reset and acknowledgement signals. A single-bus organization is inexpensive\n but may suffer contention; multiple buses separate CPU-memory and I/O traffic and improve\n throughput. Bus arbitration selects one master at a time.\n  CPU <======== Data bus ========> Memory / I/O\n  CPU -------- Address bus ------> Memory / I/O\n  CPU <------- Control bus ------> Memory / I/O",
    "steps": "Example: CPU reads memory address 1000. It places 1000 on the address bus, asserts READ on the control bus, and receives the word on the data bus. During a write, the CPU instead supplies the data and asserts WRITE. With 16 address lines there are 65,536 possible addresses. A 32-bit data bus carries 4 bytes per full-width transfer. A shared bus is cheaper but devices must take turns; separate buses allow more concurrent transfers.",
    "question": "Explain Bus Structures of a Computer with its types in detail.",
    "marks": 7
  },
  {
    "p": 2,
    "title": "Q3(b) OR: Error detection codes",
    "simple": "Imagine sending a bag containing four apples with a note saying the count should be even. If one apple goes missing, the receiver knows something is wrong.",
    "answer": " Error detection codes add redundant bits so receivers can detect corruption. Even parity\n makes total number of 1s even: data 1011001 has four 1s, parity=0; if one bit changes, odd\n parity is detected. Odd parity makes total odd. Single parity detects any odd number of bit\n errors but misses even-number errors. Two-dimensional parity checks rows and columns and\n detects many multiple errors. Checksum adds fixed-size words using one’s-complement\n arithmetic; sender transmits complement of sum and receiver verifies. CRC divides data\n appended with zeros by a generator polynomial using XOR, appends remainder, and checks\n remainder at receiver. Example data 1101, generator 1011, remainder 001, transmitted\n 1101001. Hamming code uses parity positions 1,2,4,... to locate single-bit errors; extended\n Hamming adds overall parity for double-error detection. Detection enables retransmission and\n protects reliability.",
    "steps": "Parity adds a check bit. Example data 1011 has three ones; even parity adds 1, transmitting 10111. If received as 10011, there are three ones and an error is detected. Two flipped bits may escape single parity. A checksum adds words and sends a check value. CRC uses XOR division rather than ordinary subtraction; a nonzero receiver remainder indicates an error. Hamming codes use overlapping parity groups to identify a single incorrect bit. Error detection lets the system reject or retransmit corrupt data; correction requires extra information.",
    "question": "Explain in detail Error Detection Codes with example.",
    "marks": 7
  },
  {
    "p": 2,
    "title": "Q4(a) Arithmetic micro-operations",
    "simple": "A micro-operation is one small operation inside the CPU. Think of adding two numbers, increasing a counter by one or subtracting a value.",
    "answer": " Arithmetic micro-operations perform numerical operations on registers, usually through a\n parallel binary adder. R3 <- R1 + R2 (addition), R3 <- R1 + complement(R2) + 1 (subtraction),\n R1 <- R1 + 1 (increment), R1 <- R1 - 1 (decrement), R1 <- complement(R1)+1 (negation). For\n 4-bit A=0101 and B=0011: sum=1000, difference=0010, increment A=0110, decrement\n A=0100. Carry indicates unsigned overflow; signed overflow occurs when same-sign addition\n produces an opposite-sign result. A multiplexer and carry input select operations.",
    "steps": "Registers store fixed-width binary words. For A=0101 (5), B=0011 (3), add gives 1000 (8 unsigned), subtract gives 0010 (2), increment gives 0110 (6), decrement gives 0100 (4). Subtraction is performed by complementing B and adding one. A parallel adder processes the bits with carry connections, and multiplexers select the second input. Flags can record zero, carry, sign and overflow. Note that 1000 represents -8 in signed 4-bit two's complement, so signed 5+3 overflows even though unsigned addition is valid.",
    "question": "What is Arithmetic Micro operations? Explain it in detail.",
    "marks": 7
  },
  {
    "p": 2,
    "title": "Q4(b) Instruction formats",
    "simple": "An instruction is like a short sentence: a verb says what to do and the remaining words say what to do it with.",
    "answer": " An instruction format defines bit fields for opcode, operand/address and addressing mode.\n Three-address: ADD R1,R2,R3 means R1=R2+R3. Two-address: ADD R1,R2 means\n R1=R1+R2. One-address: ADD X means AC=AC+M[X]. Zero-address: ADD pops two stack\n operands and pushes sum. Fixed-length formats simplify decoding; variable length improves\n code density. Basic computer format: 16 bits, I at bit 15, opcode at bits 14-12, address at bits\n 11-0. I selects direct/indirect for memory reference.\n  15     14      12 11                      0\n  +---+------------+-------------------------+\n  | I |   Opcode   |       Address             |\n  +---+------------+-------------------------+",
    "steps": "Opcode is the operation code (ADD, LOAD, etc.); operand fields identify registers or memory; mode bits tell how to interpret addresses. To calculate C=A+B: three-address ADD C,A,B needs one instruction; two-address MOV C,A then ADD C,B preserves A; one-address LOAD A, ADD B, STORE C uses an accumulator; zero-address PUSH A, PUSH B, ADD, POP C uses a stack. A 12-bit address field can select 4096 words. More explicit operands generally need more instruction bits.",
    "question": "What is Instruction Formats? Explain Instruction Formats with example.",
    "marks": 7
  },
  {
    "p": 2,
    "title": "Q4(a) OR: Computer registers and common bus",
    "simple": "Registers are tiny storage boxes inside the CPU. A common bus is a shared corridor that carries a value from one box to another.",
    "answer": " Registers are high-speed CPU storage. AR holds memory address; PC next instruction address;\n DR memory data; AC arithmetic results; IR current instruction; TR temporary values;\n INPR/OUTR input/output bytes. In Mano basic computer AR and PC are 12 bits; DR, AC, IR, TR\n are 16 bits. A common bus uses multiplexers or tri-state drivers to select one source at a time.\n Select lines choose source, load signals select destination; clock triggers transfer. Example DR\n <- AC selects AC on bus and asserts DR load. AR PC DR AC IR TR Memory\n    |   |   |   |   |   |      |\n    +---+---+---+---+---+----+\n            [MUX / select]\n                  |\n            Common 16-bit bus\n                  |\n         Destination registers (LD)",
    "steps": "PC stores the next instruction address, IR the current instruction, AR the selected memory address, DR the memory data, AC the calculation result and TR temporary data. If R1=0101 and R2=0000, R2 <- R1 makes R2=0101 without erasing R1. Select the source on the bus, enable the destination load, then apply a clock edge. For a memory read, set AR=100, assert READ and load DR with M[100]. For a write, set AR=100, DR=25 and assert WRITE to store 25 at location 100. Only one bus source should drive a shared bus at a time.",
    "question": "Explain Computer Registers and Common Bus Systems with diagram.",
    "marks": 7
  },
  {
    "p": 2,
    "title": "Q4(b) OR: Addressing modes",
    "simple": "Imagine a teacher telling you where to find a book: directly giving it to you, naming a shelf, or giving you a note that points to another shelf. Each is a different addressing mode.",
    "answer": " Addressing mode specifies how an instruction obtains its operand. Immediate: MOV R1,#5\n uses literal 5. Direct: LOAD R1,[1000] uses memory[1000]. Indirect: if M[1000]=2000, operand\n is M[2000]. Register: ADD R1,R2 uses R2. Register indirect: LOAD R1,[R2] uses address held in\n R2. Indexed: EA=address+index (e.g. 1000+20=1020). Base displacement: EA=base\n register+offset. Relative: EA=PC+signed displacement, useful in branches.\n Auto-increment/decrement updates pointer after/before access. Implied: operand is implicit,\n e.g. complement accumulator. EA means effective address.",
    "steps": "Suppose R2=1000, M[1000]=2000, M[2000]=35 and PC=500. Immediate #5 gives 5 itself; direct [1000] gives 2000; indirect through [1000] gives 35; register R2 gives 1000; register indirect [R2] gives 2000. Indexed 1000+20 selects address 1020; base plus displacement R2+4 selects 1004; relative PC+20 selects 520. Auto-increment is useful when traversing arrays: read using the pointer, then advance it by the operand size. Effective address is the actual memory location used, not necessarily the operand value.",
    "question": "What is Addressing Modes? Explain Types of Addressing Modes with example.",
    "marks": 7
  },
  {
    "p": 2,
    "title": "Q5(a) ROM types",
    "simple": "ROM is like a printed instruction card that the computer can read even after being turned off and on again.",
    "answer": " ROM is nonvolatile memory used for firmware, boot code and fixed tables. Mask ROM is\n programmed during manufacture. PROM is programmable once by the user. EPROM can be\n erased with ultraviolet light and reprogrammed. EEPROM can be electrically erased and\n rewritten, often at byte/page granularity. Flash memory is a form of EEPROM erased in blocks,\n used in firmware and SSDs. ROM retains contents without power; writing is absent or slower\n and more restricted than ordinary RAM.",
    "steps": "When power starts, firmware initializes hardware and begins the boot process. Mask ROM is fixed during manufacturing; PROM can be programmed once; EPROM is erased by UV light before reprogramming; EEPROM can be erased electrically; flash is erased in blocks. These differences affect how easily firmware can be updated. Unlike working RAM, ordinary ROM is nonvolatile and not intended for frequent arbitrary writes. Uses include boot firmware, embedded controllers and fixed lookup tables.",
    "question": "What is ROM? Explain the types of Read Only Memory (ROM) in detail.",
    "marks": 7
  },
  {
    "p": 2,
    "title": "Q5(b) Cache mapping functions",
    "simple": "Imagine a small bookshelf with eight spaces. A rule decides which space each book from a huge library is allowed to occupy.",
    "answer": " Mapping determines where a main-memory block may be placed in cache. Direct mapping:\n line=block number mod number of lines; simple and fast but conflict misses. Fully associative:\n block can go into any cache line; all tags searched, expensive but fewer conflicts. Set\n associative: set=block number mod number of sets; block may occupy any way in selected\n set, balancing cost and conflict misses. Example 8 lines: block 13 maps to line 5 directly, any\n line associatively, or set 1 in a 2-way cache with 4 sets. Address fields: tag/index/offset\n (direct); tag/offset (fully associative); tag/set/offset (set associative).",
    "steps": "For direct mapping, blocks 5 and 13 both map to line 5 in an eight-line cache, so repeatedly using them can cause conflict misses. Fully associative mapping allows both blocks in any free lines but needs more tag comparisons. Two-way set associative divides eight lines into four sets of two; blocks 5 and 13 both map to set 1 but can occupy its two ways simultaneously. Offset selects a byte within a block, index or set selects its location, and tag identifies which memory block is present.",
    "question": "What is Mapping Function? What are the 3 techniques used by Mapping function? Explain it in detail.",
    "marks": 7
  },
  {
    "p": 2,
    "title": "Q5(a) OR: Magnetic disk read/write",
    "simple": "A hard disk resembles a record player: spinning disks hold information and a small moving head finds the correct place.",
    "answer": " A magnetic disk contains rotating platters coated with magnetic material. Tracks are\n concentric circles divided into sectors; tracks at same radius on different surfaces form a\n cylinder. Actuator moves head to the selected track (seek), waits for sector (rotational\n latency), then transfers data. Write head changes magnetic orientation using an electrical\n current; read head senses magnetic transitions (modern heads use magnetoresistance). Disk\n controller handles addressing, buffering and error correction. Access time includes seek,\n rotational delay and transfer time.",
    "steps": "Platters contain concentric tracks split into sectors. The actuator positions the head above the target track; rotation brings the desired sector under the head. During writing, the head changes magnetic orientation; reading detects magnetic changes and the controller decodes data. Access time is seek time + rotational latency + transfer time (plus controller overhead). For example 5 ms seek + 4 ms rotation + 1 ms transfer gives roughly 10 ms. SSDs do not use moving heads or rotating platters.",
    "question": "What is Magnetic disk? Explain Magnetic Disks Read and Write mechanism in detail.",
    "marks": 7
  },
  {
    "p": 2,
    "title": "Q5(b) OR: RAID levels",
    "simple": "Imagine keeping homework on several disks. You can split pages across disks for speed, make duplicate copies for safety, or store extra check information to recover a missing page.",
    "answer": " RAID combines disks to improve performance and/or fault tolerance. RAID 0 stripes data, no\n redundancy, usable capacity N*S, minimum 2 disks. RAID 1 mirrors data, typically 2 disks and\n capacity S. RAID 2 uses bit-level striping and Hamming-code redundancy (rare). RAID 3 uses\n byte-level striping and dedicated parity; RAID 4 uses block-level striping and dedicated parity.\n RAID 5 uses distributed single parity, minimum 3 disks, capacity\n\n (N-1)*S, survives one failure. RAID 6 uses dual distributed parity, minimum 4, capacity (N-2)*S,\n survives two failures. RAID 10 stripes mirrored pairs, minimum 4, capacity N*S/2; can survive\n multiple failures if not in the same mirror pair. S is smallest disk capacity. RAID is not a\n backup.",
    "steps": "Striping spreads blocks among drives; mirroring makes duplicate blocks; parity stores calculated recovery information. With four equal 1 TB drives: RAID 0 gives 4 TB and no redundancy; a four-drive RAID 10 gives 2 TB; RAID 5 gives 3 TB and survives one failed drive; RAID 6 gives 2 TB and survives two. A two-drive RAID 1 gives 1 TB. RAID 2, 3 and 4 are historical or uncommon. RAID improves availability, but accidental deletion, ransomware or fire can affect the entire array; keep independent backups.",
    "question": "What is RAID? Explain the Levels of RAID in detail.",
    "marks": 7
  },
  {
    "p": 3,
    "title": "Q1(a) Number conversions",
    "simple": "A number system is a way to count. Decimal has ten digits, binary has two, octal has eight and hexadecimal has sixteen (0-9, A-F). Each position is worth a power of the base.",
    "answer": " 1. (731)8 = 111 011 001 = (111011001)2.\n\n 2. 356=256+64+32+4 = (101100100)2.\n\n 3. (525)8 = 101 010 101 = 0001 0101 0101 = (155)16.\n\n 4. (1101.011)2 = 8+4+1+1/4+1/8 = (13.375)10.",
    "steps": "For base-to-decimal, multiply each digit by its positional weight and add. To convert a decimal integer to another base, repeatedly divide by the new base and read remainders from bottom to top. For fractions, repeatedly multiply by the base and read integer parts from top to bottom. One octal digit corresponds to 3 binary bits; one hexadecimal digit to 4 bits. Pad only at the outside ends of the binary groups. BCD encodes each decimal digit separately in four bits; Excess-3 first adds 3 to each digit. Binary addition works right to left with a carry, just like decimal addition.",
    "question": "Do as Directed:\n1. Convert Octal 731 to Binary.\n2. Convert Decimal 356 to Binary.\n3. Convert Octal 525 to Hexadecimal.\n4. Convert Binary 1101.011 to Decimal.",
    "marks": 7
  },
  {
    "p": 3,
    "title": "Q1(b) Universal gates",
    "simple": "A logic gate is a tiny decision maker. Imagine two switches A and B and a lamp F. A 1 means ON, and 0 means OFF.",
    "answer": " Logic gates implement Boolean functions on binary inputs. AND outputs 1 only if both inputs\n are 1; OR outputs 1 if any input is 1; NOT inverts one input. NAND and NOR complement AND\n and OR respectively. XOR outputs 1 for unequal inputs; XNOR outputs 1 for equal inputs.\n NAND and NOR are universal because each alone can implement any Boolean function.\n   A     B    AND      OR    NAND       NOR   XOR   XNOR\n   0     0    0        0     1          1     0     1\n   0     1    0        1     1          0     1     0\n   1     0    0        1     1          0     1     0\n   1     1    1        1     0          0     0     1\n   A     NOT A\n   0     1\n   1     0\n  A ---|AND |--- AB         A ---|OR |--- A+B\n  B ---|     |              B ---|    |\n  A ---|AND |o-- (AB)'      A ---|OR |o-- (A+B)'\n  B ---|     |              B ---|    |\n  A ---|XOR |--- A XOR B A ---|XOR |o-- XNOR\n  B ---|     |              B ---|    |\n  A ---|NOT |>o--- A'     (o = inversion bubble)\n\n NAND-only: NOT A=NAND(A,A); AND=NAND(T,T), T=NAND(A,B);\n OR=NAND(NAND(A,A),NAND(B,B)). NOR-only: NOT A=NOR(A,A); OR=NOR(T,T), T=NOR(A,B);\n AND=NOR(NOR(A,A),NOR(B,B)).\n  A,B --> [NAND] --> T --> [NAND T,T] --> AND\n  A --> [NAND A,A] --+\n                     +--> [NAND] --> OR\n  B --> [NAND B,B] --+",
    "steps": "AND: both switches must be ON. OR: at least one is ON. NOT: reverses the input. NAND: lamp is OFF only when both switches are ON. NOR: lamp is ON only when both are OFF. XOR: exactly one switch is ON. XNOR: the switches agree. Algebraic symbols are AB, A+B, A', (AB)', (A+B)', A'B+AB', and AB+A'B', respectively. A bubble on a gate output denotes inversion. NAND and NOR are universal because NOT, AND and OR can all be constructed from either type alone. For NAND-only OR, invert both inputs with tied-input NANDs, then NAND the results. This is De Morgan's law in hardware.",
    "question": "What are Universal Logic Gates? Explain their functionality with diagrams and truth tables.",
    "marks": 7
  },
  {
    "p": 3,
    "title": "Q2(a) Four-variable K-map",
    "simple": "A K-map is a puzzle grid. Put a 1 in every square where the lamp should turn on, then join neighboring 1s into the biggest possible rectangles.",
    "answer": " Given F = Σ(1, 2, 3, 5, 8, 10, 11, 12).\n\n Place 1s at the listed minterms, X at don’t-care cells, and 0 elsewhere. Use Gray-code order\n and largest power-of-two groups; edges wrap around.\n   AB / CD         00    01   11     10\n   00              0     1    1      1\n   01              0     1    0      0\n   11              1     0    0      0\n   10              1     0    1      1\n\n Minimized SOP: (C AND NOT B) OR (A AND NOT C AND NOT D) OR (D AND NOT A AND NOT C)\n\n Groups (2,3,10,11)=B'C; (1,5)=A'C'D; (8,12)=AC'D'.",
    "steps": "Step 1: Write each minterm number in binary (e.g. 13=1101, so AB=11 and CD=01). Step 2: Put 1 in its square, and 0 in all other squares unless marked X. Step 3: Use Gray order 00, 01, 11, 10, not ordinary binary order. Step 4: Make groups of 1, 2, 4, 8 or 16 cells; opposite edges touch, diagonals do not. Step 5: In each group, keep only variables that never change; constant 0 becomes complemented and constant 1 stays normal. OR the resulting terms. Groups may overlap. X cells may be used only if helpful, and need not be covered. A group of four removes two variables; a group of two removes one.",
    "question": "Using K-map simplify Boolean function F(A,B,C,D) = Σ(1,2,3,5,8,10,11,12).",
    "marks": 7
  },
  {
    "p": 3,
    "title": "Q2(b) De Morgan theorems",
    "simple": "Imagine reversing a yes/no rule. Not (both doors are open) means at least one door is closed. Not (either door is open) means both are closed.",
    "answer": " De Morgan's laws: (AB)'=A'+B'; (A+B)'=A'B'. The complement of a product equals the sum of\n complements and vice versa.\n   A    B   (AB)'    A'+B'    (A+B)'   A'B'\n   0    0   1        1        1        1\n   0    1   1        1        0        0\n   1    0   1        1        0        0\n   1    1   0        0        0        0\n\n The corresponding columns match for every input, proving both laws.",
    "steps": "To complement a whole expression, change every AND into OR and every OR into AND, complement each literal, and retain grouping. A double complement cancels. In a truth table, list all 2^n input combinations, compute the expression inside the brackets first, then invert it. Compute the right side independently. Matching columns prove equality for every possible input.",
    "question": "Derive De Morgan’s Theorems using a truth table.",
    "marks": 7
  },
  {
    "p": 3,
    "title": "Q2(b) OR: Boolean laws",
    "simple": "Like ordinary algebra, Boolean algebra has rules for moving and grouping terms without changing the answer. However, 1+1 means OR and gives 1, not 2.",
    "answer": " Commutative: A+B=B+A; AB=BA. Example 0+1=1+0=1. Associative: (A+B)+C=A+(B+C);\n (AB)C=A(BC). Example (1*0)*1=1*(0*1)=0. Distributive: A(B+C)=AB+AC; A+BC=(A+B)(A+C).\n Example A=1,B=0,C=1 gives 1(0+1)=1 and 1*0+1*1=1. These laws allow rearranging,\n grouping and factoring Boolean expressions without changing output.",
    "steps": "Commutative law permits swapping operands, associative law permits regrouping, and distributive law permits expanding or factoring. Example A(B+C)=AB+AC: if A=0 both sides are 0; if A=1 both sides reduce to B+C. The dual law A+BC=(A+B)(A+C) also holds. Identity A+0=A, A·1=A; complement A+A'=1, AA'=0; idempotent A+A=A and AA=A. Use these rules to simplify circuits and verify results.",
    "question": "Explain the Commutative, Associative, and Distributive Laws in Boolean Algebra with examples.",
    "marks": 7
  },
  {
    "p": 3,
    "title": "Q3(a) POS from truth table",
    "simple": "SOP is a list of ways to turn a lamp ON. POS is a list of conditions that must all be satisfied for the lamp to stay ON.",
    "answer": " Identify all rows where F=0. For each zero row form a maxterm: uncomplemented variable for\n input 0, complemented variable for input 1. AND all maxterms. Example:\n   A    B   F\n   0    0   0\n   0    1   1\n   1    0   1\n   1    1   0\n\n F=(A+B)(A'+B') = XOR. Each maxterm is zero only at its own row.\n  A,B --> OR --+\n  A',B' -> OR -+--> AND --> F",
    "steps": "A minterm is an AND term that is 1 for exactly one input row. Write a complemented variable for 0 and an ordinary variable for 1. A maxterm is an OR term that is 0 for exactly one row; write ordinary variables for 0 and complemented variables for 1. For XOR, rows 01 and 10 give SOP A'B+AB'; rows 00 and 11 give POS (A+B)(A'+B'). SOP uses an AND stage followed by OR; POS uses OR followed by AND. Canonical expressions include every variable in each term. To simplify SOP group ones; to simplify POS group zeros.",
    "question": "How is a Product of Sums (POS) expression derived from a truth table? Explain with an example and diagram.",
    "marks": 7
  },
  {
    "p": 3,
    "title": "Q3(b) Error detection codes",
    "simple": "Imagine sending a bag containing four apples with a note saying the count should be even. If one apple goes missing, the receiver knows something is wrong.",
    "answer": " Error detection codes add redundant bits so receivers can detect corruption. Even parity\n makes total number of 1s even: data 1011001 has four 1s, parity=0; if one bit changes, odd\n parity is detected. Odd parity makes total odd. Single parity detects any odd number of bit\n errors but misses even-number errors. Two-dimensional parity checks rows and columns and\n detects many multiple errors. Checksum adds fixed-size words using one’s-complement\n arithmetic; sender transmits complement of sum and receiver verifies. CRC divides data\n appended with zeros by a generator polynomial using XOR, appends remainder, and checks\n remainder at receiver. Example data 1101, generator 1011, remainder 001, transmitted\n 1101001. Hamming code uses parity positions 1,2,4,... to locate single-bit errors; extended\n Hamming adds overall parity for double-error detection. Detection enables retransmission and\n protects reliability.",
    "steps": "Parity adds a check bit. Example data 1011 has three ones; even parity adds 1, transmitting 10111. If received as 10011, there are three ones and an error is detected. Two flipped bits may escape single parity. A checksum adds words and sends a check value. CRC uses XOR division rather than ordinary subtraction; a nonzero receiver remainder indicates an error. Hamming codes use overlapping parity groups to identify a single incorrect bit. Error detection lets the system reject or retransmit corrupt data; correction requires extra information.",
    "question": "Why are error detection codes important in digital systems? Explain their types in detail.",
    "marks": 7
  },
  {
    "p": 3,
    "title": "Q3(a) OR: Bus structures",
    "simple": "A bus is like a road between the CPU and memory. The address says which house to visit, the data is the parcel, and the control signal says whether to collect or deliver it.",
    "answer": " A bus is a shared set of communication lines connecting CPU, memory and I/O devices.\n Address bus carries the address of the selected memory or I/O location, normally from CPU; n\n address lines can address 2^n locations. Data bus carries instructions and data in both\n directions; width affects the amount transferred per operation.\n\n Control bus carries read, write, interrupt, clock, reset and acknowledgement signals. A\n single-bus organization is inexpensive but may suffer contention; multiple buses separate\n CPU-memory and I/O traffic and improve throughput. Bus arbitration selects one master at a\n time.\n  CPU <======== Data bus ========> Memory / I/O\n  CPU -------- Address bus ------> Memory / I/O\n  CPU <------- Control bus ------> Memory / I/O",
    "steps": "Example: CPU reads memory address 1000. It places 1000 on the address bus, asserts READ on the control bus, and receives the word on the data bus. During a write, the CPU instead supplies the data and asserts WRITE. With 16 address lines there are 65,536 possible addresses. A 32-bit data bus carries 4 bytes per full-width transfer. A shared bus is cheaper but devices must take turns; separate buses allow more concurrent transfers.",
    "question": "Explain the concept of bus structures in computer systems. Describe the different types of buses and their functions.",
    "marks": 7
  },
  {
    "p": 3,
    "title": "Q3(b) OR: Multiprocessors",
    "simple": "Imagine several cooks sharing one kitchen versus several separate kitchens exchanging orders by telephone. The first is a multiprocessor; the second resembles a multicomputer.",
    "answer": " A multiprocessor contains two or more processors sharing main memory and I/O under a\n coordinated OS. Symmetric multiprocessing gives processors equal access; asymmetric\n multiprocessing assigns a master and subordinate processors. UMA has uniform memory\n latency; NUMA has local and remote memory with different latency. Benefits include parallel\n execution, throughput, resource sharing and improved availability; challenges include\n synchronization, cache coherence, contention and limited scaling. A multicomputer instead\n has separate memory and OS instances or nodes, communicates by messages over a network,\n scales independently, and has higher communication latency. Examples: multicore server\n versus a compute cluster.",
    "steps": "A multiprocessor shares an address space and usually runs one operating system. In SMP, processors have equal status; in AMP, a master may coordinate others. Shared memory makes communication convenient but requires synchronization and cache coherence. A multicomputer has independent nodes with local memory, so data must travel as messages. This makes scaling across many machines easier but adds network latency. Example: a dual-socket server versus a cluster of independent servers. Parallelism improves throughput only when the workload can be divided effectively.",
    "question": "What are multiprocessors? Explain in detail.",
    "marks": 7
  },
  {
    "p": 3,
    "title": "Q4(a) Arithmetic micro-operations",
    "simple": "A micro-operation is one small operation inside the CPU. Think of adding two numbers, increasing a counter by one or subtracting a value.",
    "answer": " Arithmetic micro-operations perform numerical operations on registers, usually through a\n parallel binary adder. R3 <- R1 + R2 (addition), R3 <- R1 + complement(R2) + 1 (subtraction),\n R1 <- R1 + 1 (increment), R1 <- R1 - 1 (decrement), R1 <- complement(R1)+1 (negation). For\n 4-bit A=0101 and B=0011: sum=1000, difference=0010, increment A=0110, decrement\n A=0100. Carry indicates unsigned overflow; signed overflow occurs when same-sign addition\n produces an opposite-sign result. A multiplexer and carry input select operations.",
    "steps": "Registers store fixed-width binary words. For A=0101 (5), B=0011 (3), add gives 1000 (8 unsigned), subtract gives 0010 (2), increment gives 0110 (6), decrement gives 0100 (4). Subtraction is performed by complementing B and adding one. A parallel adder processes the bits with carry connections, and multiplexers select the second input. Flags can record zero, carry, sign and overflow. Note that 1000 represents -8 in signed 4-bit two's complement, so signed 5+3 overflows even though unsigned addition is valid.",
    "question": "What are arithmetic micro-operations? Explain with examples.",
    "marks": 7
  },
  {
    "p": 3,
    "title": "Q4(b) Register transfer, bus and memory transfer",
    "simple": "Registers are tiny storage boxes inside the CPU. A common bus is a shared corridor that carries a value from one box to another.",
    "answer": " Register transfer language describes data movement: R2 <- R1 copies R1 into R2 on a clock\n edge. P: R2 <- R1 means transfer only when control P=1. Common bus selects one source\n with multiplexers and enables destination load. Memory read: AR <- address; DR <- M[AR].\n Memory write: AR <- address; M[AR] <- DR. Address lines select memory word, data lines\n carry data, and read/write signals control operation.\n  R1 ----+\n  R2 ----+--> MUX --> BUS --> R1/R2/DR (load)\n  DR ----+              |\n                        v\n  AR --> Address --> [Memory] <--> DR\n                     Read/Write",
    "steps": "PC stores the next instruction address, IR the current instruction, AR the selected memory address, DR the memory data, AC the calculation result and TR temporary data. If R1=0101 and R2=0000, R2 <- R1 makes R2=0101 without erasing R1. Select the source on the bus, enable the destination load, then apply a clock edge. For a memory read, set AR=100, assert READ and load DR with M[100]. For a write, set AR=100, DR=25 and assert WRITE to store 25 at location 100. Only one bus source should drive a shared bus at a time.",
    "question": "Explain Register Transfer Bus and memory transfers with diagram.",
    "marks": 7
  },
  {
    "p": 3,
    "title": "Q4(a) OR: Shift micro-operations",
    "simple": "Imagine four children sitting in a row. A shift moves everybody one seat left or right. A circular shift sends the child leaving one end to the other end.",
    "answer": " Shift micro-operations move bits within a register. Logical shift left inserts 0 at the right;\n logical right inserts 0 at the left. Example R=1011: shl R=0110, shr R=0101. Circular shift\n rotates the outgoing bit into the opposite end: cil R=0111, cir R=1101. Arithmetic right shift\n preserves the sign bit: 1010 becomes 1101 (-6 becomes -3 in 4-bit two’s complement).\n Arithmetic left shift is like logical left, but signed overflow must be checked. Shifts support\n multiplication/division by powers of two, serial transfer and bit manipulation.",
    "steps": "Logical shifts fill an empty position with 0. Arithmetic right shift copies the original sign bit, while arithmetic left shift needs an overflow check. For unsigned 0011 (3), left shift yields 0110 (6); right shift yields 0001 (1), discarding the remainder. Circular left and right preserve all original bits. Hardware can implement shifts with multiplexers or a barrel shifter. In register transfer language, R <- shl R means replace R with its left-shifted value. Arithmetic operations act on numerical values; logic operations act independently on bits.",
    "question": "What are shift micro-operations? Explain it in detail.",
    "marks": 7
  },
  {
    "p": 3,
    "title": "Q4(b) OR: Addressing modes",
    "simple": "Imagine a teacher telling you where to find a book: directly giving it to you, naming a shelf, or giving you a note that points to another shelf. Each is a different addressing mode.",
    "answer": " Addressing mode specifies how an instruction obtains its operand. Immediate: MOV R1,#5\n uses literal 5. Direct: LOAD R1,[1000] uses memory[1000]. Indirect: if M[1000]=2000, operand\n is M[2000]. Register: ADD R1,R2 uses R2. Register indirect: LOAD R1,[R2] uses address held in\n R2. Indexed: EA=address+index (e.g. 1000+20=1020). Base displacement: EA=base\n register+offset. Relative: EA=PC+signed displacement, useful in branches.\n Auto-increment/decrement updates pointer after/before access. Implied: operand is implicit,\n e.g. complement accumulator. EA means effective address.",
    "steps": "Suppose R2=1000, M[1000]=2000, M[2000]=35 and PC=500. Immediate #5 gives 5 itself; direct [1000] gives 2000; indirect through [1000] gives 35; register R2 gives 1000; register indirect [R2] gives 2000. Indexed 1000+20 selects address 1020; base plus displacement R2+4 selects 1004; relative PC+20 selects 520. Auto-increment is useful when traversing arrays: read using the pointer, then advance it by the operand size. Effective address is the actual memory location used, not necessarily the operand value.",
    "question": "What are addressing modes? Explain the different types of addressing modes.",
    "marks": 7
  },
  {
    "p": 3,
    "title": "Q5(a) Semiconductor RAM",
    "simple": "RAM is like a whiteboard where you work on homework. Turn off the computer and the work disappears. ROM is like a printed instruction book that stays after power is off.",
    "answer": " Semiconductor RAM is volatile read/write memory with random access to any location. SRAM\n uses bistable flip-flop cells (typically six transistors), retains data while powered without\n refresh, is fast and expensive, and is used in caches. DRAM uses a transistor and capacitor per\n bit, requires periodic refresh because charge leaks, is denser and cheaper, and is used as\n main memory. SDRAM synchronizes with clock; DDR transfers data on both clock edges. RAM\n characteristics include capacity, access time, bandwidth, volatility and cost per bit. Address\n decoder selects a word, read/write control selects operation and data lines transfer bits.",
    "steps": "A RAM chip has address pins, data pins and control signals. For a read, the decoder selects a location and the contents appear on data lines; a write stores new bits. SRAM uses a stable circuit per bit, making it fast but less dense. DRAM stores charge in a tiny capacitor, which must be refreshed regularly. A laptop usually uses DRAM for main memory and SRAM for CPU cache. Volatile means contents are lost when power is removed; random access means locations can be selected directly. Firmware is kept in nonvolatile memory, often flash.",
    "question": "What are semiconductor RAM memories? Explain their types and characteristics.",
    "marks": 7
  },
  {
    "p": 3,
    "title": "Q5(b) Cache memory",
    "simple": "Cache is like keeping your favorite textbook on the desk instead of walking to the library every time. It gives the CPU frequently used information quickly.",
    "answer": " Cache is small, fast memory between CPU and main memory. It stores copies of recently or\n nearby accessed blocks using temporal and spatial locality. CPU address is split into tag, index\n (where applicable) and offset. A matching valid tag gives a hit; a miss fetches a block from the\n next level, possibly replacing another block. L1 is smallest and fastest, L2 larger, L3 often\n shared. Write-through updates lower memory immediately; write-back updates it on\n dirty-block eviction. Replacement policies include LRU and FIFO. Hit ratio=hits/total accesses.\n Average memory access time=hit time+miss rate*miss penalty. Example: 2 ns hit, 5% misses,\n 80 ns penalty => 6 ns average.",
    "steps": "When the CPU requests an address, the cache checks whether the corresponding block is present and valid. A hit returns data quickly; a miss fetches the whole block from a lower memory level. Temporal locality means recently used items are likely to be reused; spatial locality means nearby addresses are likely to be used soon. If 95 of 100 accesses hit, the hit ratio is 95%. With a 2 ns hit time and 80 ns extra miss penalty, average time is 2 + 0.05×80 = 6 ns. Write-back reduces traffic but needs a dirty bit; write-through keeps lower memory updated immediately.",
    "question": "What are cache memories? Discuss their role and how they improve system performance.",
    "marks": 7
  },
  {
    "p": 3,
    "title": "Q5(a) OR: ROM",
    "simple": "ROM is like a printed instruction card that the computer can read even after being turned off and on again.",
    "answer": " ROM is nonvolatile memory used for firmware, boot code and fixed tables. Mask ROM is\n programmed during manufacture. PROM is programmable once by the user. EPROM can be\n erased with ultraviolet light and reprogrammed. EEPROM can be electrically erased and\n rewritten, often at byte/page granularity. Flash memory is a form of EEPROM erased in blocks,\n used in firmware and SSDs. ROM retains contents without power; writing is absent or slower\n and more restricted than ordinary RAM.",
    "steps": "When power starts, firmware initializes hardware and begins the boot process. Mask ROM is fixed during manufacturing; PROM can be programmed once; EPROM is erased by UV light before reprogramming; EEPROM can be erased electrically; flash is erased in blocks. These differences affect how easily firmware can be updated. Unlike working RAM, ordinary ROM is nonvolatile and not intended for frequent arbitrary writes. Uses include boot firmware, embedded controllers and fixed lookup tables.",
    "question": "What is a Read Only Memory? Explain its types and uses.",
    "marks": 7
  },
  {
    "p": 3,
    "title": "Q5(b) OR: RAID",
    "simple": "Imagine keeping homework on several disks. You can split pages across disks for speed, make duplicate copies for safety, or store extra check information to recover a missing page.",
    "answer": " RAID combines disks to improve performance and/or fault tolerance. RAID 0 stripes data, no\n redundancy, usable capacity N*S, minimum 2 disks. RAID 1 mirrors data, typically 2 disks and\n capacity S. RAID 2 uses bit-level striping and Hamming-code redundancy (rare). RAID 3 uses\n byte-level striping and dedicated parity; RAID 4 uses block-level striping and dedicated parity.\n RAID 5 uses distributed single parity, minimum 3 disks, capacity (N-1)*S, survives one failure.\n RAID 6 uses dual distributed parity, minimum 4, capacity (N-2)*S, survives two failures. RAID\n 10 stripes mirrored pairs, minimum 4, capacity N*S/2; can survive multiple failures if not in the\n same mirror pair. S is smallest disk capacity. RAID is not a backup.",
    "steps": "Striping spreads blocks among drives; mirroring makes duplicate blocks; parity stores calculated recovery information. With four equal 1 TB drives: RAID 0 gives 4 TB and no redundancy; a four-drive RAID 10 gives 2 TB; RAID 5 gives 3 TB and survives one failed drive; RAID 6 gives 2 TB and survives two. A two-drive RAID 1 gives 1 TB. RAID 2, 3 and 4 are historical or uncommon. RAID improves availability, but accidental deletion, ransomware or fire can affect the entire array; keep independent backups.",
    "question": "What is RAID? Explain the different levels of RAID.",
    "marks": 7
  },
  {
    "p": 4,
    "title": "Q1(a) Binary addition, subtraction and two’s complement",
    "simple": "Imagine reversing a yes/no rule. Not (both doors are open) means at least one door is closed. Not (either door is open) means both are closed.",
    "answer": " Addition rules: 0+0=0, 0+1=1, 1+0=1, 1+1=10 (carry 1). Example 1011+0110=10001.\n Subtraction rules: 0-0=0, 1-0=1, 1-1=0, 0-1=1 with borrow. Example 1011-0110=0101. Two’s\n complement represents negatives by inverting all bits and adding one. In 4 bits +5=0101,\n -5=1011. Example 7-5: 0111+1011=10010; discard carry gives 0010. An n-bit signed\n two’s-complement number ranges from -2^(n-1) to 2^(n-1)-1. The same adder can perform\n subtraction; signed overflow must be checked.",
    "steps": "To complement a whole expression, change every AND into OR and every OR into AND, complement each literal, and retain grouping. A double complement cancels. In a truth table, list all 2^n input combinations, compute the expression inside the brackets first, then invert it. Compute the right side independently. Matching columns prove equality for every possible input.",
    "question": "Explain binary addition and subtraction with examples. Show how 2’s complement helps represent negative numbers.",
    "marks": 7
  },
  {
    "p": 4,
    "title": "Q1(b) NAND and NOR universality; NAND-only implementation",
    "simple": "A logic gate is a tiny decision maker. Imagine two switches A and B and a lamp F. A 1 means ON, and 0 means OFF.",
    "answer": " Logic gates implement Boolean functions on binary inputs. AND outputs 1 only if both inputs\n are 1; OR outputs 1 if any input is 1; NOT inverts one input. NAND and NOR complement AND\n and OR respectively. XOR outputs 1 for unequal inputs; XNOR outputs 1 for equal inputs.\n NAND and NOR are universal because each alone can implement any Boolean function.\n   A   B   AND    OR    NAND     NOR   XOR     XNOR\n   0   0   0      0     1        1     0       1\n   0   1   0      1     1        0     1       0\n   1   0   0      1     1        0     1       0\n   1   1   1      1     0        0     0       1\n   A   NOT A\n   0   1\n   1   0\n  A ---|AND |--- AB       A ---|OR |--- A+B\n  B ---|     |            B ---|     |\n  A ---|AND |o-- (AB)'    A ---|OR |o-- (A+B)'\n  B ---|     |            B ---|     |\n  A ---|XOR |--- A XOR B A ---|XOR |o-- XNOR\n  B ---|     |            B ---|     |\n  A ---|NOT |>o--- A'   (o = inversion bubble)\n\n NAND-only: NOT A=NAND(A,A); AND=NAND(T,T), T=NAND(A,B);\n OR=NAND(NAND(A,A),NAND(B,B)). NOR-only: NOT A=NOR(A,A); OR=NOR(T,T), T=NOR(A,B);\n AND=NOR(NOR(A,A),NOR(B,B)).\n  A,B --> [NAND] --> T --> [NAND T,T] --> AND\n  A --> [NAND A,A] --+\n                     +--> [NAND] --> OR\n  B --> [NAND B,B] --+",
    "steps": "AND: both switches must be ON. OR: at least one is ON. NOT: reverses the input. NAND: lamp is OFF only when both switches are ON. NOR: lamp is ON only when both are OFF. XOR: exactly one switch is ON. XNOR: the switches agree. Algebraic symbols are AB, A+B, A', (AB)', (A+B)', A'B+AB', and AB+A'B', respectively. A bubble on a gate output denotes inversion. NAND and NOR are universal because NOT, AND and OR can all be constructed from either type alone. For NAND-only OR, invert both inputs with tied-input NANDs, then NAND the results. This is De Morgan's law in hardware.",
    "question": "Explain NAND and NOR as universal gates. Implement AND, OR, and NOT using NAND gates only.",
    "marks": 7
  },
  {
    "p": 4,
    "title": "Q2(a) Boolean simplification",
    "simple": "Simplifying a Boolean expression is like shortening a long instruction without changing what it tells you to do. Fewer gates generally mean a simpler circuit.",
    "answer": " F=A'B+AB'+A'B'=A'(B+B')+AB'=A'+AB'=(A'+A)(A'+B')=A'+B'=(AB)'. Therefore use one\n NAND gate.\n  A ---+\n       +--> NAND --> F\n  B ---+",
    "steps": "Use x+x'=1, x·1=x, x+xy=x, and x+ x'y=x+y. Factor common terms first, then remove complementary pairs. Check the result by substituting each binary input combination. In the three-variable example, z=0 always makes F=0; if z=1, F=1 whenever x=1 or y=0. In the two-variable example, the only zero output occurs at A=B=1, so one NAND replaces the original network.",
    "question": "Simplify the Boolean expression using Boolean laws: F = A′B + AB′ + A′B′.\nImplement the simplified circuit.",
    "marks": 7
  },
  {
    "p": 4,
    "title": "Q2(b) SOP versus POS",
    "simple": "SOP is a list of ways to turn a lamp ON. POS is a list of conditions that must all be satisfied for the lamp to stay ON.",
    "answer": " SOP is OR of AND terms, e.g. A'B+AB'. Canonical SOP uses minterms for F=1, each contains\n every variable. POS is AND of OR terms, e.g. (A+B)(A'+B'). Canonical POS uses maxterms for\n F=0. SOP is implemented using AND-OR or NAND-NAND; POS using OR-AND or NOR-NOR. Both\n expressions in the example implement XOR. K-map groups 1s for SOP and 0s for POS.",
    "steps": "A minterm is an AND term that is 1 for exactly one input row. Write a complemented variable for 0 and an ordinary variable for 1. A maxterm is an OR term that is 0 for exactly one row; write ordinary variables for 0 and complemented variables for 1. For XOR, rows 01 and 10 give SOP A'B+AB'; rows 00 and 11 give POS (A+B)(A'+B'). SOP uses an AND stage followed by OR; POS uses OR followed by AND. Canonical expressions include every variable in each term. To simplify SOP group ones; to simplify POS group zeros.",
    "question": "Differentiate between Sum of Products (SOP) and Product of Sums (POS) with examples.",
    "marks": 7
  },
  {
    "p": 4,
    "title": "Q2(b) OR: Don’t-care conditions",
    "simple": "A K-map is a puzzle grid. Put a 1 in every square where the lamp should turn on, then join neighboring 1s into the biggest possible rectangles.",
    "answer": " Illustrative example: F = Σ(1, 3), d = Σ(5, 7).\n\n Place 1s at the listed minterms, X at don’t-care cells, and 0 elsewhere. Use Gray-code order\n and largest power-of-two groups; edges wrap around.\n   x / yz    00    01    11   10\n   0         0     1     1    0\n   1         0     X     X    0\n\n Minimized SOP: z\n\n Don’t-care inputs are impossible or irrelevant, marked X. Treat X as 0 or 1 only when it helps\n simplify. Group (1,3,5,7) gives z instead of x'z. Unused X cells need not be grouped.",
    "steps": "Step 1: Write each minterm number in binary (e.g. 13=1101, so AB=11 and CD=01). Step 2: Put 1 in its square, and 0 in all other squares unless marked X. Step 3: Use Gray order 00, 01, 11, 10, not ordinary binary order. Step 4: Make groups of 1, 2, 4, 8 or 16 cells; opposite edges touch, diagonals do not. Step 5: In each group, keep only variables that never change; constant 0 becomes complemented and constant 1 stays normal. OR the resulting terms. Groups may overlap. X cells may be used only if helpful, and need not be covered. A group of four removes two variables; a group of two removes one.",
    "question": "Explain the concept of “Don’t Care” conditions in K-map and show their use in simplification with an example.",
    "marks": 7
  },
  {
    "p": 4,
    "title": "Q3(a) Functional block diagram",
    "simple": "Imagine a school student solving a sum. Eyes receive the question (input), brain thinks (CPU), notebook holds work (memory), and mouth gives the answer (output).",
    "answer": " A computer accepts data, processes it according to stored instructions, stores intermediate\n and final results, and produces output. Input unit converts data to machine-readable form.\n Memory stores programs and data. The CPU contains the control unit (CU), arithmetic logic\n unit (ALU) and registers. CU fetches and decodes instructions and generates control signals.\n ALU performs arithmetic and logical operations. Registers hold operands and intermediate\n results at high speed. Output unit presents results to users. Secondary storage retains data\n permanently.\n                   +-------------------+\n  Input ---------> | CPU: CU, ALU, Reg | --------> Output\n                   +---------+---------+\n                             |\n                      +------v------+\n                      | Main memory |\n                      +------+------+\n                             |\n                      Secondary storage",
    "steps": "Example: You type 5 + 3. The keyboard sends codes to memory. The control unit fetches the add instruction, the ALU calculates 8, a register temporarily holds 8, and the display shows it. The SSD saves the result if requested. The CU coordinates operations; it does not itself do the calculation. RAM and storage communicate with the CPU through buses.",
    "question": "Draw and explain the functional block diagram of a computer system, describing each unit’s function.",
    "marks": 7
  },
  {
    "p": 4,
    "title": "Q3(b) System and application software",
    "simple": "Hardware is the body of a computer. Software is the set of instructions telling the body what to do. System software runs the computer; application software helps you do your own work.",
    "answer": " Software is a collection of programs and associated data that directs hardware. System\n software manages hardware and provides a platform: operating systems (Windows/Linux),\n device drivers, compilers, utilities and firmware. Application software performs user tasks:\n word processing, browsers, accounting, database applications. System software operates\n close to hardware, often runs in background and provides services; applications use those\n services, are task-specific and launched as needed. Example: OS schedules CPU and manages\n files while a word processor edits documents. Both are necessary for useful computer\n operation.",
    "steps": "When you type a document, the application handles editing, while the operating system manages keyboard input, display, memory and file access. Device drivers translate OS requests for particular hardware. Compilers translate programs; utilities maintain the system. Examples of system software are Windows, Linux and printer drivers; examples of application software are Word, browsers and accounting programs. System software provides the platform on which applications operate.",
    "question": "Discuss the role of software in computer systems. Differentiate between system and application software.",
    "marks": 7
  },
  {
    "p": 4,
    "title": "Q3(a) OR: Error detection and parity",
    "simple": "Imagine sending a bag containing four apples with a note saying the count should be even. If one apple goes missing, the receiver knows something is wrong.",
    "answer": " Error detection codes add redundant bits so receivers can detect corruption. Even parity\n makes total number of 1s even: data 1011001 has four 1s, parity=0; if one bit changes, odd\n parity is detected. Odd parity makes total odd. Single parity detects any odd number of bit\n errors but misses even-number errors. Two-dimensional parity checks rows and columns and\n detects many multiple errors. Checksum adds fixed-size words using one’s-complement\n arithmetic; sender transmits complement of sum and receiver verifies. CRC divides data\n appended with zeros by a generator polynomial using XOR, appends remainder, and checks\n remainder at receiver. Example data 1101, generator 1011, remainder 001, transmitted\n 1101001. Hamming code uses parity positions 1,2,4,... to locate single-bit errors; extended\n Hamming adds overall parity for double-error detection. Detection enables retransmission and\n protects reliability.",
    "steps": "Parity adds a check bit. Example data 1011 has three ones; even parity adds 1, transmitting 10111. If received as 10011, there are three ones and an error is detected. Two flipped bits may escape single parity. A checksum adds words and sends a check value. CRC uses XOR division rather than ordinary subtraction; a nonzero receiver remainder indicates an error. Hamming codes use overlapping parity groups to identify a single incorrect bit. Error detection lets the system reject or retransmit corrupt data; correction requires extra information.",
    "question": "Explain error detection codes with an example of parity bit generation and checking.",
    "marks": 7
  },
  {
    "p": 4,
    "title": "Q3(b) OR: Performance metrics",
    "simple": "A fast computer is not just one with a big clock number. Think of a restaurant: response time is how quickly one customer gets food, and throughput is how many customers are served per hour.",
    "answer": " Response time is time to complete one task; throughput is tasks per unit time. CPU execution\n time=instruction count*CPI*clock cycle time=IC*CPI/clock rate. Example 1 billion instructions,\n CPI 2, 2 GHz => 1 second. Speedup=old time/new time. Clock frequency alone does not\n determine performance. Other measures: memory latency/bandwidth, cache hit ratio, disk\n IOPS, network throughput, utilization, energy per task and availability. Evaluate with\n representative workloads, repeat runs, control environment and compare elapsed time and\n resource use. Amdahl’s law: speedup=1/((1-p)+p/s), where p is improved fraction and s its\n speedup. Benchmarks must match actual usage.",
    "steps": "CPU time depends on instruction count, cycles per instruction and clock rate. For 500 million instructions, CPI=2 and clock=1 GHz, CPU time=1 second. If an improvement reduces a job from 10 seconds to 5 seconds, speedup is 2. Latency measures delay; bandwidth measures amount per second. Measure actual workloads and repeat tests. Amdahl's law shows why speeding up only a small part of a program cannot make the whole program infinitely fast.",
    "question": "Discuss performance metrics of computer systems. How is system performance evaluated?",
    "marks": 7
  },
  {
    "p": 4,
    "title": "Q4(a) Arithmetic, logic and shift micro-operations",
    "simple": "Imagine four children sitting in a row. A shift moves everybody one seat left or right. A circular shift sends the child leaving one end to the other end.",
    "answer": " Arithmetic micro-operations perform numerical operations on registers, usually through a\n parallel binary adder. R3 <- R1 + R2 (addition), R3 <- R1 + complement(R2) + 1 (subtraction),\n R1 <- R1 + 1 (increment), R1 <- R1 - 1 (decrement), R1 <- complement(R1)+1 (negation). For\n 4-bit A=0101 and B=0011: sum=1000, difference=0010, increment A=0110, decrement\n A=0100. Carry indicates unsigned overflow; signed overflow occurs when same-sign addition\n produces an opposite-sign result. A multiplexer and carry input select operations.\n\n Logic micro-operations act independently on corresponding register bits. For A=1010 and\n B=1100: R <- A AND B =1000 (masking); R <- A OR B =1110 (set bits); R <- A XOR B =0110\n (toggle or compare); R <- NOT A =0101 (complement). Selective clearing uses A AND NOT B.\n These operations are implemented by parallel logic gates and a multiplexer that selects the\n required function.\n\n Shift micro-operations move bits within a register. Logical shift left inserts 0 at the right;\n logical right inserts 0 at the left. Example R=1011: shl R=0110, shr R=0101. Circular shift\n rotates the outgoing bit into the opposite end: cil R=0111, cir R=1101. Arithmetic right shift\n preserves the sign bit: 1010 becomes 1101 (-6 becomes -3 in 4-bit two’s complement).\n Arithmetic left shift is like logical left, but signed overflow must be checked. Shifts support\n multiplication/division by powers of two, serial transfer and bit manipulation.",
    "steps": "Logical shifts fill an empty position with 0. Arithmetic right shift copies the original sign bit, while arithmetic left shift needs an overflow check. For unsigned 0011 (3), left shift yields 0110 (6); right shift yields 0001 (1), discarding the remainder. Circular left and right preserve all original bits. Hardware can implement shifts with multiplexers or a barrel shifter. In register transfer language, R <- shl R means replace R with its left-shifted value. Arithmetic operations act on numerical values; logic operations act independently on bits.",
    "question": "Describe arithmetic, logic, and shift micro operations with examples and symbolic notation.",
    "marks": 7
  },
  {
    "p": 4,
    "title": "Q4(b) Arithmetic Logic Shift Unit (ALSU)",
    "simple": "An ALSU is like a calculator with several buttons: add, subtract, AND, OR and shift. The control unit selects which button to use.",
    "answer": " ALSU combines arithmetic, logic and shift circuitry. Input registers A and B feed parallel\n arithmetic and logic circuits. Arithmetic uses full adders and input selection for addition,\n subtraction, increment and decrement. Logic circuit provides AND, OR, XOR and NOT.\n Multiplexer selects arithmetic or logic result; shifter selects no shift, left shift or right shift.\n Control lines specify operation and output is loaded into destination register. Flags indicate\n carry, zero, sign and overflow. Example A=0101,B=0011: ADD=1000; AND=0001; logical left\n of A=1010.\n  A,B --> [Arithmetic circuit] --+\n  A,B --> [Logic circuit] -------+--> MUX --> Shifter --> R\n                                     ^          ^\n                                Function     Shift control",
    "steps": "An arithmetic circuit uses adders and selectable operands. A logic circuit uses gates on corresponding bits. A multiplexer selects one of the arithmetic or logic outputs, and a shifter moves the selected bits left, right or not at all. The result is stored in a destination register. Control signals determine function and shift mode. Example A=0101 and B=0011: addition yields 1000, AND yields 0001, OR yields 0111. Shifting that OR result left gives 1110. Status flags report properties of the result.",
    "question": "Explain the design and operation of an Arithmetic Logic Shift Unit (ALSU).",
    "marks": 7
  },
  {
    "p": 4,
    "title": "Q4(a) OR: Addressing modes",
    "simple": "Imagine a teacher telling you where to find a book: directly giving it to you, naming a shelf, or giving you a note that points to another shelf. Each is a different addressing mode.",
    "answer": " Addressing mode specifies how an instruction obtains its operand. Immediate: MOV R1,#5\n uses literal 5. Direct: LOAD R1,[1000] uses memory[1000]. Indirect: if M[1000]=2000, operand\n is M[2000]. Register: ADD R1,R2 uses R2. Register indirect: LOAD R1,[R2] uses address held in\n R2. Indexed: EA=address+index (e.g. 1000+20=1020). Base displacement: EA=base\n register+offset. Relative: EA=PC+signed displacement, useful in branches.\n Auto-increment/decrement updates pointer after/before access. Implied: operand is implicit,\n e.g. complement accumulator. EA means effective address.",
    "steps": "Suppose R2=1000, M[1000]=2000, M[2000]=35 and PC=500. Immediate #5 gives 5 itself; direct [1000] gives 2000; indirect through [1000] gives 35; register R2 gives 1000; register indirect [R2] gives 2000. Indexed 1000+20 selects address 1020; base plus displacement R2+4 selects 1004; relative PC+20 selects 520. Auto-increment is useful when traversing arrays: read using the pointer, then advance it by the operand size. Effective address is the actual memory location used, not necessarily the operand value.",
    "question": "Describe different addressing modes with examples of each.",
    "marks": 7
  },
  {
    "p": 4,
    "title": "Q4(b) OR: Memory-reference instructions",
    "simple": "A memory-reference instruction tells the CPU to read or write a value from a particular memory location, or use an address to change the next step.",
    "answer": " In Mano basic computer, instruction is 16 bits: I bit, 3-bit opcode, 12-bit address. I=0 direct\n effective address; I=1 indirect effective address from memory. Fetch AR<-PC, IR<-M[AR],\n PC<-PC+1; decode opcode and AR<-IR(0..11); for indirect AR<-M[AR](0..11). Execute: AND\n (000): AC<-AC AND M[AR]; ADD (001): AC<-AC+M[AR], E<-carry; LDA (010): AC<-M[AR]; STA\n (011): M[AR]<-AC; BUN (100): PC<-AR; BSA (101): M[AR]<-PC, PC<-AR+1; ISZ (110):\n increment M[AR], skip next instruction if result zero. Then return to fetch.\n  15       14-12                 11-0\n  +---+----------+-------------------+\n  | I | Opcode |        Address       |\n  +---+----------+-------------------+",
    "steps": "In the basic computer model, the 16-bit instruction contains one indirect bit, three opcode bits and twelve address bits. Fetch and decode first; direct mode uses the given address, indirect mode reads a pointer from memory. Example LDA with address 100 and M[100]=25 loads AC=25. ADD address 101 with M[101]=5 changes AC to 30. STA address 102 stores 30. BUN changes PC; BSA saves return address before branching; ISZ increments a memory word and skips the next instruction if zero. These operations use AR, DR, AC and PC.",
    "question": "Explain the format and execution of memory-reference instructions.",
    "marks": 7
  },
  {
    "p": 4,
    "title": "Q5(a) Memory hierarchy",
    "simple": "Keep your pen in your hand, books on your desk, more books in a cupboard and old books in a warehouse. The closer an item is, the faster you can get it, but space is limited.",
    "answer": " Memory hierarchy balances speed, capacity and cost. Registers are fastest and smallest,\n followed by L1/L2/L3 cache, main memory (DRAM), secondary storage (SSD/HDD) and archival\n storage (tape). Moving downward increases capacity and access latency and reduces cost per\n bit. Upper levels keep frequently used data based on temporal and spatial locality; lower\n levels store large or persistent data. Virtual memory uses secondary storage to extend the\n apparent main memory capacity.\n                Registers            fastest / smallest\n               L1 L2 L3 cache\n              Main memory RAM\n             SSD / HDD storage\n            Tape / archival          slowest / largest",
    "steps": "Registers are inside the CPU and hold immediate operands. Cache stores copies of frequently accessed blocks; RAM holds running programs and data. SSD/HDD holds persistent files, and tape supports archives. Moving down the hierarchy normally increases capacity and access time while decreasing cost per bit. Locality makes this design effective: most accesses can be served by fast upper levels. Virtual memory uses address translation and may move pages between RAM and storage; storage is much slower than RAM.",
    "question": "Draw and explain the memory hierarchy of a computer system.",
    "marks": 7
  },
  {
    "p": 4,
    "title": "Q5(b) Cache memory and performance",
    "simple": "Cache is like keeping your favorite textbook on the desk instead of walking to the library every time. It gives the CPU frequently used information quickly.",
    "answer": " Cache is small, fast memory between CPU and main memory. It stores copies of recently or\n nearby accessed blocks using temporal and spatial locality. CPU address is split into tag, index\n (where applicable) and offset. A matching valid tag gives a hit; a miss fetches a block from the\n next level, possibly replacing another block. L1 is smallest and fastest, L2 larger, L3 often\n shared. Write-through updates lower memory immediately; write-back updates it on\n dirty-block eviction. Replacement policies include LRU and FIFO. Hit ratio=hits/total accesses.\n Average memory access time=hit time+miss rate*miss penalty. Example: 2 ns hit, 5% misses,\n 80 ns penalty => 6 ns average.",
    "steps": "When the CPU requests an address, the cache checks whether the corresponding block is present and valid. A hit returns data quickly; a miss fetches the whole block from a lower memory level. Temporal locality means recently used items are likely to be reused; spatial locality means nearby addresses are likely to be used soon. If 95 of 100 accesses hit, the hit ratio is 95%. With a 2 ns hit time and 80 ns extra miss penalty, average time is 2 + 0.05×80 = 6 ns. Write-back reduces traffic but needs a dirty bit; write-through keeps lower memory updated immediately.",
    "question": "Explain the working of cache memory and its role in improving system performance.",
    "marks": 7
  },
  {
    "p": 4,
    "title": "Q5(a) OR: RAM versus ROM",
    "simple": "RAM is like a whiteboard where you work on homework. Turn off the computer and the work disappears. ROM is like a printed instruction book that stays after power is off.",
    "answer": " Semiconductor RAM is volatile read/write memory with random access to any location. SRAM\n uses bistable flip-flop cells (typically six transistors), retains data while powered without\n refresh, is fast and expensive, and is used in caches. DRAM uses a transistor and capacitor per\n bit, requires periodic refresh because charge leaks, is denser and cheaper, and is used as\n main memory. SDRAM synchronizes with clock; DDR transfers data on both clock edges. RAM\n characteristics include capacity, access time, bandwidth, volatility and cost per bit. Address\n decoder selects a word, read/write control selects operation and data lines transfer bits.\n\n ROM is nonvolatile memory used for firmware, boot code and fixed tables. Mask ROM is\n programmed during manufacture. PROM is programmable once by the user. EPROM can be\n erased with ultraviolet light and reprogrammed. EEPROM can be electrically erased and\n rewritten, often at byte/page granularity. Flash memory is a form of EEPROM erased in blocks,\n used in firmware and SSDs. ROM retains contents without power; writing is absent or slower\n and more restricted than ordinary RAM.\n   Property      RAM                 ROM\n   Power off     Loses data          Retains data\n   Access        Read/write          Mostly read\n   Use           Working memory      Firmware/boot\n   Types         SRAM, DRAM          PROM, EPROM, EEPROM",
    "steps": "A RAM chip has address pins, data pins and control signals. For a read, the decoder selects a location and the contents appear on data lines; a write stores new bits. SRAM uses a stable circuit per bit, making it fast but less dense. DRAM stores charge in a tiny capacitor, which must be refreshed regularly. A laptop usually uses DRAM for main memory and SRAM for CPU cache. Volatile means contents are lost when power is removed; random access means locations can be selected directly. Firmware is kept in nonvolatile memory, often flash.",
    "question": "Compare and contrast RAM and ROM. Discuss their types and uses.",
    "marks": 7
  },
  {
    "p": 4,
    "title": "Q5(b) OR: RAID levels and advantages",
    "simple": "Imagine keeping homework on several disks. You can split pages across disks for speed, make duplicate copies for safety, or store extra check information to recover a missing page.",
    "answer": " RAID combines disks to improve performance and/or fault tolerance. RAID 0 stripes data, no\n redundancy, usable capacity N*S, minimum 2 disks. RAID 1 mirrors data, typically 2 disks and\n capacity S. RAID 2 uses bit-level striping and Hamming-code redundancy (rare). RAID 3 uses\n byte-level striping and dedicated parity; RAID 4 uses block-level striping and dedicated parity.\n RAID 5 uses distributed single parity, minimum 3 disks, capacity\n\n (N-1)*S, survives one failure. RAID 6 uses dual distributed parity, minimum 4, capacity (N-2)*S,\n survives two failures. RAID 10 stripes mirrored pairs, minimum 4, capacity N*S/2; can survive\n multiple failures if not in the same mirror pair. S is smallest disk capacity. RAID is not a\n backup.",
    "steps": "Striping spreads blocks among drives; mirroring makes duplicate blocks; parity stores calculated recovery information. With four equal 1 TB drives: RAID 0 gives 4 TB and no redundancy; a four-drive RAID 10 gives 2 TB; RAID 5 gives 3 TB and survives one failed drive; RAID 6 gives 2 TB and survives two. A two-drive RAID 1 gives 1 TB. RAID 2, 3 and 4 are historical or uncommon. RAID improves availability, but accidental deletion, ransomware or fire can affect the entire array; keep independent backups.",
    "question": "What is RAID? Explain various RAID levels and their advantages.",
    "marks": 7
  }
];
