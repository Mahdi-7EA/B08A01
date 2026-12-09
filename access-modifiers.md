# Access Modifiers in TypeScript OOP: public, private, protected, and readonly.

## Introduction
Access modifiers define which class members you can access from outside the class and which you cannot. This system protects date and prevents unwanted access to class members. TypeScript has three main access modifiers: `public`, `private` and `protected`. It also has the `readonly` modifier.

## Detailed Explanation

### 1. Public

This is default access modifier. We can access its members from anywhere.

### 2. Private

Only the same class can access its members. From outside the class or from a child class, you cannot access its members.

### 3. Protected

The class itself and its child classes can access its members. But we cannot access them from outside the class.

### 4. Readonly

It means we can only set its value at declaration time or in the constructor. After that, we cannot change it.

``` ts
class BankAccount {
  readonly accountNo: string;
  private balance: number = 0;
  protected owner: string;
  public bankName = "City Bank";

  constructor(accountNo: string, owner: string) {
    this.accountNo = accountNo;
    this.owner = owner;
  }

  deposit(amount: number): void {
    this.balance += amount;
  }
}

class SavingsAccount extends BankAccount {
  showOwner(): string {
    return this.owner;

    // return this.balance; // Error
  }
}

const acc = new BankAccount("1001", "Rahim");

acc.deposit(500);

// acc.balance = 9999; // Error
// acc.accountNo = "2002"; // Error
```

Remember, TypeScript’s `private` modifier only works at compile time. Another thing is if we directly apply a modifier in a constructor parameter then we do not to have to declare that property separately. 

Example:

```ts
constructor(private balance: number) {}
```

## Conclusion
We should limit access to data to protect it from unwanted modification. So by default, start with `private` or `readonly` and use `protected` or `public` only when needed. 
