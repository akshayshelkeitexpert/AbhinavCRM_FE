import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { PageBreadcrumbComponent } from '../../shared/components/common/page-breadcrumb/page-breadcrumb.component';
import { ButtonComponent } from '../../shared/components/ui/button/button.component';
import { TableDropdownComponent } from '../../shared/components/common/table-dropdown/table-dropdown.component';
import { BadgeComponent } from '../../shared/components/ui/badge/badge.component';
import { CrmDataService, QuoteRequest } from '../../shared/services/crm-data.service';

@Component({
  selector: 'app-quotes-request',
  standalone: true,
  imports: [
    CommonModule,
    PageBreadcrumbComponent,
    ButtonComponent,
    TableDropdownComponent,
    BadgeComponent,
  ],
  templateUrl: './quotes-request.component.html',
})
export class QuotesRequestComponent {
  constructor(public crm: CrmDataService) {}
  get quotes(): QuoteRequest[] {
    return this.crm.quoteRequests;
  }

  currentPage = 1;
  itemsPerPage = 5;

  get totalPages(): number {
    return Math.ceil(this.quotes.length / this.itemsPerPage) || 1;
  }

  get currentItems(): QuoteRequest[] {
    const start = (this.currentPage - 1) * this.itemsPerPage;
    return this.quotes.slice(start, start + this.itemsPerPage);
  }

  goToPage(page: number) {
    if (page >= 1 && page <= this.totalPages) {
      this.currentPage = page;
    }
  }

  getBadgeColor(status: string): 'success' | 'warning' | 'error' {
    if (status === 'Accepted') return 'success';
    if (status === 'Pending' || status === 'Quoted') return 'warning';
    return 'error';
  }
}
