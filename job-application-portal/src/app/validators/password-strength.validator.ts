
import { AbstractControl, ValidationErrors, ValidatorFn } from '@angular/forms';

export function passwordStrengthValidator(): ValidatorFn {

  return (control: AbstractControl): ValidationErrors | null => {
    const value: string = control.value || '';

    if (!value) {
      return null;
    }

    const errors = {
      minLength: value.length >= 6,
      uppercase: /[A-Z]/.test(value),
      lowercase: /[a-z]/.test(value),
      number: /[0-9]/.test(value),
      specialCharacter: /[^A-Za-z0-9\s]/.test(value),
      whitespace: !/\s/.test(value)
    };

    const valid = Object.values(errors).every(Boolean);

    return valid ? null : { passwordStrength: errors };
  };
}
