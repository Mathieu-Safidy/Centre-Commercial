import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { TestService } from '../../services/test.service';

@Component({
  selector: 'app-test',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './test.component.html'
})
export class TestComponent implements OnInit {
  tests: any[] = [];

  constructor(private testService: TestService, private cdr: ChangeDetectorRef) {}

  ngOnInit() {
    this.testService.getTests().subscribe(data => {
      this.tests = data;
      this.cdr.detectChanges();
    });
  }
}
