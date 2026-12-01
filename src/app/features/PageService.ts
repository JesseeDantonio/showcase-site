import { inject, Injectable } from '@angular/core';
import { isActive, Router } from '@angular/router';

@Injectable({ providedIn: 'root' })
export class PageService {
    private readonly router = inject(Router);

    readonly isHomePage = isActive('/', this.router, { paths: 'exact' });
    readonly isContactPage = isActive('/contact', this.router, { paths: 'exact' });
}