import { Injectable } from '@angular/core';
import emailjs, { EmailJSResponseStatus } from '@emailjs/browser';

@Injectable({
  providedIn: 'root',
})
export class Email {

  constructor() { }

  sendEmail(formElement: HTMLFormElement): Promise<EmailJSResponseStatus> {
    const serviceId = 'service_t1qxlnc';
    const templateId = 'template_p0gj69n';
    const publicKey = 'UPE2FbcBO1VDnAUzE';

    return emailjs.sendForm(serviceId, templateId, formElement, publicKey);
  }
}
