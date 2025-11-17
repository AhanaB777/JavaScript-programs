let streetName= "Shaktigarh";
let city="Siliguri";

let fullAddress=streetName+","+city;
console.log(fullAddress);

fullAddress += '(concating using += operator)';
console.log(fullAddress);

str="(concating using concat function) " ;
let result= fullAddress.concat(str);
console.log(result) 
