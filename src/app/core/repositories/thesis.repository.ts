import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { ApiResponse, err, ok, PageableResponse } from '@core/models/api-response.model';
import { CreateThesisDto, Thesis, UpdateThesisDto } from '@core/models/thesis.model';
import { environment } from '@env';
import { Observable, of } from 'rxjs';
import { delay } from 'rxjs/operators';
import { ThesisRepository } from './interfaces/thesis.repository';

const MOCK_DELAY = 300;

@Injectable()
export class ApiThesisRepository extends ThesisRepository {
  private theses: Thesis[] = [];

  private http = inject(HttpClient);

  getAll(): Observable<PageableResponse<Thesis[]>> {
    return this.http.get<PageableResponse<Thesis[]>>(`${environment.apiUrl}/thesis/search`);
  }

  getById(id: string): Observable<ApiResponse<Thesis>> {
    const thesis = this.theses.find((t) => t.id === id);
    return of(thesis ? ok<Thesis>(thesis) : err<Thesis>('Thesis not found')).pipe(delay(MOCK_DELAY));
  }

  create(dto: CreateThesisDto): Observable<ApiResponse<Thesis>> {
    const newThesis: Thesis = {
      ...dto,
      id: 't' + String(this.theses.length + 1).padStart(3, '0'),
      authorTwo: dto.authorTwo ?? null,
      authorThree: dto.authorThree ?? null,
    };
    this.theses = [newThesis, ...this.theses];
    return of(ok<Thesis>(newThesis, 'Thesis created successfully')).pipe(delay(MOCK_DELAY));
  }

  update(id: string, dto: UpdateThesisDto): Observable<ApiResponse<Thesis>> {
    const idx = this.theses.findIndex((t) => t.id === id);
    if (idx === -1) return of(err<Thesis>('Thesis not found')).pipe(delay(MOCK_DELAY));
    this.theses[idx] = { ...this.theses[idx], ...dto } as Thesis;
    return of(ok<Thesis>(this.theses[idx], 'Thesis updated successfully')).pipe(delay(MOCK_DELAY));
  }

  delete(id: string): Observable<ApiResponse<void>> {
    const idx = this.theses.findIndex((t) => t.id === id);
    if (idx === -1) return of(err<void>('Thesis not found')).pipe(delay(MOCK_DELAY));
    this.theses.splice(idx, 1);
    return of(ok<void>(undefined as unknown as void, 'Thesis deleted successfully')).pipe(delay(MOCK_DELAY));
  }
}
