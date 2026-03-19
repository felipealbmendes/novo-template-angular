import { Component, computed, input } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-shell-nav',
  standalone: true,
  // imports: [RouterLink],
  templateUrl: 'shell-nav.html',
})
export class ShellNav {
  readonly open = input<boolean>(false);

  readonly asideClass = computed(() => {
    const base =
      'fixed top-14 left-0 bottom-10 bg-slate-800' +
      ' z-40 overflow-hidden transition-all duration-300 ease-in-out';
    const width = this.open() ? 'w-64' : 'w-0 md:w-12';
    return `${base} ${width}`;
  });
}
