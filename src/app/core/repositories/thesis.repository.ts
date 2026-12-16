import { HttpClient } from "@angular/common/http";
import { inject, Injectable } from "@angular/core";
import {
  ApiResponse,
  err,
  ok,
  PageableResponse,
} from "@core/models/api-response.model";
import {
  CreateThesisDto,
  Thesis,
  UpdateThesisDto,
} from "@core/models/thesis.model";
import { environment } from "@env";
import { Observable, of } from "rxjs";
import { delay } from "rxjs/operators";
import { ThesisRepository } from "./interfaces/thesis.repository";

const MOCK_DELAY = 300;

@Injectable()
export class ApiThesisRepository extends ThesisRepository {
  private theses: Thesis[] = [];

  private http = inject(HttpClient);

  getAll(): Observable<PageableResponse<Thesis[]>> {
    return this.http.get<PageableResponse<Thesis[]>>(
      `${environment.apiUrl}/thesis/search`,
    );
  }

  getById(id: string): Observable<ApiResponse<Thesis>> {
    return this.http.get<ApiResponse<Thesis>>(
      `${environment.apiUrl}/thesis/${id}`,
    );
  }

  create(dto: CreateThesisDto): Observable<ApiResponse<Thesis>> {
    return this.http.post<ApiResponse<Thesis>>(
      `${environment.apiUrl}/thesis/create`,
      dto,
    );
  }

  update(id: string, dto: UpdateThesisDto): Observable<ApiResponse<Thesis>> {
    return this.http.put<ApiResponse<Thesis>>(
      `${environment.apiUrl}/thesis/${id}`,
      dto,
    );
  }

  delete(id: string): Observable<ApiResponse<void>> {
    return this.http.delete<ApiResponse<void>>(
      `${environment.apiUrl}/thesis/delete/${id}`,
    );
  }
}
