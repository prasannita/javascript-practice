# javascript-practice
Difference between let & var keyword -->
1. we cannot re-declare let keyword whereas we can re-declare var keyword, i.e., 
let c = 13;
console.log (c);---> it will print 13 
let c = "Supu" ;
console.log (c) --> it will give error as "IDENTIFIER 'C' has already been declared" .
but with var above code will run without any error i.e.,
var c = 10;
console.log (c); --> it will print 10.
var c = "Prasu" ;
console.log (c); --> it will print Prasu .
2. re-assigning is allowed with let keyword.
3. Const--> use when there is no need to re-assign /' re-delare the input in whole programme , var--> can be redeclared /reassigned in programme, let--> only can be reassigned.
