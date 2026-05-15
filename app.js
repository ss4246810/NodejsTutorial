// const second=require('./second.js')
// console.log(second.name);
// console.log('"hello world"');
// numbers=[1,2,3,4,5];
// result=numbers.filter(num=>num%2===0);
// console.log(result);
// console.log(__dirname);
// const add=(a,b)=>{
//     return a+b;
// }
// console.log(add(5,3));

//for request and response
// const http=require('http');
// const server=http.createServer((req,res)=>{
//     // res.writeHead(200,{'Content-Type':'text/plain'});-
//     res.write("its me suresh shreestha hey babby ");
//     res.end('Hello World');
// }).listen(3000,()=>{
//     console.log('Server is running on port 3000');
// });
//for console color
var colors = require('colors');
 
console.log('hello'.green); // outputs green text
console.log('i like cake and pies'.underline.red) // outputs red underlined text
console.log('inverse the color'.inverse); // inverses the color
console.log('OMG Rainbows!'.rainbow); // rainbow
console.log('Run the trap'.trap); // Drops the bass
 