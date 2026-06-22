import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'lineBreak'
})
export class LineBreakPipe implements PipeTransform {
  transform(value: string | undefined, chunkSize: number = 3): string {
    if (!value) return '';

    const words = value.split(' ');
    let result: string[] = [];

    for (let i = 0; i < words.length; i += chunkSize) {
      result.push(words.slice(i, i + chunkSize).join(' '));
    }

    return result.join('<br>');
  }
}
