# javascript-practice
# My JavaScript Learning Journey

My JavaScript learning journey – concepts, practice programs, notes, and mini projects.

## Topics Covered

### 1. Variables

#### Difference between `let` and `var`

1. **Redeclaration**
   - `let` does not allow redeclaring a variable in the same scope.
   - `var` allows redeclaring a variable.

   Example using `let`:
   ```js
   let c = 13;
   console.log(c);

   let c = "Supu"; // Error: Identifier 'c' has already been declared
   ```

   Example using `var`:
   ```js
   var c = 10;
   console.log(c);

   var c = "Prasu";
   console.log(c);
   ```

2. **Reassignment**
   - `let` allows reassignment.
   - `var` also allows reassignment.

3. **Const**
   - `const` is used when a variable should not be reassigned.
   - A `const` variable must be initialized when declared.

#### Summary

- `var`: Can be redeclared and reassigned.
- `let`: Cannot be redeclared in the same scope, but can be reassigned.
- `const`: Cannot be redeclared or reassigned in the same scope.

More JavaScript concepts and practice programs will be added as I continue learning.

- console.log(sum) inside the loop → prints every updated sum.
- console.log(sum) outside the loop → prints only the final sum.