import { Directive, ElementRef, HostListener, Input } from '@angular/core';

@Directive({
  selector: '[appCustomColor]'
})
export class CustomColorDirective {

  constructor(private el: ElementRef) { }

  // appHoverColor = input<string>()
  @Input() appHoverColor: string = 'black';

  @HostListener('mouseenter') onMouseEnter() {
    this.changeColor(this.appHoverColor || 'black');
  }

  @HostListener('mouseleave') onMouseLeave() {
    this.changeColor('black');
  }
  
  private changeColor(color: string) {
    this.el.nativeElement.style.color = color;
  }

}
