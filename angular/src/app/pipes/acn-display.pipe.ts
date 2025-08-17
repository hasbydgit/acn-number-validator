import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'acnDisplay',
})
export class AcnDisplayPipe implements PipeTransform {
  transform(value: string): string {
    if (!value) return '';

    if (!/^\d{9}$/.test(value)) {
      return value;
    }

    return value.substring(0, 3) + ' ' + value.substring(3, 6) + ' ' + value.substring(6, 9);
  }
}
