let frm = document.getElementById("frm")
let i1 = document.getElementById("i1").value
let i2 = document.getElementById("i2").value
let btn = document.getElementById("btn")
let tbody = document.getElementById("tbody")
//dataset
let data = [
    { name: "raj",age: 13},
    { name: "priya",age: 23},
]
//(R)READ
function readdata(){
tbody.innerHTML="" //off duplicate data
data.map((e,i) =>{
    let tr = document.createElement("tr")
    tr.innerHTML = `
    <td>${i+1}</td>
    <td>${e.name}</td>
    <td>${e.age}</td>
    <td><button onclick="editdata(${i})">Edit</button></td>
    <td><button onclick="deletedata(${i})">Delete</button></td>
    `
    tbody.append(tr)

})
}
readdata()
//(c)ADD //submit function addevenlistener
let editIndex = null
frm.addEventListener("submit",(e)=>{
    e.preventDefault()//off auto refresh
    let i1=document.getElementById("i1").value
    let i2=document.getElementById("i2").value
    let obj={name:i1,age:i2}
    if (editIndex == null)//insert
    {
        data.push(obj);
    }
    else{ //update
        data[editIndex] = obj //data[2]=obj
        editIndex = null
        document.getElementById("btn").innerHTML = "Save"
        document.getElementById("hd").innerHTML = "CRUD OPEARATION"
    }
    readdata()
    frm.reset()
})
//(D)DELETE
function deletedata(i){
    if(window.confirm("Are you sure?")){
        data.splice(i,1) //i=index number 1=how many element
        readdata()
        frm.reset()
console.log(i);

    }
}
//(U)edit
//step2
function editdata(i) {
    document.getElementById("i1").value = (data[i].name)
    document.getElementById("i2").value = (data[i].age)
    document.getElementById("btn").innerHTML="Update"
    document.getElementById("hd").innerHTML="Update Form"
    editIndex = i 

}

