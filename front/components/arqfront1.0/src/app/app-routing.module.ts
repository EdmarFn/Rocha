import { NgModule } from "@angular/core";
import { Routes, RouterModule } from "@angular/router";
import { AuthGuard } from "mtec-login-saga";

const routes: Routes = [
  {
    path: "exemplo-component",
    loadChildren: "./exemplo-component/bens-alienados.module#BensAlienadosModule",
    canActivate: [AuthGuard],
    canActivateChild: [AuthGuard]
  },
  {
    path: "publico/security",
    loadChildren: "./misc/quickstart-lib-lazy-loader.module#QuickstartLibLazyLoaderModule",
  }
];

@NgModule({
  imports: [RouterModule.forRoot(routes, { useHash: true })],
  exports: [RouterModule]
})
export class AppRoutingModule {}
