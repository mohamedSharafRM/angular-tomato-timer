import { Component } from '@angular/core';
import { Button } from '../button/button';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-tomato-timer',
  imports: [Button, CommonModule],
  templateUrl: './tomato-timer.html',
  styleUrl: './tomato-timer.scss',
})
export class TomatoTimer {
  elapsedTime : number = 25 * 60; 
  isRunning : boolean = false;
  intervalRef : any ;

 startStopTimer(){
  this.isRunning? this.stopTimer() : this.startTimer();
 }

  private startTimer(){
    this.isRunning = true;
    this.intervalRef = setInterval(() => {
      this.elapsedTime--;
    }, 1000);
    console.log("started");
  }
  private stopTimer(){
    this.isRunning = false;
    clearInterval(this.intervalRef);
    console.log("stopped");
  }

  resetTimer(){
    this.isRunning = false; 
    clearInterval(this.intervalRef);
    this.elapsedTime = 25 * 60; 
    console.log("Reset")
  }

}
