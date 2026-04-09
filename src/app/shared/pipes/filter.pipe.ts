import { Pipe, PipeTransform } from '@angular/core';
import { Candidate } from '../../models/candidate.model';

/**
 * Pipe para filtrar candidatos por nome ou cargo
 * Uso: *ngFor="let candidate of candidates | filter:searchTerm"
 */
@Pipe({
  name: 'filter',
  standalone: true
})
export class FilterPipe implements PipeTransform {

  transform(items: Candidate[], searchTerm: string): Candidate[] {
    if (!items || !searchTerm) {
      return items;
    }

    searchTerm = searchTerm.toLowerCase().trim();

    return items.filter(item =>
      item.name.toLowerCase().includes(searchTerm) ||
      item.role.toLowerCase().includes(searchTerm)
    );
  }

}
