function updateCount() {
    let task = document.getElementById("taskList");

    let total = task.children.length;
    let completed = document.querySelectorAll(".task-item input:checked").length;
    let pending = total - completed;

    document.getElementById("totalCount").innerText = total;
    document.getElementById("completedCount").innerText = completed;
    document.getElementById("pendingCount").innerText = pending;
}

let form=document.getElementById("taskForm")
form.addEventListener("submit",function(event){
    event.preventDefault();//page reload aavnnath ozhivakaan
    let value=document.getElementById("taskInput").value;
    if(value.trim()===""){
        alert("Sorry..there is no data")
    }
    else{
       let task=document.getElementById("taskList");
       let div=document.createElement("div");//create div by using js
       div.className="task-item"; //Assign css class
       let checkbox=document.createElement("input")
       checkbox.type = "checkbox";
       let para=document.createElement("p");
       let button=document.createElement("button");
       button.type = "button";//Performs an action without submitting the form(ith enthina kodthenn vechaal default aayit button type submit aayrikum appam form submit aavum button type button kodthaal aa action avide perform cheyyum.)
       button.className="btn";
       button.innerText="Delete";
       para.innerText=value;
      //(to add content)existing html element puthiya create cheytha values add cheyaan.
      div.appendChild(checkbox)
       div.appendChild(para);
       div.appendChild(button);
       task.appendChild(div);
       updateCount();
       button.addEventListener("click",function(){
        div.remove()
       });
        checkbox.addEventListener("change",function(){
            if(checkbox.checked){
            para.style.textDecoration = "line-through";
            }
            else{
            para.style.textDecoration = "none";}
            updateCount()
        })
       
       

    }
    document.getElementById("taskInput").value = "";
})