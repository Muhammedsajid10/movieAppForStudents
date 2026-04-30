//object key:value

const a = 10

const person = {
    name: "neymer",
    place: "brazil",
    age: 32,
    club: ["san", "bar", "psg"],
    status: { goal: 300, pass: 400, assit: 333 }
}

//objectName.key
// console.log(person.status.assit);


const players = [
    { name: "messi", age: 37 },
    { name: "ronaldo", age: 41 }
]

players.map((data,index,array)=>{
    console.log(data);
    
})


