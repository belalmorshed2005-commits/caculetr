let monitor = document.getElementById("monitor") ;
const operators = document.querySelectorAll(".operatorbtn")
let equal = document.getElementById("btn equal")
let btns = document.querySelectorAll(".number") ;

let firstNumber = "" ;
let operator = "";
let secondNumber = "" ;
let isSecondNumber = false ;
btns.forEach(button=>{
    button.addEventListener("click",function(){
        if(! isSecondNumber){
     firstNumber += button.textContent ;
     monitor.textContent = firstNumber ;
     console.log(firstNumber) ;
     
     
     }
     else{
        secondNumber +=button.textContent;
        monitor.textContent =  firstNumber+operator+secondNumber ;
     console.log(secondNumber) ;
     
           }
    
    })
})
operators.forEach(operatorbtn=>{
    operatorbtn.addEventListener("click",function(){
        if(firstNumber!==""&&secondNumber!=="") {let tempResult =  calculartor(  parseFloat(firstNumber) , parseFloat(secondNumber) , operator  ) ; 
            firstNumber = parseFloat(tempResult) ;
            monitor.textContent =  firstNumber;
            secondNumber = "" ;

        }
         operator=operatorbtn.textContent.trim();
        monitor.textContent = firstNumber+operator ;
         isSecondNumber=true;
         console.log(operator) ;
         return operator ;
        
    })
})

equal.addEventListener("click", function(){
         let currentValue2 = parseFloat(secondNumber) ;
let currentValue = parseFloat(firstNumber) ;
if(isNaN(currentValue)|| isNaN(currentValue2)) {console.log(false)} ;
monitor.textContent = currentValue+ ""+operator+""+ currentValue2 + "=" +  calculartor( currentValue , currentValue2 , operator  ) ;
})

function calculartor( currentValue , currentValue2 , operator  ){
let result;
if(operator==="+") {  result =  currentValue+ currentValue2;} 
else if(operator==="-") { result =  currentValue- currentValue2}
else if(operator==="x") { result =  currentValue * currentValue2} 
else if(operator==="/") { result =  currentValue/ currentValue2}
return result ;
}
const btnC = document.getElementById("operatorbtnC") ;
btnC.addEventListener("click",function(){
    monitor.textContent = "" ;
     firstNumber = "" ;
 operator = "";
 secondNumber = "" ;

})
const btndel = document.getElementById("operatorbtnDel") ;
btndel.addEventListener("click",function(){
    if(monitor.textContent === firstNumber) {monitor.textContent = ""} ;
    if(monitor.textContent=== firstNumber+operator) {monitor.textContent = firstNumber} ;
    if(monitor.textContent === firstNumber+operator+secondNumber) {monitor.textContent= firstNumber+operator} ;
     firstNumber = "" ;
 operator = "";
 secondNumber = "" ;
    
})