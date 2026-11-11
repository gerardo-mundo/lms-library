import { provideHttpClient, withInterceptors } from "@angular/common/http";
import { ApplicationConfig, provideZoneChangeDetection } from "@angular/core";
import { provideAnimationsAsync } from "@angular/platform-browser/animations/async";
import {
    PreloadAllModules,
    provideRouter,
    withPreloading,
} from "@angular/router";

import Lara from "@primeng/themes/lara";
import { ConfirmationService, MessageService } from "primeng/api";
import { providePrimeNG } from "primeng/config";

import { authInterceptor } from "@core/auth/auth.interceptor";
import { routes } from "./app.routes";

// Repository DI — swap mock → HTTP here
import { BookRepository } from "@core/repositories/interfaces/book.repository";
import { LoanRepository } from "@core/repositories/interfaces/loan.repository";
import { PublicationRepository } from "@core/repositories/interfaces/publication.repository";
import { ThesisRepository } from "@core/repositories/interfaces/thesis.repository";
import { UserRepository } from "@core/repositories/interfaces/user.repository";

import { ApiBookRepository } from "@core/repositories/book.repository";
import { MockThesisRepository } from "@core/repositories/mock-thesis.repository";
import { MockLoanRepository } from "@core/repositories/mock/mock-loan.repository";
import { ApiPublicationRepository } from "@core/repositories/publication.repository";
import { MockUserRepository } from "@core/repositories/user.repository";

export const appConfig: ApplicationConfig = {
  providers: [
    provideZoneChangeDetection({ eventCoalescing: true }),
    provideRouter(routes, withPreloading(PreloadAllModules)),
    provideAnimationsAsync(),
    provideHttpClient(withInterceptors([authInterceptor])),
    providePrimeNG({
      theme: {
        preset: Lara,
        options: {
          darkModeSelector: ".dark-mode",
        },
      },
    }),
    MessageService,
    ConfirmationService,

    // Repository bindings — swap these for HTTP implementations
    { provide: BookRepository, useClass: ApiBookRepository },
    { provide: ThesisRepository, useClass: MockThesisRepository },
    { provide: PublicationRepository, useClass: ApiPublicationRepository },
    { provide: UserRepository, useClass: MockUserRepository },
    { provide: LoanRepository, useClass: MockLoanRepository },
  ],
};
