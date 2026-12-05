// Problem 01
function multiplyValue(value: number, multiplier: number = 2): number {
  return value * multiplier;
}

// Problem 02
function processInput(input: string | number | boolean) {
  if (typeof input === "string") {
    return input.trim().toLowerCase();
  } else if (typeof input === "number") {
    return input * 10;
  } else if (typeof input === "boolean") {
    if (input === true) {
      return "Active";
    }
    return "Inactive";
  }
}

// Problem 03
function formatCoordinate(point: readonly [number, number, string]): string {
  return `Location: ${point[2]} (${point[0]}, ${point[1]})`;
}
