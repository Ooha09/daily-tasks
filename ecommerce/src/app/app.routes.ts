import { Routes } from '@angular/router';
import { Register } from './pages/register/register';
import { Login } from './pages/login/login';
import { Products } from './pages/products/products';
import { Contact } from './pages/contact/contact';
import { About } from './pages/about/about';
import { Cart } from './pages/cart/cart';
import { Dashboard } from './pages/dashboard/dashboard';

export const routes: Routes = [
{path:"",component:Register},
{path:"login", component:Login},
{path:"products", component:Products},
{path:"contact", component:Contact},
{path:"about", component:About},
{path:"cart", component:Cart},
{path:"dashboard", component:Dashboard},
];
