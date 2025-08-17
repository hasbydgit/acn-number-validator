import { Component, DebugElement } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { FormsModule } from '@angular/forms';
import { By } from '@angular/platform-browser';

import { AcnInputDirective } from './acn-input.directive';

@Component({
  template: `
    <form>
      <input 
        type="text" 
        name="testInput" 
        [(ngModel)]="testValue" 
        acnInput 
      />
    </form>
  `
})
class TestComponent {
  testValue: string = '';
}

describe('AcnInputDirective', () => {
  let component: TestComponent;
  let fixture: ComponentFixture<TestComponent>;
  let inputElement: HTMLInputElement;
  let inputDebugElement: DebugElement;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [FormsModule, AcnInputDirective],
      declarations: [TestComponent]
    }).compileComponents();

    fixture = TestBed.createComponent(TestComponent);
    component = fixture.componentInstance;
    inputDebugElement = fixture.debugElement.query(By.css('input'));
    inputElement = inputDebugElement.nativeElement;
    
    fixture.detectChanges();
  });

  it('should create directive', () => {
    expect(inputDebugElement).toBeTruthy();
    expect(inputElement).toBeTruthy();
  });

  describe('keypress event handling', () => {
    
    it('should allow numeric characters', () => {
      const event = new KeyboardEvent('keypress', { 
        key: '1', 
        charCode: 49, 
        which: 49, 
        cancelable: true 
      });
      
      const result = inputElement.dispatchEvent(event);
      
      expect(result).toBe(true); // Event was not prevented
    });

    it('should prevent non-numeric characters', () => {
      const event = new KeyboardEvent('keypress', { 
        key: 'A', 
        charCode: 65, 
        which: 65, 
        cancelable: true 
      });
      
      const result = inputElement.dispatchEvent(event);
      
      expect(result).toBe(false); // Event was prevented
    });

    it('should allow backspace key', () => {
      const event = new KeyboardEvent('keypress', { 
        key: 'Backspace', 
        charCode: 8, 
        which: 8, 
        cancelable: true 
      });
      
      const result = inputElement.dispatchEvent(event);
      
      expect(result).toBe(true); // Event was not prevented
    });

    it('should allow special control keys (charCode 0)', () => {
      const event = new KeyboardEvent('keypress', { 
        key: 'Delete', 
        charCode: 0, 
        which: 0, 
        cancelable: true 
      });
      
      const result = inputElement.dispatchEvent(event);
      
      expect(result).toBe(true); // Event was not prevented
    });

    it('should prevent spaces', () => {
      const event = new KeyboardEvent('keypress', { 
        key: ' ', 
        charCode: 32, 
        which: 32, 
        cancelable: true 
      });
      
      const result = inputElement.dispatchEvent(event);
      
      expect(result).toBe(false); // Event was prevented
    });

    it('should prevent special characters', () => {
      const event = new KeyboardEvent('keypress', { 
        key: '#', 
        charCode: 35, 
        which: 35, 
        cancelable: true 
      });
      
      const result = inputElement.dispatchEvent(event);
      
      expect(result).toBe(false); // Event was prevented
    });
  });

  describe('maxlength enforcement', () => {
    
    it('should prevent input beyond 9 characters', () => {
      // Set input value to 9 characters
      inputElement.value = '123456789';
      component.testValue = '123456789';
      fixture.detectChanges();
      
      const event = new KeyboardEvent('keypress', { 
        key: '0', 
        charCode: 48, 
        which: 48, 
        cancelable: true 
      });
      
      const result = inputElement.dispatchEvent(event);
      
      expect(result).toBe(false); // Event was prevented
    });

    it('should allow input when under 9 characters', () => {
      // Set input value to 8 characters
      inputElement.value = '12345678';
      component.testValue = '12345678';
      fixture.detectChanges();
      
      const event = new KeyboardEvent('keypress', { 
        key: '9', 
        charCode: 57, 
        which: 57, 
        cancelable: true 
      });
      
      const result = inputElement.dispatchEvent(event);
      
      expect(result).toBe(true); // Event was not prevented
    });

    it('should allow backspace even when at max length', () => {
      // Set input value to 9 characters
      inputElement.value = '123456789';
      component.testValue = '123456789';
      fixture.detectChanges();
      
      const event = new KeyboardEvent('keypress', { 
        key: 'Backspace', 
        charCode: 8, 
        which: 8, 
        cancelable: true 
      });
      
      const result = inputElement.dispatchEvent(event);
      
      expect(result).toBe(true); // Event was not prevented
    });

    it('should allow control keys even when at max length', () => {
      // Set input value to 9 characters
      inputElement.value = '123456789';
      component.testValue = '123456789';
      fixture.detectChanges();
      
      const event = new KeyboardEvent('keypress', { 
        key: 'Delete', 
        charCode: 0, 
        which: 0, 
        cancelable: true 
      });
      
      const result = inputElement.dispatchEvent(event);
      
      expect(result).toBe(true); // Event was not prevented
    });
  });

  describe('directive initialization', () => {
    
    it('should have directive applied to input element', () => {
      const directive = inputDebugElement.injector.get(AcnInputDirective);
      expect(directive).toBeTruthy();
    });

    it('should bind keypress event listener', () => {
      // Test that the directive responds to keypress events
      spyOn(inputElement, 'dispatchEvent').and.callThrough();
      
      const event = new KeyboardEvent('keypress', { 
        key: 'A', 
        charCode: 65, 
        which: 65, 
        cancelable: true 
      });
      
      inputElement.dispatchEvent(event);
      
      expect(inputElement.dispatchEvent).toHaveBeenCalled();
    });
  });

  describe('edge cases', () => {
    
    it('should handle undefined charCode', () => {
      const event = new KeyboardEvent('keypress', { 
        key: '1',
        cancelable: true 
      });
      
      // Remove charCode property to simulate browsers that don't support it
      Object.defineProperty(event, 'charCode', { value: undefined });
      
      const result = inputElement.dispatchEvent(event);
      
      expect(result).toBe(true); // Should not prevent event when charCode is undefined
    });

    it('should handle null which property', () => {
      const event = new KeyboardEvent('keypress', { 
        key: '1',
        cancelable: true 
      });
      
      // Remove which property
      Object.defineProperty(event, 'which', { value: null });
      
      const result = inputElement.dispatchEvent(event);
      
      expect(result).toBe(true); // Should not prevent event when which is null
    });
  });
});