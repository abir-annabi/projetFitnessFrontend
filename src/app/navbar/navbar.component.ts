import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, RouterModule } from '@angular/router';
import { TranslateModule } from '@ngx-translate/core';
import { JwtService } from '../service/jwt.service';

@Component({
  selector: 'app-navbar',
  templateUrl: './navbar.component.html',
  styleUrls: ['./navbar.component.css'],
  standalone: true,
  imports: [CommonModule, RouterModule, TranslateModule]
})
export class NavbarComponent implements OnInit {
  isAdmin: boolean = false;
  showNavbar: boolean = true;
  userName: string = 'Admin';

  constructor(private router: Router, private jwtService: JwtService) {}

ngOnInit(): void {
  this.checkRole();
  this.getUserName();
  this.updateNavbarVisibility();

  this.router.events.subscribe(() => {
    this.updateNavbarVisibility();
  });
}


  checkRole(): void {
    const role = this.jwtService.getRole();
    this.isAdmin = role === 'ROLE_ADMIN';
  }

  getUserName(): void {
    const role = this.jwtService.getRole();
    if(role) {
      this.userName = role.replace('ROLE_', '');
    }
  }

  getUserInitials(): string {
    return this.userName ? this.userName.charAt(0).toUpperCase() : 'U';
  }

  getRoleDisplay(): string {
    return this.isAdmin ? 'Administrator' : 'User';
  }

  logout(): void {
    localStorage.clear(); 
    this.router.navigate(['/login']);
  }

updateNavbarVisibility(): void {
  const hiddenRoutes = ['/login', '/register'];

  const isLoggedIn = this.jwtService.getToken() !== null;

  // afficher navbar seulement si connecté ET pas sur login/register
  this.showNavbar = isLoggedIn && !hiddenRoutes.includes(this.router.url);
}

}