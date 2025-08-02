import { Todo } from './../model/todo.type';
import { Component, inject,OnInit,signal } from '@angular/core';
import { Todos } from '../services/todos';
import { catchError } from 'rxjs';
import { TodoItem } from '../components/todo-item/todo-item';
import { FormsModule } from '@angular/forms';
import { FitlerTodoPipe } from '../pipes/fitler-todo-pipe';

@Component({
  selector: 'app-todos',
  imports: [TodoItem,FormsModule,FitlerTodoPipe],
  templateUrl: './todos.html',
  styleUrl: './todos.scss'
})
export class TodosComponent implements OnInit{
  todosService = inject(Todos)
  todoItems = signal<Array<Todo>> ([]);
  searchTerm = signal('');
  updateTodoItem(todoItem: Todo) {
      this.todoItems.update((todos)=>{
        return  todos.map((todo)=>{
            if(todo.id==todoItem.id){
              return{
                ...todo,
                completed: !todo.completed
              }
            }

            return todo
        })
      })
    }

  ngOnInit(): void {

    this.todosService.getTodosFromApi()
    .pipe(
      catchError((err) => {
        console.log(err)
        throw err
      })
    )
    .subscribe((todos)=>{
      this.todoItems.set(todos)
    })
    // console.log(this.todosService.todoItems)
    // this.todoItems.set(this.todosService.todoItems)
  }
}
