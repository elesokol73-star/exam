import './style.css'

const app = document.getElementById('app')

const form = document.createElement('form')
form.classList.add('form')

const h1_head = document.createElement('h1')
let totalpin = 0;
const h3 = document.createElement('h3')
h3.textContent = "𝖳𝗈𝗍𝖺𝗅 𝗍𝖺𝗌𝗄 𝗉𝗂𝗇:"
let h33 = document.createElement('h3')
h33.textContent = totalpin


h1_head.textContent = "𝖧𝖾𝗋𝖾 𝗎 𝖼𝖺𝗇 𝗉𝗂𝗇 𝖺𝗅𝗅 𝗎 𝗍𝖺𝗌𝗄 𝖺𝗇𝖽 𝖽𝗈𝗇𝗍 𝖿𝗈𝗋𝗀𝗈𝗍 𝗂𝗍"

const task = document.createElement('input')
task.placeholder = "𝓔𝓷𝓽𝓮𝓻 𝓽𝓪𝓼𝓴"

const button = document.createElement('button')
button.type = "button"
button.textContent = "𝖯𝗂𝗇 𝗍𝖺𝗌𝗄"



form.append(
  
  task,
  button,
  h3,
  h33
  
)


app.append(h1_head,form)

button.addEventListener('click',callBack);
button.addEventListener('click',addOne)


function taskPin(task){

  


  const card = document.createElement('div')
  card.classList.add('card')




  const h3 = document.createElement('h3')
  h3.textContent = task
  const editTask = document.createElement('button')


  editTask.textContent = "𝖤𝖽𝗂𝗍"
  editTask.type = "button"
  
  editTask.addEventListener('click',function () {
  
    let editedTaskName = prompt('Enter new task')
    h3.textContent = editedTaskName
    
    
  })
  editTask.classList.add('edit')

  const delTask = document.createElement('button')
  delTask.textContent = "𝖣𝖾𝗅𝖾𝗍𝖾"
  delTask.type = "button"
  delTask.classList.add('del')
  delTask.addEventListener('click',function(){

    removeOne()
    
    card.remove()
  })

  const compledTask = document.createElement('button')
  compledTask.textContent = "𝖢𝗈𝗆𝗉𝗅𝖾𝗍𝖾𝖽"
  compledTask.type = "button"
  compledTask.classList.add('compled')
  compledTask.addEventListener('click',function(){
    alert("Good job u compled task")
    compledTask.remove()
    editTask.remove()
  
    delTask.textContent = "𝚄𝚗𝚙𝚒𝚗"
  

  })



  


 const taskbutton = document.createElement('div')
 taskbutton.append(
  editTask,
  delTask,
  compledTask
 )

 taskbutton.classList.add('taskbutton')





  

  card.append(h3,taskbutton,
  )
  return card


}

function callBack(){

  const taskInfo = task.value

  app.append(taskPin(taskInfo))


}

function totaltask(){


}

function addOne(){
  totalpin++
  h33.textContent = totalpin
  


}

function removeOne(){
  totalpin--
  h33.textContent = totalpin
  


}






