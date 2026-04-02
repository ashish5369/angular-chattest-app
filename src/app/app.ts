import { Component, signal } from '@angular/core';
import { CommonModule } from '@angular/common'; 
import { ChatWrapperComponent } from './chat-wrapper/chat-wrapper.component';


@Component({
  selector: 'app-root',
  standalone: true,
  imports: [ CommonModule, 
    ChatWrapperComponent],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('angular-chattest-app');
}
