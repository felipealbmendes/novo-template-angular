import { Component, computed, input, output } from '@angular/core';
// import {MatIconModule} from '@angular/material/icon';

@Component({
  selector: 'app-shell-header',
  standalone: true,
  templateUrl: 'shell-header.html',
  // imports: [MatIconModule],
})
export class ShellHeader {
  readonly leftOpen = input<boolean>(false);
  readonly toggleLeft = output<void>();
  readonly toggleRight = output<void>();

  readonly leftSectionClass = computed(() => {
    const base = 'sidebar position-fixed';
    const width = this.leftOpen() ? '' : 'collapsed';
    return `${base} ${width}`;
  });

  readonly toggleBtnClass = computed(() => {
    const base = 'toggle-btn';
    return this.leftOpen()
      ? `${base} xxx`
      : `${base} yyy`;
  });
}
