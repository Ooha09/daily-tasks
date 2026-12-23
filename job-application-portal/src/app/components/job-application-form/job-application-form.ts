
import { Component, OnInit } from '@angular/core';

import {
  FormBuilder,
  FormGroup,
  FormArray,
  Validators,
  ReactiveFormsModule,
  AbstractControl,
  ValidationErrors
} from '@angular/forms';

import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';

import { ApplicationService } from '../../services/application.service';

import { nameValidator } from '../../validators/name.validator';
import { emailDomainValidator } from '../../validators/email-domain.validator';
import { passwordStrengthValidator } from '../../validators/password-strength.validator';
import { passwordMatchValidator } from '../../validators/password-match.validator';
import { minimumAgeValidator } from '../../validators/minimum-age.validator';
import { usernameValidator } from '../../validators/username.validator';

@Component({
  selector: 'app-job-application-form',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './job-application-form.html',
  styleUrl: './job-application-form.css'
})
export class JobApplicationForm implements OnInit {

  applicationForm: FormGroup;

  submitted = false;
  successMessage = '';

  qualifications = [
    'B.Tech',
    'B.E',
    'B.Sc',
    'BCA',
    'MCA',
    'M.Tech',
    'MBA'
  ];

  jobRoles = [
    'Frontend Developer',
    'Backend Developer',
    'Full Stack Developer',
    'Software Tester',
    'Data Analyst',
    'UI/UX Designer'
  ];

  constructor(
    private fb: FormBuilder,
    private applicationService: ApplicationService,
    private router: Router
  ) {

    this.applicationForm = this.fb.group({

      personalInformation: this.fb.group({

        fullName: ['', [
          Validators.required,
          Validators.minLength(3),
          nameValidator()
        ]],

        email: ['', [
          Validators.required,
          Validators.email,
          emailDomainValidator([
            'gmail.com',
            'outlook.com',
            'yahoo.com'
          ])
        ]],

        phoneNumber: ['', [
          Validators.required,
          Validators.pattern(/^[0-9]{10}$/)
        ]],

        dateOfBirth: ['', [
          Validators.required,
          minimumAgeValidator(18)
        ]],

        gender: ['', Validators.required],

        address: ['', [
          Validators.required,
          Validators.minLength(10)
        ]],

        city: ['', Validators.required],

        pinCode: ['', [
          Validators.required,
          Validators.pattern(/^[0-9]{6}$/)
        ]]

      }),

      educationalInformation: this.fb.group({

        qualification: ['', Validators.required],

        specialization: ['', Validators.required],

        collegeName: ['', Validators.required],

        graduationYear: ['', [
          Validators.required,
          Validators.min(1900),
          Validators.max(new Date().getFullYear())
        ]],

        percentage: ['', [
          Validators.required,
          Validators.min(0),
          Validators.max(100)
        ]]

      }),

      professionalInformation: this.fb.group({

        jobRole: ['', Validators.required],

        experienceType: ['Fresher', Validators.required],

        yearsOfExperience: [''],

        previousCompany: [''],

        expectedSalary: ['', [
          Validators.required,
          Validators.min(15000)
        ]],

        preferredLocation: ['', Validators.required],

        noticePeriod: ['']

      }),

      accountInformation: this.fb.group({

        username: ['', [
          Validators.required,
          Validators.minLength(5),
          usernameValidator()
        ]],

        password: ['', [
          Validators.required,
          passwordStrengthValidator()
        ]],

        confirmPassword: ['', Validators.required],

        terms: [false, Validators.requiredTrue]

      }, {
        validators: passwordMatchValidator()
      }),

      skills: this.fb.array([
        this.createSkill()
      ], {
        validators: this.uniqueSkillsValidator
      }),

      projects: this.fb.array([])

    });

  }

  ngOnInit(): void {
    this.setupExperienceValidation();
  }

  // Get Personal Information Group
  get personalInformation(): FormGroup {
    return this.applicationForm.get('personalInformation') as FormGroup;
  }

  // Get Educational Information Group
  get educationalInformation(): FormGroup {
    return this.applicationForm.get('educationalInformation') as FormGroup;
  }

  // Get Professional Information Group
  get professionalInformation(): FormGroup {
    return this.applicationForm.get('professionalInformation') as FormGroup;
  }

  // Get Account Information Group
  get accountInformation(): FormGroup {
    return this.applicationForm.get('accountInformation') as FormGroup;
  }

  // Get Skills FormArray
  get skills(): FormArray {
    return this.applicationForm.get('skills') as FormArray;
  }

  // Get Projects FormArray
  get projects(): FormArray {
    return this.applicationForm.get('projects') as FormArray;
  }

  // Create Skill Group
  createSkill(): FormGroup {
    return this.fb.group({

      skillName: ['', Validators.required],

      proficiency: ['', Validators.required]

    });
  }

  // Create Project Group
  createProject(): FormGroup {
    return this.fb.group({

      projectTitle: ['', Validators.required],

      technologiesUsed: ['', Validators.required],

      projectDescription: ['', [
        Validators.required,
        Validators.minLength(20)
      ]],

      githubUrl: ['', Validators.pattern(
        /^https?:\/\/(www\.)?github\.com\/[A-Za-z0-9_.-]+\/[A-Za-z0-9_.-]+\/?$/
      )]

    });
  }

