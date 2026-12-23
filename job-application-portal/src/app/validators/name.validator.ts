
import { AbstractControl, ValidationErrors, ValidatorFn } from '@angular/forms';

export function nameValidator(): ValidatorFn {
  return (control: AbstractControl): ValidationErrors | null => {
    const value = control.value;

    if (!value) {
      return null;
    }

    const valid = /^[A-Za-z]+(?: [A-Za-z]+)*$/.test(value.trim())
      && value === value.trim();

    return valid ? null : { invalidName: true };
  };
}
