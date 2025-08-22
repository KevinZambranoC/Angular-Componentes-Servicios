// src/app/pipes/reverse-pipe.ts
import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'reverse',
  standalone: true
})
export class ReversePipe implements PipeTransform {
  transform(value: string | null | undefined): string {
    const s = value ?? '';
    return s.split('').reverse().join('');
  }
}
