import { Component, inject, input, output } from '@angular/core';
import { Router } from '@angular/router';
import { YogaClassData } from '../../yoga-class-data';
import { YogaClass } from '../../yoga-class-component/yoga-class/yoga-class';

@Component({
  selector: 'app-classes-display',
  imports: [YogaClass],
  templateUrl: './classes-display.html',
  styleUrl: './classes-display.css',
})
export class ClassesDisplay {
  private readonly router = inject(Router);
  readonly classes = input<YogaClassData[]>();
  readonly selectedClasses = input<YogaClassData[]>([]);
  readonly showTeacherName = input<boolean>(true);
  readonly showAddToList = input<boolean>(true);
  readonly descriptionHeight = input<number>();
  readonly showClassLength = input<boolean>(false);
  readonly showMainTime = input<boolean>(false);
  readonly backPage = input<string>('');
  
  public selectedClassChanged = output<{ yogaClass: YogaClassData; checked: boolean }>();

  protected gotoClass(yogaClass: YogaClassData): void {
    this.router.navigate(['/yoga-class-page', yogaClass.id], {
      queryParams: { backPage: this.backPage() },
    });
  }

  protected isClassSelected(yogaClass: YogaClassData): boolean {
    return this.selectedClasses().some((selected) => selected.id === yogaClass.id);
  }

  protected addSelectedClass(yogaClass: YogaClassData): void {
    const selectedClasses = this.selectedClasses();
    const isAlreadySelected = selectedClasses.some((selected) => selected.id === yogaClass.id);
    console.log('isAlreadySelected' + !isAlreadySelected)
    this.selectedClassChanged.emit({
      yogaClass,
      checked: !isAlreadySelected,
    });
  }

  isSelected(yogaClass: YogaClassData): boolean {
    return this.selectedClasses().some((selected) => selected.id === yogaClass.id);
  }
}
