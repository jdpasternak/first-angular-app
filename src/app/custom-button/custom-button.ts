import { Component, Input, viewChild } from '@angular/core';

@Component({
  selector: 'app-custom-button',
  imports: [],
  templateUrl: './custom-button.html',
  styleUrl: './custom-button.css'
})
export class CustomButton {
  @Input() buttonText: string = '';
}
