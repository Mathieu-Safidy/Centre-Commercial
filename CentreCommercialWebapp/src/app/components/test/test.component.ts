import { Component, OnInit, ChangeDetectorRef, Signal, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { TestService } from '../../services/test.service';

@Component({
  selector: 'app-test',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './test.component.html'
})
export class TestComponent {
  tests = signal<any[]>([]);

  constructor(private testService: TestService, private cdr: ChangeDetectorRef) {}

  async ngAfterViewInit() {
    // this.testService.getTests().subscribe(data => {
    //   this.tests = data;
    //   this.cdr.detectChanges();
    // });
    this.tests.set(await this.testService.getTests())
  }
}
