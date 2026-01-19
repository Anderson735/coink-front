import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';

import { UserService } from '../../../../core/services/user.service';
import { User } from '../../../../core/models/user.model';

import { UserFormComponent } from '../../components/user-form/user-form.component'; 
import { ConfirmDialogComponent } from '../../components/confirm-dialog/confirm-dialog.component'; 

@Component({
  standalone: true,
  imports: [
    CommonModule,
    UserFormComponent,
    ConfirmDialogComponent
  ],
    templateUrl: './user-list.page.component.html',
  styleUrls: ['./user-list.page.component.css']
})
export class UserListPage implements OnInit {

  users: User[] = [];

  /** Usuario seleccionado para edición */
  selectedUser: User | null = null;

  /** Control del modal */
  showConfirm = false;
  deleteId: number | null = null;

  constructor(private userService: UserService) {}

  ngOnInit(): void {
    this.loadUsers();
  }

  /** Cargar usuarios */
  loadUsers(): void {
    this.userService.getAll().subscribe({
      next: users => this.users = users
    });
  }

  /** Se ejecuta cuando el form guarda */
  onSaved(): void {
    this.selectedUser = null;
    this.loadUsers(); // 🔄 recarga tabla
  }

  /** Seleccionar usuario para editar */
  edit(user: User): void {
    this.selectedUser = { ...user }; // copia defensiva
  }

  /** Abrir modal de confirmación */
  askDelete(id: number): void {
    this.deleteId = id;
    this.showConfirm = true;
  }

  /** Confirmar eliminación */
  confirmDelete(): void {
    if (this.deleteId == null) return;

    this.userService.delete(this.deleteId).subscribe({
      next: () => {
        this.loadUsers();
        this.closeModal();
      }
    });
  }

  /** Cancelar eliminación */
  cancelDelete(): void {
    this.closeModal();
  }

  private closeModal(): void {
    this.showConfirm = false;
    this.deleteId = null;
  }
}
