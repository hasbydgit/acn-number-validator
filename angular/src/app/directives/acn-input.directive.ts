import { Directive, ElementRef, Renderer2, OnInit, OnDestroy } from '@angular/core';

@Directive({
  selector: '[acnInput]',
  standalone: true,
})
export class AcnInputDirective implements OnInit, OnDestroy {
  private keyPressListener?: () => void;
  private inputListener?: () => void;
  private pasteListener?: () => void;

  constructor(private el: ElementRef<HTMLInputElement>, private renderer: Renderer2) {}

  ngOnInit(): void {
    this.setupEventListeners();
  }

  private setupEventListeners(): void {
    this.keyPressListener = this.renderer.listen(
      this.el.nativeElement,
      'keypress',
      (event: KeyboardEvent) => this.handleKeyPress(event)
    );

    this.inputListener = this.renderer.listen(this.el.nativeElement, 'input', (event: Event) =>
      this.handleInput(event)
    );

    this.pasteListener = this.renderer.listen(
      this.el.nativeElement,
      'paste',
      (event: ClipboardEvent) => this.handlePaste(event)
    );
  }

  private handleKeyPress(event: KeyboardEvent): void {
    const char = String.fromCharCode(event.which);

    if (!/[0-9]/.test(char) && event.which !== 8 && event.which !== 0) {
      event.preventDefault();
    }
  }

  private handleInput(event: Event): void {
    const target = event.target as HTMLInputElement;
    const value = target.value;

    const digitsOnly = value.replace(/\D/g, '');

    if (digitsOnly.length > 9) {
      const limited = digitsOnly.substring(0, 9);
      this.renderer.setProperty(target, 'value', limited);

      const inputEvent = new Event('input', { bubbles: true });
      target.dispatchEvent(inputEvent);
    }
  }

  private handlePaste(event: ClipboardEvent): void {
    setTimeout(() => {
      const target = this.el.nativeElement;
      const value = target.value;
      const digitsOnly = value.replace(/\D/g, '').substring(0, 9);
      this.renderer.setProperty(target, 'value', digitsOnly);

      const inputEvent = new Event('input', { bubbles: true });
      target.dispatchEvent(inputEvent);
    }, 0);
  }

  ngOnDestroy(): void {
    if (this.keyPressListener) {
      this.keyPressListener();
    }
    if (this.inputListener) {
      this.inputListener();
    }
    if (this.pasteListener) {
      this.pasteListener();
    }
  }
}
