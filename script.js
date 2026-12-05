// function addTask() {
//     let taskInput = document.getElementById('taskinput')
//     let taskList = document.getElementById('tasklist')

//     let task = taskInput.value

//     if (task=='') {
//         alert('Please enter the list')
//         return
//     }

//     let li = document.createElement("li")
//     li.innerHTML = `
//         <div class="flex justify-space-around">
//     <img style="height: 50px; width: 50px;"
//         src="https://images.template.net/402847/Blue-Check-Icon-edit-online.png" >
//     <span class="w-75 px-3 py-2.5 bg-blue-100">${task}</span>
//     <button type="button" class="" onclick="editTask(this)">
//         <img style="height: 30px; width:30px;"
//          src="https://cdn-icons-png.flaticon.com/512/5935/5935145.png" alt="">
//     </button>
//     <button type="button" class="" onclick="deleteTask(this)">
//         <img style="height: 30px; width: 30px;"
//          src="https://cdn-icons-png.flaticon.com/512/6543/6543488.png" alt="">
//     </button>
    
//     </div>
    
//     `
//     taskList.appendChild(li)
//     taskInput.value=""


// }

// function editTask(button) {
//     let li = button.parentNode;
//     console.log(li);
    
//     let span = li.querySelector("span")
//     console.log(span);

//     let currentText = span.textContent
//     let newText = prompt('Enter task',currentText)

//     if (newText!= currentText && newText!='') {
//         span.textContent=newText
//     }
    
// }

// function deleteTask(button) {
//     let li = button.parentNode
//     console.log(li);
//     li.remove()
// }













function addTask() {
    let taskInput = document.getElementById('taskinput')
    let taskList = document.getElementById('tasklist')

    let task = taskInput.value
    if (task == "") {
        alert("Please fill the form")
    }

    let li = document.createElement("li")
    li.innerHTML = `

    <div class="flex justify-space-around">
    <img style="height: 50px; width: 50px;"
        src="https://images.template.net/402847/Blue-Check-Icon-edit-online.png" >
    <span class="w-75 px-3 py-2.5 bg-blue-100">${task}</span>
    <button type="button" class="" onclick="editTask(this)">
        <img style="height: 30px; width:30px;"
         src="https://cdn-icons-png.flaticon.com/512/5935/5935145.png" alt="">
    </button>
    <button type="button" class="" onclick="deleteTask(this)">
        <img style="height: 30px; width: 30px;"
         src="https://cdn-icons-png.flaticon.com/512/6543/6543488.png" alt="">
    </button>
    
    </div>
    
    `
    taskList.appendChild(li)
    taskInput.value=" "
}

function editTask(button) 
{
    let li = button.parentNode;
    console.log(li);
    
    let span = li.querySelector("span")
    console.log(span);
    

    let currentText = span.textContent
    let newText = prompt('Enter task',currentText)

    if (newText!=currentText && newText!="") {
        span.textContent=newText
    }

}

function deleteTask(button) {
    let li = button.parentNode
    li.remove()
}