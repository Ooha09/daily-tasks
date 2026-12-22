
import { Injectable, inject } from '@angular/core';

import { HttpClient } from '@angular/common/http';

import { Observable } from 'rxjs';

import { Show, SearchResult } from '../models/show';

import { Episode } from '../models/episode';

@Injectable({
  providedIn: 'root'
})

export class ShowService {

  private http = inject(HttpClient);

  private baseUrl = 'https://api.tvmaze.com';

  // Get all TV shows
  getAllShows(): Observable<Show[]> {

    return this.http.get<Show[]>(
      `${this.baseUrl}/shows?page=0`
    );

  }

  // Get individual show details
  getShowById(id: number): Observable<Show> {

    return this.http.get<Show>(
      `${this.baseUrl}/shows/${id}`
    );

  }

  // Search shows
  searchShows(name: string): Observable<SearchResult[]> {

    return this.http.get<SearchResult[]>(
      `${this.baseUrl}/search/shows?q=${encodeURIComponent(name)}`
    );

  }

  // Get episodes
  getEpisodesByShowId(id: number): Observable<Episode[]> {

    return this.http.get<Episode[]>(
      `${this.baseUrl}/shows/${id}/episodes`
    );

  }

}

