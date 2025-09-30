





// function addTask(){
//     const taskInput=document.getElementById('taskInput');
//     const taskText= taskInput.value.trim();

//     if(taskText==''){
//         alert("write somethings on the input box........! ");
//         return;
//     }

//     const taskList = document.querySelector("#taskList");
//     const listItem=document.createElement("li");

//     const span= document.createElement("span");
//     span.textContent=taskText;
//     console.log(span);


//     const button=document.createElement('button');
//     button.innerHTML="completed";
//     button.onclick =() =>   {
//         console.log("good");
//     }
    
//     const remove = document.createElement('button');
//     remove.innerHTML="remove";
//     remove.onclick = () =>{
//         taskList.removeChild(listItem);
//     }
    
//     listItem.appendChild(span);
    
//     listItem.appendChild(button);
    
//     listItem.appendChild(remove);

//     taskList.appendChild(listItem);

//     tasklist.value =''

// }










































function addTask() {
    const taskInput = document.getElementById('taskInput');
    const taskText = taskInput.value.trim();

    if (taskText === '') {
        alert('Please enter a task');
        return;
    }

    const taskList = document.getElementById('taskList');
    const listItem = document.createElement('li');
     taskList.appendChild(listItem);
  

    const taskSpan = document.createElement('span');
    taskSpan.textContent = taskText;
    listItem.appendChild(taskSpan);



    const completeButton = document.createElement('button');
    completeButton.innerHTML = '✔'; // Green checkmark icon
    completeButton.onclick = () => {
     taskSpan.classList.toggle('completed');
    };

    listItem.appendChild(completeButton);

    const removeButton = document.createElement('button');
    removeButton.textContent = 'Remove ❌ ';
    removeButton.className = 'remove-btn';
    removeButton.onclick = () => {
        taskList.removeChild(listItem);
    };

    listItem.appendChild(removeButton);

   

    taskInput.value = ''; 
}