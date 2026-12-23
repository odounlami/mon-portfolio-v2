"use client";

import { useState, type FormEvent } from "react";
import { ArrowUpRight, GitBranch, Link2, Mail, Send } from "lucide-react";
import emailjs from "@emailjs/browser";

const EMAILJS_SERVICE_ID = "service_elud4sd";
const EMAILJS_TEMPLATE_ID = "template_7r1f8ub";
const EMAILJS_PUBLIC_KEY = "AGFMrNwp8HapisVIu";

type Status = "idle" | "sending" | "success" | "error";

export default function Contact() {
  const [status,setStatus]=useState<Status>("idle");
  async function submit(event:FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if(status==="sending") return;
    const form=event.currentTarget;
    const values=new FormData(form);
    if(values.get("website")) return;
    const name=String(values.get("name")??"").trim(), email=String(values.get("email")??"").trim(), message=String(values.get("message")??"").trim();
    if(!name||!email||!message){setStatus("error");return;}
    setStatus("sending");
    try {
      await emailjs.send(EMAILJS_SERVICE_ID,EMAILJS_TEMPLATE_ID,{name,email,message},{publicKey:EMAILJS_PUBLIC_KEY});
      form.reset();setStatus("success");
    } catch {setStatus("error");}
  }
  return (
    <section id="contact" className="portfolio-section section-slate contact-section" aria-labelledby="contact-title">
      <div className="site-container contact-grid">
        <div className="contact-copy">
          <h2 id="contact-title">Travaillons <span className="gradient-text">ensemble.</span></h2>
          <p>Un projet, une collaboration ou simplement une discussion autour du développement ? Écris-moi.</p>
          <div className="contact-links">
            <a href="mailto:oscarmoyede@gmail.com"><Mail size={22} aria-hidden="true"/><span><small>Email</small><strong>oscarmoyede@gmail.com</strong></span><ArrowUpRight size={19} aria-hidden="true"/></a>
            <a href="https://github.com/odounlami" target="_blank" rel="noopener noreferrer"><GitBranch size={22} aria-hidden="true"/><span><small>GitHub</small><strong>odounlami</strong></span><ArrowUpRight size={19} aria-hidden="true"/></a>
            <a href="https://www.linkedin.com/in/oscar-odounlami-5a6904348/" target="_blank" rel="noopener noreferrer"><Link2 size={22} aria-hidden="true"/><span><small>LinkedIn</small><strong>Oscar Odounlami</strong></span><ArrowUpRight size={19} aria-hidden="true"/></a>
          </div>
        </div>
        <form className="surface contact-form" onSubmit={submit}>
          <h3>Envoyer un message</h3>
          <div className="form-field"><label htmlFor="contact-name">Votre nom</label><input id="contact-name" name="name" autoComplete="name" maxLength={100} required placeholder="Nom et prénom" disabled={status==="sending"}/></div>
          <div className="form-field"><label htmlFor="contact-email">Votre email</label><input id="contact-email" type="email" name="email" autoComplete="email" maxLength={254} required placeholder="vous@exemple.com" disabled={status==="sending"}/></div>
          <div className="form-field"><label htmlFor="contact-message">Votre message</label><textarea id="contact-message" name="message" rows={5} maxLength={3000} required placeholder="Parlez-moi de votre projet..." disabled={status==="sending"}/></div>
          <div className="form-trap" aria-hidden="true"><label>Site internet<input name="website" tabIndex={-1} autoComplete="off"/></label></div>
          <button type="submit" className="button button-primary" disabled={status==="sending"}>{status==="sending"?"Envoi en cours…":"Envoyer le message"}<Send size={18} aria-hidden="true"/></button>
          <div role="status" aria-live="polite" className="form-status">
            {status==="success"&&<p className="status-success">Merci, votre message a bien été envoyé.</p>}
            {status==="error"&&<p className="status-error">L’envoi n’a pas abouti. Réessayez ou <a href="mailto:oscarmoyede@gmail.com">écrivez-moi directement</a>.</p>}
          </div>
          <p className="form-note">Vos coordonnées sont utilisées uniquement pour répondre à votre message.</p>
        </form>
      </div>
    </section>
  );
}
