import { getNamespace } from "cls-hooked";
import http from "http";

export class ResponseWrapper {
  public statusCode?: string;
  public status?: string;
  public message?: string;
  public reqMethod?: string;
  public pathUrl?: string;
  public data: any;
  public timeStamp: Date;

  constructor(data: any, statusCode?: string, message?: string) {
    const responseInterceptor = getNamespace("responseInterceptor");
    this.data = data;
    this.statusCode = statusCode ?? responseInterceptor?.get("statusCode");
    this.status = (http as any)[this.statusCode!];
    this.message = message || "";
    this.reqMethod = responseInterceptor?.get("reqMethod");
    this.pathUrl = responseInterceptor?.get("pathUrl");
    this.timeStamp = new Date();
  }
}
