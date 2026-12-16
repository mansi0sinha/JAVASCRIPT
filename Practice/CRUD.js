let arr=[{id:1,name:"Mansi"},
    {id:2,name:Priya}
]
function create(id,name){
    arr.push({id,name});
}

function read(id){
   var user= arr.find(u=>u.id==id);
 console.log(user);
}
function update(id,Newname){
    var user=arr.find(u=>u.id==id);
    if(user){
        user.name=Newname;
    }
  
}
function deleteId(id){
   arr=arr.filter(u=>u.id!=id)
}
create(4,"abc")
console.log(arr);
update(1,"sonu")
console.log(arr);
update(6)
console.log(arr);
deleteId(1)