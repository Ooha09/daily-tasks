
import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'experienceLabel',
  standalone: true
})
export class ExperienceLabelPipe implements PipeTransform {

  transform(value: string, years?: number | null): string {

    if (value === 'Fresher') {
      return 'Fresher';
    }

    return `Experienced - ${years ?? 0} years`;

  }

}
