import { Injectable } from '@angular/core';

export interface ContactedCustomer {
  name: string;
  dateContacted: string;
  phone: string;
  email: string;
  status: 'New' | 'In Progress' | 'Converted';
}

export interface QuoteRequest {
  customer: string;
  requestDate: string;
  projectType: string;
  description: string;
  status: 'Pending' | 'Quoted' | 'Accepted' | 'Rejected';
}

@Injectable({ providedIn: 'root' })
export class CrmDataService {
  contactedCustomers: ContactedCustomer[] = [
    { name: 'ABC Builders', dateContacted: 'Feb 28, 2025', phone: '+91 98765 43210', email: 'contact@abcbuilders.com', status: 'New' },
    { name: 'XYZ Constructions', dateContacted: 'Feb 27, 2025', phone: '+91 91234 56789', email: 'info@xyzconst.com', status: 'In Progress' },
    { name: 'Prime Developers', dateContacted: 'Feb 26, 2025', phone: '+91 99887 66554', email: 'hello@primedev.com', status: 'Converted' },
    { name: 'Metro Infra', dateContacted: 'Feb 25, 2025', phone: '+91 97654 32109', email: 'enquiry@metroinfra.in', status: 'New' },
    { name: 'Green Projects', dateContacted: 'Feb 24, 2025', phone: '+91 96543 21098', email: 'projects@greenproj.com', status: 'In Progress' },
  ];

  quoteRequests: QuoteRequest[] = [
    { customer: 'ABC Builders', requestDate: 'Mar 1, 2025', projectType: 'MEP Installation', description: 'Commercial building', status: 'Pending' },
    { customer: 'Metro Infra', requestDate: 'Feb 28, 2025', projectType: 'HVAC', description: 'Office complex', status: 'Quoted' },
    { customer: 'Prime Developers', requestDate: 'Feb 27, 2025', projectType: 'Electrical', description: 'Residential tower', status: 'Accepted' },
    { customer: 'Green Projects', requestDate: 'Feb 26, 2025', projectType: 'Plumbing', description: 'Hospital project', status: 'Rejected' },
    { customer: 'XYZ Constructions', requestDate: 'Feb 25, 2025', projectType: 'Fire Safety', description: 'Warehouse', status: 'Pending' },
  ];

  get contactedCount(): number {
    return this.contactedCustomers.length;
  }

  get quotesRequestedCount(): number {
    return this.quoteRequests.length;
  }
}
