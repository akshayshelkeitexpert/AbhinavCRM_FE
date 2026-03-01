import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { PageBreadcrumbComponent } from '../../shared/components/common/page-breadcrumb/page-breadcrumb.component';
import { ButtonComponent } from '../../shared/components/ui/button/button.component';
import { TableDropdownComponent } from '../../shared/components/common/table-dropdown/table-dropdown.component';
import { BadgeComponent } from '../../shared/components/ui/badge/badge.component';
import { CrmDataService, ContactedCustomer } from '../../shared/services/crm-data.service';

@Component({
  selector: 'app-contacted-list',
  standalone: true,
  imports: [
    CommonModule,
    PageBreadcrumbComponent,
    ButtonComponent,
    TableDropdownComponent,
    BadgeComponent,
  ],
  templateUrl: './contacted-list.component.html',
})
export class ContactedListComponent {
  constructor(public crm: CrmDataService) {}
  get customers(): ContactedCustomer[] {
    return this.crm.contactedCustomers;
  }

  currentPage = 1;
  itemsPerPage = 5;

  get totalPages(): number {
    return Math.ceil(this.customers.length / this.itemsPerPage) || 1;
  }

  get currentItems(): ContactedCustomer[] {
    const start = (this.currentPage - 1) * this.itemsPerPage;
    return this.customers.slice(start, start + this.itemsPerPage);
  }

  goToPage(page: number) {
    if (page >= 1 && page <= this.totalPages) {
      this.currentPage = page;
    }
  }

  getBadgeColor(status: string): 'success' | 'warning' | 'error' {
    if (status === 'Converted') return 'success';
    if (status === 'In Progress') return 'warning';
    return 'error';
  }
}
