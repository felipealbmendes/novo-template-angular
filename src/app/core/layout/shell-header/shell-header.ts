import { Component, computed, input, output } from '@angular/core';

@Component({
  selector: 'app-shell-header',
  standalone: true,
  templateUrl: 'shell-header.html',
})
export class ShellHeader {
  readonly leftOpen = input<boolean>(false);
  readonly toggleLeft = output<void>();
  readonly toggleRight = output<void>();

  readonly leftSectionClass = computed(() => {
    const base =
      'flex items-center bg-slate-800 h-full transition-all duration-300 ease-in-out overflow-hidden flex-shrink-0';
    const width = this.leftOpen() ? 'w-64' : 'w-0';
    return `${base} ${width}`;
  });

  readonly toggleBtnClass = computed(() => {
    const base =
      'flex-shrink-0 w-9 h-9 rounded-full flex items-center justify-center' +
      ' transition-all duration-300 ease-in-out cursor-pointer shadow-md';
    return this.leftOpen()
      ? `${base} bg-red-500 text-white`
      : `${base} bg-white text-red-500 border-2 border-red-500`;
  });
}
