import { Component, signal } from '@angular/core';

@Component({
  selector: 'app-counter',
  imports: [],
  templateUrl: './counter.html',
  styleUrl: './counter.scss'
})
export class Counter {

    counter = signal(0);

    handleIncrement(){
      // this.counter.set(this.counter()+1)
      this.counter.update((val) => val+1)
    }
    handleReset(){
      this.counter.set(0);
    }
    handleDecrement(){
      this.counter.update((val)=>val-1)
    }
}
