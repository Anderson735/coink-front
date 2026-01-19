import { Component, EventEmitter, Input, Output, OnChanges } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { UserService } from '../../../../core/services/user.service'; 
import { User } from '../../../../core/models/user.model';

@Component({
  standalone: true,
  selector: 'app-user-form',
  imports: [CommonModule, FormsModule],
  templateUrl: './user-form.component.html',
  styleUrls: ['./user-form.component.css']
})
export class UserFormComponent implements OnChanges {

  @Input() user: User | null = null;
  @Output() saved = new EventEmitter<void>();

  model: any = this.emptyModel();

  constructor(private userService: UserService) {}

  ngOnChanges(): void {
    this.model = this.user ? { ...this.user } : this.emptyModel();
  }

    submit(): void {
    if (this.model.id) {
      const dto = {
        id: this.model.id,
        name: this.model.name,
        phone: this.model.phone,
        countryId: this.model.countryId,
        departmentId: this.model.departmentId,
        municipalityId: this.model.municipalityId,
        addressText: this.model.addressText
      };

      this.userService.update(dto).subscribe(() => this.afterSave());
    } else {
      const dto = {
        name: this.model.name,
        phone: this.model.phone,
        countryId: this.model.countryId,
        departmentId: this.model.departmentId,
        municipalityId: this.model.municipalityId,
        addressText: this.model.addressText
      };

      this.userService.create(dto).subscribe(() => this.afterSave());
    }
  }

private afterSave(): void {
  this.model = this.emptyModel();
  this.saved.emit();
}


  private emptyModel() {
    return {
      name: '',
      phone: '',
      countryId: 0,
      departmentId: 0,
      municipalityId: 0,
      addressText: ''
    };
  }
}
