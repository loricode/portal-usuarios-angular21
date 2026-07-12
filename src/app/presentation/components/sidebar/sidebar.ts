import { Component, inject, Input } from '@angular/core';
import { Submodulo } from '../../../domain/models/menu/menu.model';
import { NgClass } from '@angular/common';
import { Router } from '@angular/router';

@Component({
  selector: 'app-sidebar',
  imports: [NgClass],
  templateUrl: './sidebar.html',
  styleUrl: './sidebar.css',
})
export class Sidebar {

  @Input("titleMenu") titleMenu = '';
  
  private router = inject(Router);

  subModules = [{
    submoduleId:'1',
    submoduleName:'Mis Cursos',
    open:false,
    options:[
      {
        optionId:'1',
        route:'admin/courses',
        icon:'fas fa-graduation-cap',
        optionName:'Cursos'
      }
    ]
  }]; 
  

  toggle(item: Submodulo):void {
   
    let itemIndex = this.subModules.findIndex(x => x.submoduleId === item.submoduleId)
   
    let copyArr = [...this.subModules];

    copyArr[itemIndex].open = !this.subModules[itemIndex].open;

    this.subModules = copyArr; 

  }

  goOption(route:string):void {
    this.router.navigateByUrl(route);
  }

  isActive(route: string): boolean {
    return this.router.url.includes(route);
  }

}