export function part1(input: string): number | string {
  const barcodes = input.trim().split("\n");
  let result = 0;
  barcodes.forEach((barcode) => {
    const res = calculateInstructions(barcode);
    result += res;
  });

  return result;
}

function calculateInstructions(barcode: string) {
  outerloop: for (let i = 0; i < barcode.length; i++) {
    let potentialInstruction = barcode.substring(0, i + 1);
    let instruction = "";
    while (instruction.length < barcode.length) {
      for (let j = 0; j < potentialInstruction.length && instruction.length < barcode.length; j++) {
        if (!instruction.length) {
          instruction += potentialInstruction[j];
        } else if (barcode[instruction.length] === "?") {
          instruction += potentialInstruction[j];
        } else if (potentialInstruction[j] === barcode[instruction.length]) {
          instruction += potentialInstruction[j];
        } else if (potentialInstruction[j] !== "?") {
          continue outerloop;
        } else {
          potentialInstruction =
            potentialInstruction.slice(0, j) +
            barcode[instruction.length] +
            potentialInstruction.slice(j + 1);
          const instructionLength = instruction.length;
          instruction = "";
          for (let k = 0; k < instructionLength + 1; k++) {
            instruction += potentialInstruction[k % potentialInstruction.length];
          }
        }
      }
    }

    return potentialInstruction.length;
  }
  return barcode.length;
}

export function part2(input: string): number | string {
  const barcode = input.trim().split("\n").join("");
  return calculateInstructions(barcode);
}