  // Add Skill
  addSkill(): void {

    if (this.skills.length < 10) {
      this.skills.push(this.createSkill());
    }

  }

  // Remove Skill
  removeSkill(index: number): void {

    if (this.skills.length > 1) {
      this.skills.removeAt(index);
    }

  }

  // Add Project
  addProject(): void {
    this.projects.push(this.createProject());
  }

  // Remove Project
  removeProject(index: number): void {
    this.projects.removeAt(index);
  }

  // Prevent Duplicate Skills
  uniqueSkillsValidator(
    control: AbstractControl
  ): ValidationErrors | null {

    const skills = control.value || [];

    const names = skills
      .map((skill: any) =>
        skill.skillName?.trim().toLowerCase()
      )
      .filter((name: string) => !!name);

    return new Set(names).size === names.length
      ? null
      : { duplicateSkills: true };

  }

  // Conditional Validation
  setupExperienceValidation(): void {

    const experienceControl =
      this.professionalInformation.get('experienceType');

    experienceControl?.valueChanges.subscribe(value => {

      const years =
        this.professionalInformation.get('yearsOfExperience');

      const company =
        this.professionalInformation.get('previousCompany');

      const notice =
        this.professionalInformation.get('noticePeriod');

      if (value === 'Experienced') {

        years?.setValidators([
          Validators.required,
          Validators.min(0.1)
        ]);

        company?.setValidators([
          Validators.required
        ]);

        notice?.setValidators([
          Validators.required
        ]);

      } else {

        years?.clearValidators();
        company?.clearValidators();
        notice?.clearValidators();

        years?.reset('');
        company?.reset('');
        notice?.reset('');

      }

      years?.updateValueAndValidity();
      company?.updateValueAndValidity();
      notice?.updateValueAndValidity();

    });

  }

  // Check Whether a Field Should Display Errors
  isInvalid(control: AbstractControl | null): boolean {

    return !!control &&
      control.invalid &&
      (control.touched || control.dirty);

  }

  // Check Password Strength
  get passwordErrors(): any {

    return this.accountInformation
      .get('password')
      ?.errors?.['passwordStrength'];

  }

  // Set Value - Populate Complete Sample Application
  loadSampleApplication(): void {

    this.applicationForm.setValue({

      personalInformation: {
        fullName: 'Rahul Kumar',
        email: 'rahul@gmail.com',
        phoneNumber: '9876543210',
        dateOfBirth: '2000-05-15',
        gender: 'Male',
        address: 'Vijayawada Andhra Pradesh',
        city: 'Vijayawada',
        pinCode: '520001'
      },

      educationalInformation: {
        qualification: 'B.Tech',
        specialization: 'Electronics and Communication',
        collegeName: 'ABC Engineering College',
        graduationYear: 2025,
        percentage: 85
      },

      professionalInformation: {
        jobRole: 'Frontend Developer',
        experienceType: 'Fresher',
        yearsOfExperience: '',
        previousCompany: '',
        expectedSalary: 25000,
        preferredLocation: 'Hyderabad',
        noticePeriod: ''
      },

      accountInformation: {
        username: 'rahul_01',
        password: 'Job@123',
        confirmPassword: 'Job@123',
        terms: true
      },

      skills: [
        {
          skillName: 'Angular',
          proficiency: 'Advanced'
        }
      ],

      projects: []

    });

    this.applicationForm.markAsPristine();
    this.applicationForm.markAsUntouched();

  }

  // Patch Value - Update Selected Personal Information
  updatePersonalInformation(): void {

    this.personalInformation.patchValue({

      city: 'Hyderabad',
      address: 'Hyderabad Telangana India'

    });

  }

  // Reset Form
  resetForm(): void {

    this.applicationForm.reset();

    this.applicationForm.setControl(
      'skills',
      this.fb.array([this.createSkill()], {
        validators: this.uniqueSkillsValidator
      })
    );

    this.applicationForm.setControl(
      'projects',
      this.fb.array([])
    );

    this.personalInformation.patchValue({
      fullName: '',
      email: '',
      phoneNumber: '',
      dateOfBirth: '',
      gender: '',
      address: '',
      city: '',
      pinCode: ''
    });

    this.professionalInformation.patchValue({
      experienceType: 'Fresher'
    });

    this.submitted = false;
    this.successMessage = '';

    this.applicationForm.markAsPristine();
    this.applicationForm.markAsUntouched();

  }

  // Get Raw Form Values
  getFormValues(): void {

    console.log(
      'Complete Form Values:',
      this.applicationForm.getRawValue()
    );

  }

  // Submit Application
  submitApplication(): void {

    this.submitted = true;
    this.successMessage = '';

    if (this.applicationForm.invalid) {

      this.applicationForm.markAllAsTouched();

      return;

    }

    const application = this.applicationForm.getRawValue();

    this.applicationService.addApplication(application);

    this.successMessage =
      'Your job application has been submitted successfully!';

    alert(this.successMessage);

    this.router.navigate(['/applications']);

  }

}

