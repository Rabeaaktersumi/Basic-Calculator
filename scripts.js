function calculate(operator){
let a = Number(document.getElementById("num1").value9);
let b = Number(document.getElementById("num2").value);
console.log("num1",a);
console.log("num2",b);
let result;

switch(operator){
    case "+":
        result= a+b;
        break;
    case "-":
        result= a-b;
        break;
    case "*":
        result= a*b;
        break;
    case "/":
        result= a/b;
        break;
    default:
        result= "Invalid operator";
}
document.getElementById("result").value= result;
}