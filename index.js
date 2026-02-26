// Simple Git Practice Project
// This file demonstrates basic JavaScript concepts

console.log("Welcome to Git Practice!");

// Variables
const projectName = "git_practice1";
const version = "1.0.0";

// Function example
function greetUser(name) {
    return `Hello, ${name}! Welcome to ${projectName}`;
}

// Call the function
console.log(greetUser("Developer"));

// Array example
const commits = [
    "Initial commit",
    "Add main feature",
    "Fix bug",
    "Update documentation"
];

commits.forEach((commit, index) => {
    console.log(`Commit ${index + 1}: ${commit}`);
});

console.log("Git practice complete!");