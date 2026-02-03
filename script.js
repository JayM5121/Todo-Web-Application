let todoItemsContainer = document.getElementById('todoItemsContainer');
let addTodoButton = document.getElementById('addTodoButton');
let saveButton = document.getElementById('saveButton');


function getTodoListFromLocalStorage(){
  let stringifiedTodoList = localStorage.getItem("todoList");
  let parsedTodoList = JSON.parse(stringifiedTodoList);
   
  if(parsedTodoList === null){
    return [];
  }
  else{
    return parsedTodoList;
  }
}

let todoList = getTodoListFromLocalStorage();

let todoCount = todoList.length;

saveButton.onclick = function(){
    localStorage.setItem("todoList", JSON.stringify(todoList));
}

function ontodoStatusChange(checkboxId, labelId, todoId){
    let checkboxElement = document.getElementById(checkboxId);
    console.log(checkboxElement.checked);

    let labelElement = document.getElementById(labelId);
    labelElement.classList.toggle("checked");

    let todoIndex = todoList.findIndex(
      function(eachTodo){
        let eachTodoId = "todo" + eachTodo.uniqueNo;
        
        if(eachTodoId === todoId){
          return true;
        }else{
          return false;
        }
      }
    );

    let todoObject = todoList[todoIndex];
    if(checkboxElement.checked === true){
      todoObject.isChecked = true;
    }else{
      todoObject.isChecked = false;
    }
    
  }

function onDeleteItem(todoId){
    let todoElement = document.getElementById(todoId);
    todoItemsContainer.removeChild(todoElement);

    let deleteItemIndex = todoList.findIndex(
      function(eachTodo){
        let eachTodoId = "todo" + eachTodo.uniqueNo;
        if(eachTodoId === todoId){
          return true;
        }else{
          return false;
        }
      }
    );

    todoList.splice(deleteItemIndex,1);
    

}


function createAndAppendTodo(todo){
    
  
    let todoId = "todo" + todo.uniqueNo;
    let checkboxId = "checkbox" + todo.uniqueNo;
    let labelId = "label" + todo.uniqueNo;
    
    let todoElement = document.createElement("li");
    todoElement.classList.add("todo-items-container", "d-flex", "flex-row" , "align-items-center", "justify-content-between");
    todoElement.id = todoId;
    todoItemsContainer.appendChild(todoElement);

    let inputElement = document.createElement('input');
    inputElement.type = "checkbox";
    inputElement.id = checkboxId;
    inputElement.checked = todo.isChecked;
    inputElement.classList.add("checkbox-input")
    inputElement.onclick = function(){
      ontodoStatusChange(checkboxId, labelId,todoId);
    }
    todoElement.appendChild(inputElement);

    let labelContainer = document.createElement("div");
    labelContainer.classList.add("label-container", "d-flex", "flex-row");
    todoElement.appendChild(labelContainer);

    let labelElement = document.createElement("label");
    labelElement.setAttribute("for", checkboxId);
    if(todo.isChecked === true){
      labelElement.classList.add("checked");
    }
    labelElement.id = labelId;
    labelElement.classList.add("checkbox-label")
    labelElement.innerHTML = todo.text;
    labelContainer.appendChild(labelElement);

    let deleteIconContainer = document.createElement("div");
    deleteIconContainer.classList.add("delete-icon-container");
    labelContainer.appendChild(deleteIconContainer);

    let deleteIcon = document.createElement("i");
    deleteIcon.classList.add("fa-solid", "fa-trash-can", "delete-icon");
    deleteIcon.onclick = function(){
      onDeleteItem (todoId);
     
    }
    deleteIconContainer.appendChild(deleteIcon);
}

for(let todo of todoList){
  createAndAppendTodo(todo);
}

function addTodo(){
  let todoUserInput = document.getElementById("todoUserInput");
  let userInputValue = todoUserInput.value;
  if(userInputValue === ""){
    alert("Enter valid task");
    return;
  }

  todoCount += 1;
  let newTodo = {
    text : userInputValue,
    uniqueNo : todoCount,
    isChecked : false
  }
  todoList.push(newTodo);
  createAndAppendTodo(newTodo);
  todoUserInput.value = "";
}

addTodoButton.onclick = function(){
  addTodo()
}