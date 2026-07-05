import { HttpClient } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';

import { Observable, map, shareReplay } from 'rxjs';

import { ApplicationConfigService } from 'app/core/config/application-config.service';

import { InfoResponse, ProfileInfo } from './profile-info.model';

@Injectable({ providedIn: 'root' })
export class ProfileService {
  private readonly http = inject(HttpClient);
  private readonly applicationConfigService = inject(ApplicationConfigService);

  private profileInfo$?: Observable<ProfileInfo>;
}
