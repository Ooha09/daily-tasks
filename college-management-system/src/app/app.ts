import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-root',
  template: '<h1> welcome to{{name}}</h1><p> Lorem,ipsum dolor</p>',
  styles:[
    "h1{color: red; background-color: green;text-align: center;}",
    "p{color: magenta;}"]
})
export class App {
  name="home"
}
