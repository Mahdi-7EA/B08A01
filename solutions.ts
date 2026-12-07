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

// Problem 04
function concatenateArrays<T>(...arrays: T[][]): T[] {
  const result: T[] = [];
  for (const arr of arrays) {
    result.push(...arr);
  }
  return result;
}

// Problem 05
interface Course {
  title: string;
  students: number;
  isPublished: boolean;
}

function getPopularCourses(course: Course[], minStudents: number): Course[] {
  let newArray: Course[] = [];
  for (let c of course) {
    if (c.students >= minStudents && c.isPublished === true) {
      newArray.push(c);
    }
  }
  return newArray;
}

// Problem 06
function pluckValues<T, K extends keyof T>(items: T[], key: K): T[K][] {
  return items.map((item) => item[key]);
}

// Problem 07
class Employee {
  protected name: string;
  private baseSalary: number;

  constructor(name: string, baseSalary: number) {
    this.name = name;
    this.baseSalary = baseSalary;
  }

  getDetails(): string {
    return `Employee: ${this.name}, Base Salary: ${this.baseSalary}`;
  }
}

class Manager extends Employee {
  private department: string;
  constructor(name: string, baseSalary: number, department: string) {
    super(name, baseSalary);
    this.department = department;
  }

  getRoleInfo(): string {
    return `Manager of ${this.department}: ${this.name}`;
  }
}

// Problem 08
async function validateAgeAsync(age: number): Promise<string> {
  if (age >= 18) {
    return new Promise((resolve) => {
      setTimeout(() => {
        resolve("Access Granted");
      }, 1000);
    });
  } else {
    throw new Error("Access Denied: Must be 18 or older");
  }
}
