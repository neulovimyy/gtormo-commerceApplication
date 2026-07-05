import { ChangeDetectionStrategy, Component, DOCUMENT, OnInit, Renderer2, RendererFactory2, inject } from '@angular/core';

@Component({
  selector: 'gvt-main',
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './main.html',
})
export default class Main implements OnInit {
  ngOnInit(): void {}
}
