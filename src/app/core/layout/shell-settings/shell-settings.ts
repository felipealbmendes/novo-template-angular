import { AfterViewInit, Component, computed, input, signal } from '@angular/core';

@Component({
  selector: 'app-shell-settings',
  standalone: true,
  templateUrl: 'shell-settings.html',
})
export class ShellSettings implements AfterViewInit {
  readonly open = input<boolean>(false);
  private readonly initialized = signal(false);

  ngAfterViewInit(): void {
    setTimeout(() => this.initialized.set(true));
  }

  readonly asideClass = computed(() => {
    const base =
      'fixed top-14 right-0 bottom-10 w-64 bg-slate-800 border-l border-slate-700 z-40 overflow-y-auto';
    const transition = this.initialized() ? ' transition-transform duration-300 ease-in-out' : '';
    const transform = this.open() ? 'translate-x-0' : 'translate-x-full';
    return `${base}${transition} ${transform}`;
  });
}
