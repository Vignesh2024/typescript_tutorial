"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
async function FetchTodos() {
    try {
        const response = await fetch("https://jsonplaceholder.typicode.com/todos");
        if (!response.ok) {
            throw new Error(`Http Error:${response.status}`);
        }
        const todos = await response.json();
        return todos;
    }
    catch (error) {
        console.error("Error fetching todos:", error);
        throw error;
    }
}
async function main() {
    const todos = await FetchTodos();
    console.log(todos);
}
void main();
//# sourceMappingURL=index.js.map