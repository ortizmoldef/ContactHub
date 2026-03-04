import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { ContactService } from '../../services/contact';
import { Contact } from '../../models/contact';

@Component({
  selector: 'app-contact-list',
  standalone: true,
  imports: [CommonModule], // 👈 ESTO ES LO IMPORTANTE
  templateUrl: './contact-list.html'
})
export class ContactListComponent implements OnInit {

  contacts: Contact[] = [];
  loading = true;
  error = '';

  constructor(
    private contactService: ContactService,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.loadContacts();
  }

  loadContacts(): void {
    this.loading = true;
    this.contactService.getContacts().subscribe({
      next: (data) => {
        this.contacts = data;
        this.loading = false;
      },
      error: () => {
        this.error = 'Error al cargar los contactos';
        this.loading = false;
      }
    });
  }

  addContact(): void {
    this.router.navigate(['/contacts/new']);
  }

  editContact(id?: number): void {
    if (id) {
      this.router.navigate(['/contacts/edit', id]);
    }
  }

  deleteContact(id?: number): void {
    if (!id) return;

    if (confirm('¿Eliminar contacto?')) {
      this.contactService.deleteContact(id).subscribe(() => {
        this.loadContacts();
      });
    }
  }
}