import { ApiResponse, PageableResponse } from '@core/models/api-response.model';
import { CreateThesisDto, Thesis, UpdateThesisDto } from '@core/models/thesis.model';
import { Observable } from 'rxjs';

/** Abstract Thesis repository */
export abstract class ThesisRepository {
  abstract getAll(): Observable<PageableResponse<Thesis[]>>;
  abstract getById(id: string): Observable<ApiResponse<Thesis>>;
  abstract create(dto: CreateThesisDto): Observable<ApiResponse<Thesis>>;
  abstract update(id: string, dto: UpdateThesisDto): Observable<ApiResponse<Thesis>>;
  abstract delete(id: string): Observable<ApiResponse<void>>;
}
