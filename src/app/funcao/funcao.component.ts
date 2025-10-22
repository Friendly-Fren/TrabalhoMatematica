import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ChartOptions } from 'chart.js';
import { FormsModule } from '@angular/forms';
import { BaseChartDirective } from 'ng2-charts';
import { ChartType } from 'chart.js';

@Component({
  selector: 'app-funcao',
  standalone: true,
  imports: [CommonModule, FormsModule, BaseChartDirective],
  templateUrl: './funcao.component.html',
  styleUrls: ['./funcao.component.scss']
})
export class FuncaoComponent {
  chartType: ChartType = 'line';
  a = 1;
  b = 0;

  get chartData() {
    const xValues = Array.from({ length: 11 }, (_, i) => i - 5);
    const yValues = xValues.map(x => this.a * x + this.b);
    return [{ data: yValues, label: `f(x) = ${this.a}x + ${this.b}` }];
  }

  get chartLabels() {
    return Array.from({ length: 11 }, (_, i) => (i - 5).toString());
  }

  chartOptions: ChartOptions = {
    responsive: true,
    scales: {
      x: {},
      y: {}
    }
  };
}
