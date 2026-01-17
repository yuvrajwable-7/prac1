let input=document.getElementById("input");
let btn=document.getElementById("btn");
let list=document.getElementById("list");


let todos=[];

btn.addEventListener("click",function(){
    let val=input.value;
    if(val===""){
        return;
    }
    todos.push({
        text:val,
        completed:false
    });
    console.log(todos);

    rendorTodos();
    input.value="";
});



function rendorTodos(){
    list.innerHTML="";
    todos.forEach(function(todo,index){
        let li=document.createElement("li");
        li.textContent=todo.text;

        if(todo.completed){
            li.style.textDecoration="line-through";
        }



        let completeBtn=document.createElement("button");
        completeBtn.textContent="✔️";
        completeBtn.dataset.action="complete";
        completeBtn.dataset.index=index;



        let deleteBtn=document.createElement("button");
        deleteBtn.textContent="❌";
        deleteBtn.dataset.action="delete";
        deleteBtn.dataset.index=index;


        li.appendChild(completeBtn);
        li.appendChild(deleteBtn);
        list.appendChild(li);
        list.appendChild(li);
    
    });
}


list.addEventListener("dblclick",function(e){
     let action=e.target.dataset.action;
     let index=e.target.dataset.index;
    

    if(action==="delete"){
        todos.splice(index,1);
    }
    if(action==="complete"){
        todos[index].completed=!todos[index].completed;
    }
    rendorTodos();
})