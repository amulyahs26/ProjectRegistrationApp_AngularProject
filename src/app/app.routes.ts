import { Routes } from '@angular/router';
import { HomeComponent } from './pages/home/home.component';
import { LoginComponent } from './pages/login/login.component';
import { RegisterComponent } from './pages/register/register.component';
import { DashboardComponent } from './pages/dashboard/dashboard.component';
import { ProjectsComponent } from './pages/projects/projects.component';
import { StudentsComponent } from './pages/students/students.component';
import { SubmitProjectComponent } from './pages/submit-project/submit-project.component';
import { AdminLoginComponent } from './pages/admin-login/admin-login.component';
import { AdminDasboardComponent } from './pages/admin-dasboard/admin-dasboard.component';
import { CompetationComponent } from './pages/competation/competation.component';


export const routes: Routes = [
    {
        path:'',
        redirectTo:'home',
        pathMatch:'full'
    },
    {
        path:'home',
        component:HomeComponent
    },
    {
        path:'login',
        component:LoginComponent
    },
    {
        path:'register',
        component:RegisterComponent
    },
    {
        path:'dashboard',
        component:DashboardComponent
    },
    {
        path:'allprojects',
        component:ProjectsComponent
    },
    {
        path:'students',
        component:StudentsComponent
    },
    {
        path:'submitProjects',
        component:SubmitProjectComponent
    },
    {
        path:'adminlogin',
        component:AdminLoginComponent
    },
    {
        path:'admindashboard',
        component:AdminDasboardComponent
    },
    {
        path:'competations',
        component:CompetationComponent
    }
];
