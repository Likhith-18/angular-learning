import { Component, signal } from '@angular/core';
import { Greet } from '../components/greet/greet';
import { Counter } from '../components/counter/counter';

@Component({
  selector: 'app-home',
  imports: [Greet,Counter],
  templateUrl: './home.html',
  styleUrl: './home.scss'
})
export class Home {
  homeMessage = signal('I love learning programming!!')

  handleKeyUp(event: KeyboardEvent){
    console.log(`user pressed ${event.key} from the keyboard`)
  }
}
