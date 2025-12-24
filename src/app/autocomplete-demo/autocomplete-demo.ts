import { Component, signal, effect, ChangeDetectionStrategy, ViewChild, ElementRef, HostListener } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Combobox, ComboboxInput, ComboboxPopupContainer } from '@angular/aria/combobox';
import { Listbox, Option } from '@angular/aria/listbox';

@Component({
  selector: 'app-autocomplete-demo',
  imports: [CommonModule, Combobox, ComboboxInput, ComboboxPopupContainer, Listbox, Option],
  templateUrl: './autocomplete-demo.html',
  styleUrl: './autocomplete-demo.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class AutocompleteDemo {
  @ViewChild(Combobox) combobox!: Combobox<string>;
  
  options = signal(['Apple', 'Banana', 'Cherry', 'Date', 'Elderberry']);
  filteredOptions = signal(this.options());
  
  // ComboboxInput value (text in the input)
  inputValue = signal('');

  // Listbox values (selected items array)
  selectedValues = signal<string[]>([]);

  @HostListener('document:click', ['$event'])
  onDocumentClick(event: MouseEvent) {
    if (this.combobox) {
        const isInside = this.combobox.element.contains(event.target as Node);
        
        if (!isInside) {
          this.combobox.close();
        }
    }
  }

  constructor(private elementRef: ElementRef) {
    // Sync input value when selection changes
    effect(() => {
      const selected = this.selectedValues();
      if (selected.length > 0) {
        this.inputValue.set(selected[0]);
      }
    });

    // Reset filter when options change or initial load
    this.filteredOptions.set(this.options());
  }

  onInput(event: Event) {
    const input = event.target as HTMLInputElement;
    const value = input.value;
    this.inputValue.set(value);
    const lowerValue = value.toLowerCase();
    this.filteredOptions.set(
      this.options().filter(o => o.toLowerCase().includes(lowerValue))
    );
  }
}
