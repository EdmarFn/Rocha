// import { Injectable } from "@angular/core";
// import { Observable } from "rxjs";
// import { Subject } from "rxjs";
// import { of, timer } from "rxjs";

// import {
//   Http,
//   XHRBackend,
//   RequestOptions,
//   Request,
//   RequestOptionsArgs,
//   Response,
//   Headers
// } from "@angular/http";
// import { switchMap, map } from "rxjs/operators";
// declare var $: any;

// @Injectable()
// export class HttpService extends Http {
//   private pendingRequests: number = 0;
//   public pendingRequestsSubject: Subject<Number> = new Subject<Number>();
//   public showLoading: Boolean = false;
//   constructor(backend: XHRBackend, defaultOptions: RequestOptions) {
//     super(backend, defaultOptions);
//   }

//   request(url: Request, options?: RequestOptionsArgs): Observable<Response> {
//     // tslint:disable-next-line:max-line-length
//     // let token: string = window.localStorage.getItem("token");
//     // let token = 'eyJ0eXAiOiJKV1QiLCJhbGciOiJIUzI1NiJ9.eyJkb2MiOiI3MTY2NDgxNTEwNCIsImV4cCI6MTUzNzc2MjQ3NSwiaWF0IjoxNTM3NzE5Mjc1LCJub20iOiJBbmEgS2Fyb2xpbmEgZG9zIFNhbnRvcyJ9.BzwJMvCMn2GEQ2vpN-2o02Ef44GlyFNe6Xf8eo_MdJE';
//     let token: string = window.localStorage.getItem("token");
//     if (token === null) {
//       token = "";
//     }
//     if(url.url.indexOf('https://viacep.com.br') == -1) {
//       url.headers.append("Authorization", token);
//     }
//     this.pendingRequestsSubject.next(++this.pendingRequests);
//     return this.intercept(super.request(url, options));
//   }

//   intercept(observable: Observable<Response>): Observable<Response> {
//     console.log("In the intercept routine..");
//     let promise = observable.toPromise().then(res => {
//       // var retornoTimer = timer(0);
//       //   retornoTimer.subscribe(t => {
//       this.pendingRequestsSubject.next(--this.pendingRequests);
//       // });

//       return res;
//     });
//     observable.toPromise = () => {
//       return promise;
//     };
//     // observable.map((res) => {
//     //      console.log("FOOOOOI?.")
//     //   return res;
//     // });

//     // observable.toPromise().then(response => {
//     //   return response;
//     // }, error => error);
//     // observable.subscribe(response => {
//     //   console.log("Finally.. delaying, though.")

//     // return response;
//     // });
//     // observable.pipe(tap((res: Response) => {
//     //   console.log("Response: " + res);
//     // }, (err: any) => {
//     //   console.log("Caught error: " + err);
//     // }), catchError(err => {
//     //   console.log("Caught error: " + err);
//     //   return of(err);
//     // }), finalize(() => {
//     //   console.log("Finally.. delaying, though.")
//     //   var retornoTimer = timer(0);
//     //   retornoTimer.subscribe(t => {
//     //     this.pendingRequestsSubject.next(--this.pendingRequests);
//     //   });
//     // }));
//     return observable;
//   }
// }
