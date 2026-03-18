import { Component, computed, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { ShellHeader } from '../shell-header/shell-header';
import { ShellNav } from '../shell-nav/shell-nav';
import { ShellSettings } from '../shell-settings/shell-settings';
import { ShellFooter } from '../shell-footer/shell-footer';

@Component({
  selector: 'app-shell',
  standalone: true,
  imports: [RouterOutlet, ShellHeader, ShellNav, ShellSettings, ShellFooter],
  templateUrl: 'app-shell.html',
})
export class AppShell {
  readonly leftOpen = signal(false);
  readonly rightOpen = signal(false);

  readonly mainClass = computed(() => {
    const ml = this.leftOpen() ? 'ml-0 md:ml-64' : 'ml-0 md:ml-12';
    const mr = this.rightOpen() ? 'mr-64' : 'mr-0';
    return `pt-14 pb-10 min-h-[calc(100vh-96px)] bg-white transition-all duration-300 ease-in-out ${ml} ${mr}`;
  });

  toggleLeft(): void {
    this.leftOpen.update((v) => !v);
  }

  toggleRight(): void {
    this.rightOpen.update((v) => !v);
  }
}
