//how to work with objects using object.keys,values,entries
//object are collection of key value pairs
const myObject={
    a: 'gaurav',
    b: 1,
    c: false,
};

console.log(myObject.a)//it will give value of a
//use object keys toget values of each keys in object
Object.keys(myObject).forEach((i)=>{
    console.log(myObject[i])
})
//other shortcut method
//object values
let value=Object.values(myObject)
console.log(value);

//object entries
//it craete each key value pair to array
let entries=Object.entries(myObject);
console.log(entries);