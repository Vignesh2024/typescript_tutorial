interface Todo {
  userId: number;
  id: number;
  title: string;
  completed: boolean;
}

async function FetchTodos(): Promise<Todo[]> {
  try {
    const response = await fetch("https://jsonplaceholder.typicode.com/todos");
    if (!response.ok) {
      throw new Error(`Http Error:${response.status}`);
    }
    const todos: Todo[] = await response.json();
    return todos;
  } catch (error) {
    console.error("Error fetching todos:", error);
    throw error;
  }
}
async function SingleTodo(id:number):Promise<Todo>{
    try {
        const response = await fetch(`https://jsonplaceholder.typicode.com/todos/${id}`);

        if(!response.ok){
            throw new Error(`Http Error${response.status}`);
        }
        return response.json();
    } catch (error) {
        console.error("Error fetching todo:",error);
        throw error;
    }

}
async function main() {
 // const todos = await FetchTodos();
  //console.log(todos);
  const todo = await SingleTodo(4);
  console.log("===============💥Todo💥===============");
  console.log("user-id:",todo.userId);
  console.log("title:",todo.title);
  console.log("task_id:",todo.id);
  console.log("completed:",todo.completed);

 
}
 let arr:number[]  = [1,2,3,4,5]
  for(const element of arr){
     console.log(element);
  }
let Post:{
   post_id:number;
   post_name:string;
   post_category:string;
}
Post = {
   post_id:101,
   post_name:"Java internal working",
   post_category:"Java"
}
console.log(Post);

//union type
type OrderStatus = "PENDING" |"PROCESSING"| "COMPLETED" | "CANCELLED";

let status:OrderStatus = "PENDING";

console.log(status);
enum PaymentStatus {
    PENDING = "PENDING",
    SUCCESS = "SUCCESS",
    FAILED = "FAILED"
}

let payment: PaymentStatus = PaymentStatus.SUCCESS;
console.log(payment);
type TicketStatus = "PENDING" | "PROCESSING" | "COMPLETED" | "CANCELLED";
type TicketAssign = "AGENT" | "DEVELOPER" | "SUPPORT ENGINEER" | "ADMIN";
type Ticket ={
   id:number;
   Ticket_name:string;
   Ticket_status:TicketStatus;
   Ticket_Assign:TicketAssign;
   Ticket_completed:boolean;
}
const t1:Ticket ={
    id:1001,
    Ticket_name:"Email notification properly not working issue resolve please",
    Ticket_status: "PENDING",
    Ticket_Assign:"DEVELOPER",
    Ticket_completed:true

}

console.log(t1);
void main();
