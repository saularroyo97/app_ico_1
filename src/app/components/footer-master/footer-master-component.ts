import { Component, Input } from '@angular/core';

@Component({
  selector: 'footer-master',
  standalone: true,
  imports: [],
  templateUrl: './footer-master-component.html',
  styleUrls: ['./footer-master-component.css']
})
export class FooterMasterComponent {

   @Input() isCollapsed = false;
}
