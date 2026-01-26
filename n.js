const user={
    username:"madhav",
    age:20,
    product:"ps",
    welcome:function(){
        console.log(this)
        console.log(this.age)}
}
// user.welcome()

// console.log(user.username)
// // console.log(this)
// user.username="mani"

// console.log(user.username)
// user.welcome()

// function chai(){
//     let username="maddy"
//     console.log(this)
// // }
// // chai()
// const chai=(ele)=>{return ele*2}//explicit return
// //implicit return when no braces are used value is returned to caller automatically
// const chaii=(ele)=>ele*2
// console.log(chai(2))
// console.log(chaii(2))
// //to return an object wrap with paranthesis
// const obj=()=>({username:"madhav"})

// console.log(obj().username)//calling function to get the object 

//Array : its is a collection of elements of either same or differnt data types , resizeable
const myArr=[0,1,2,3,5,"mani",{user:"maddy"}]
console.log(myArr[6].user)
//Array Methods 

myArr.push("seventh element is a string ")

console.log(myArr[7])
//to remove the last element 
console.log(`popped : ${myArr.pop()}\n`)
console.log(myArr)

//unshift is to insert at the front and rest of the existing elements are moved by one index towards right
 myArr.unshift(0)

//shift is used to remove and move elements to left by one index
myArr.shift()
console.log(myArr)

//myArr.includes()returns true if the element belongs to the array
console.log(myArr.includes(1))

//myArr.indexOf() returns index of a particular if it belongs to an array else retrurns -1 (doesnt exist)
console.log(myArr.indexOf(0))

//myArr.join() binds and converts to string separated by comma
const newArr=myArr.join()
console.log(newArr)

//slice returns a section of an array
console.log(myArr.slice(0,3))

//splice returns a section of an array , while removing that part from the original array
console.log(myArr.splice(0,3))
console.log(myArr)
// // //Array loops
// const num=[]
// for(let i=0;i<15;i++){
//     num.push(i)
// }
// console.log(num)
// console.log("array elements incremented by 1 : \n")
// const n=num.map((ele)=>ele+1)
// const mul=num.filter((ele)=>ele%2==0)
// console.log(n)
// console.log("Even array elements :\n")
// console.log(mul)
// console.log("Array elements multiplied by 2 :\n")
// // const mult=num.reduce((acc,val)=>)