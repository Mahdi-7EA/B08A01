# Type Aliases VS Interfaces in TypeScript: When to Use Which

## Introduction

To create object, we use both `type` and `interface` in TypeScript. Although they look similar, they have some significant differences. Knowing about these differences help us decide which one we should use in our projects.

## Detailed Explanation

### 1. Declaration Merging

If two interfaces have the same name, TypeScript merges them by default. On the other hand, using the same name for two type aliases will give an error message.

``` ts
interface Student {
  name: string;
  age: number;
}

interface Student {
  id: number;
  section: string;
}
```

``` ts
type Employee = {
  name: string;
  email: string;
  position: string;
};

// Error: Duplicate identifier 'Employee'
type Employee = {
  salary: number;
};
```

### 2. Union & Tuple

We can use `type` to create unions, tuples, and primitive type aliases.

``` ts
type Status = "pending" | "success" | "failed";

type District = [string, string];
```

### 3. Method of Extend

To extend an interface, we use `extends`, and for a type, we use `&`. If property types do not match, an interface gives an error message, but `&` makes that property’s type `never`.

``` ts
interface Animal {
  name: string;
}

interface Dog extends Animal {
  breed: string;
}

type Cat = Animal & {
  color: string;
};
```
### When to choose which

**Interface:** When we want to create an object’s structure, class contracts, specially in public APIs or libraries or we want to allow declaration merging.

**type:** If we need union, tuple, function types, mapped types, or conditional type.

## Conclusion:

A General rule is to use `interface` for object and use `type` for things that interface cannot do.  Which one you chouse for full project follow the same rule.
