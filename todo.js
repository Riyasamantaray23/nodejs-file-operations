const fs = require("fs");
const filePath = "./tasks";

function addTask (Task){
  fs.appendFileSync(filePath, Task+ '\n');
  console.log(`Task added: ${Task}`);
}

function listTasks(){
  const tasks = fs.readFileSync(filePath, 'utf-8').split("\n").filter(task => task !=='');
  console.log(tasks);

    if (tasks.length === 0) {
        console.log("No tasks found.");
    return;
    }

    console.log("Your Tasks:");
    tasks.forEach((task, index)=>{
        console.log(`${index + 1}. ${task}`);
    })
}

function removeTask(task){
    const tasks = fs.readFileSync(filePath, 'utf-8').split("\n").filter(task => task !=='');
    const updatedTasks = tasks.filter(fileTask => fileTask !== task);

    fs.writeFileSync(filePath, updatedTasks.join('\n'));
    console.log(`Task removed: ${task}`);
   
}

const command = process.argv[2];
const argument = process.argv[3];

if (command === "add") {
  addTask(argument);
} else if (command === "list") {
  listTasks();
} else if (command === "remove") {
  removeTask(argument);
} else {
  console.log("Command not found!");
}
