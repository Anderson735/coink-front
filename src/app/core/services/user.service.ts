import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

import { User } from '../models/user.model';
import { API_BASE_URL } from '../config/api.config';
import { CreateUserDto, UpdateUserDto } from '../models/user.dto';


@Injectable({ providedIn: 'root' })
export class UserService {

  private readonly url = `${API_BASE_URL}/users`;

  constructor(private http: HttpClient) {}

  getAll(): Observable<User[]> {
    return this.http.get<User[]>(this.url);
  }

  create(dto: CreateUserDto) {
  return this.http.post<number>(this.url, dto);
}

update(dto: UpdateUserDto) {
  return this.http.put<boolean>(this.url, dto);
}

  delete(id: number): Observable<boolean> {
    return this.http.delete<boolean>(`${this.url}/${id}`);
  }
}
