document.getElementById("heading").innerHTML = "DOM is awesome"
let p=document.getElementById("paragraph");
p.innerHTML="DOM is easy to learn";
function addRow(){
    let table = document.getElementById("table");
    let newRow = table.insertRow();

    let cell1 = newRow.insertCell(0);
    let cell2 = newRow.insertCell(1);
    let  cell3 = newRow.insertCell(2);

cell1.innerHTML = "4";
cell2.innerHTML = "lohi";
cell3.innerHTML = "18";
}

addRow();

console.log(Document);
