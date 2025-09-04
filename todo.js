let emptyArray = [];

while (true) {
  let task = prompt("Enter task: ");
  
  if (!task) {
    console.log("Empty");
    break;
  }

  emptyArray.push(task);

  console.log("New Task Added: " + task);
}

// After loop ends, show all tasks
console.log("You Have to do Below tasks:");
for (let [index, value] of emptyArray.entries()) {
  console.log(`${index + 1}. ${value}`);
}
// Ask which task to remove
let removeIndex = prompt("Enter the task number to remove:");

// Convert to number and adjust for 0-based index
removeIndex = Number(removeIndex) - 1;

// Check if valid
if (removeIndex >= 0 && removeIndex < emptyArray.length) {
  emptyArray.splice(removeIndex, 1);
  console.log("Task removed!");
} else {
  console.log("Invalid index!");
}

// Show updated tasks
console.log("Updated task list:");
for (let [index, value] of emptyArray.entries()) {
  console.log(`${index + 1}. ${value}`);
}