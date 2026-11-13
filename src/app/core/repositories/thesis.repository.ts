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
    return this.http.get<ApiResponse<Thesis>>(`${environment.apiUrl}/thesis/${id}`);
  }

  create(dto: CreateThesisDto): Observable<ApiResponse<Thesis>> {
    return this.http.post<ApiResponse<Thesis>>(`${environment.apiUrl}/thesis/create`, dto);
  }

  update(id: string, dto: UpdateThesisDto): Observable<ApiResponse<Thesis>> {
    return this.http.put<ApiResponse<Thesis>>(`${environment.apiUrl}/thesis/update/${id}`, dto);
  }

  delete(id: string): Observable<ApiResponse<void>> {
    const idx = this.theses.findIndex((t) => t.id === id);
    if (idx === -1) return of(err<void>('Thesis not found')).pipe(delay(MOCK_DELAY));
    this.theses.splice(idx, 1);
    return of(ok<void>(undefined as unknown as void, 'Thesis deleted successfully')).pipe(delay(MOCK_DELAY));
  }
}
