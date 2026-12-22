import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'shortDescription',
  standalone: true
})
export class ShortDescriptionPipe implements PipeTransform {

  transform(value: string | null | undefined, limit: number = 100): string {
    if (!value) {
      return 'No description available';
    }

    const cleanText = value.replace(/<[^>]*>/g, '');

    if (cleanText.length <= limit) {
      return cleanText;
    }

    return cleanText.substring(0, limit) + '...';
  }
}
