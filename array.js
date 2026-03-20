myStudent1 = {
    name:"fatima",
   age:"20",
   skills:"badminton",
   intro: function(){
    console.log(`
        Details about student:
        ========================
        The name of student is ${myStudent1.name}./n
        The age of student is ${myStudent1.age}./n
        The skills of student is ${myStudent1.skills}./n
`)
   }
}
myStudent1.intro()