import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { SuccessAlertComponent } from './success-alert/success-alert.component';
import { WarningAlertComponent } from './warning-alert/warning-alert.component';

@Component({
  selector: 'app-root',
  imports: [FormsModule, SuccessAlertComponent, WarningAlertComponent],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  name = 'Renan';
}
