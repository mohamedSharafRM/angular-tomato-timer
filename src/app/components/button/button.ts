import { Component, EventEmitter, Input, Output } from '@angular/core';

@Component({
  selector: 'app-button',
  imports: [],
  templateUrl: './button.html',
  styleUrl: './button.scss',
})
export class Button {
  @Input() label : string = '';
  @Input() varinet : 'primary' | 'danger' = 'primary';
  @Input() disabled : boolean = false;
  @Input() type: 'button' | 'submit' | 'reset' = 'button';
  @Input() withIcon : boolean = false;

  @Output() btnClick = new EventEmitter<void>();

  onBtnClick(){
    this.btnClick.emit();
  }
}
