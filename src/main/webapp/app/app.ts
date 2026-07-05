import { registerLocaleData } from '@angular/common';
import locale from '@angular/common/locales/en';
import { ChangeDetectionStrategy, Component, inject } from '@angular/core';

import { FaIconLibrary } from '@fortawesome/angular-fontawesome';
import { NgbDatepickerConfig } from '@ng-bootstrap/ng-bootstrap/datepicker';
import dayjs from 'dayjs/esm';

import { ApplicationConfigService } from 'app/core/config/application-config.service';

import { fontAwesomeIcons } from './config/font-awesome-icons';
import { TrackerService } from './core/tracker/tracker.service';
import Main from './layouts/main/main';

@Component({
  selector: 'gvt-app',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: '<gvt-main />',
  imports: [Main],
})
export default class App {}
