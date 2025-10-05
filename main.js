function results(){
return new Promise((resolve, reject) =>{
 setTimeout(() =>{
const success = true;
if (success){
resolve({name: "hamdi", id: "12b"})
   }
 else{
reject("this person failed");
 }
}, 2000)
})
}
results()
.then(passed => console.log("person data :", passed))
.catch((fail) => console.log(fail));


