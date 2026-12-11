module.exports=[28120,a=>{"use strict";var b=a.i(37936),c=a.i(54757),c=c,d=c,e=c,f=c;let g=c.object({name:d.string().trim().regex(/^[a-zA-Z\s']{5,50}$/,"Le nom et le prénom ne doivent contenir que des lettres, des espaces ou des apostrophes (') et avoir entre 5 et 50 caractères"),email:e.email("L'adresse email n'est pas valide").min(1,"Votre adresse email est requis"),phone:d.string().trim().min(1,"Votre contact est requis").regex(/^\+\d(\s?\d)*$/,"Le contact n'est pas valide"),company:d.string().trim().regex(/^[a-zA-Z\s']*$/,"Le nom de votre entreprise ne doit contenir que des lettres.").default(""),subject:f.enum(["Demande d'information","Projet immobilier","Services hôteliers","Tourisme","Partenariat","Autre"],"L'objet n'est pas valide"),content:d.string().trim().min(1,"Votre message est requis").min(10,"Votre message doit contenir au moins 20 caractères").max(200,"Votre message ne peut pas dépasser 200 caractères")});var h=a.i(92949),i=a.i(13095);let j=process.env.SMTP_USER,k=process.env.SMTP_PASS;function l(a){return a.replace(/[&<>"']/g,a=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[a])}async function m(a,b){let c=g.safeParse({name:b.get("name"),email:b.get("email"),phone:b.get("phone"),company:b.get("company"),subject:b.get("subject"),content:b.get("content")});if(!c.success)return console.log("ERREURS ZOD :",JSON.stringify(c.error.flatten().fieldErrors,null,2)),console.log("DONNÉES REÇUES :",Object.fromEntries(b.entries())),{errors:c.error.flatten().fieldErrors,message:"Veuillez corriger les erreurs de validation."};if(!j||!k)return console.error(j),{message:"Erreur de configuration du serveur."};try{let a=c.data,b=l(a.name),d=l(a.email),e=l(a.phone||""),f=l(a.company||""),g=l(a.subject),i=l(a.content).replace(/\n/g,"<br>"),j=`
  <div style="font-family: Arial, sans-serif; line-height: 1.6; color: #333; max-width: 600px; margin: 0 auto;">
    <h2 style="color: #081c22; border-bottom: 3px solid #081c22; padding-bottom: 10px;">
      Nouveau message depuis le formulaire de contact
    </h2>
    
    <table style="width: 100%; border-collapse: collapse; margin: 20px 0;">
      <tr>
        <td style="padding: 8px 0; width: 120px;"><strong>Nom :</strong></td>
        <td style="padding: 8px 0;">${b}</td>
      </tr>
      <tr>
        <td style="padding: 8px 0;"><strong>Email :</strong></td>
        <td style="padding: 8px 0;">
          <a href="mailto:${d}" style="color: #081c22; text-decoration: none;">
            ${d}
          </a>
        </td>
      </tr>
      <tr>
        <td style="padding: 8px 0;"><strong>T\xe9l\xe9phone :</strong></td>
        <td style="padding: 8px 0;">
          ${e?`<a href="tel:${e}" style="color: #081c22; text-decoration: none;">${a.phone}</a>`:'<span style="color: #999;">Non renseigné</span>'}
        </td>
      </tr>
      <tr>
        <td style="padding: 8px 0;"><strong>Entreprise :</strong></td>
        <td style="padding: 8px 0;">
          ${f||'<span style="color: #999;">Non renseignée</span>'}
        </td>
      </tr>
      <tr>
        <td style="padding: 8px 0;"><strong>Sujet :</strong></td>
        <td style="padding: 8px 0;">
          <span style="background: #1a5f7a; color: #fff; padding: 4px 10px; border-radius: 4px; font-size: 0.9em;">
            ${g}
          </span>
        </td>
      </tr>
    </table>
    
    <hr style="border: none; border-top: 2px solid #e5e7eb; margin: 25px 0;" />
    
    <div style="margin: 20px 0;">
      <p style="margin: 0 0 10px 0;"><strong style="font-size: 1.1em; color: #081c22;">Message :</strong></p>
      <div style="padding: 15px; background: #f9fafb; border-left: 4px solid #081c22; border-radius: 4px; white-space: pre-wrap;">
${i.replace(/\n/g,"<br>")}
      </div>
    </div>
    
    <footer style="margin-top: 30px; padding-top: 20px; border-top: 1px solid #e5e7eb; font-size: 0.85em; color: #6b7280; text-align: center;">
      <p style="margin: 5px 0;">Ceci est un email automatique envoy\xe9 depuis le site <strong>HORTYDE</strong></p>
      <p style="margin: 5px 0; color: #9ca3af;">Re\xe7u le ${new Date().toLocaleString("fr-FR",{dateStyle:"long",timeStyle:"short"})}</p>
    </footer>
  </div>
`,k=h.f.createTransport({host:"mail.was-groups.com",port:587,secure:!1,auth:{user:process.env.SMTP_USER,pass:process.env.SMTP_PASS}});return await k.sendMail({from:`"HORTYDE Contact" <${process.env.SMTP_USER}>`,replyTo:a.email,to:"info.hortyde@was-groups.com, dg@was-groups.com, rmarketing@was-groups.com, dcm@was-groups.com, rinfo@was-groups.com",subject:a.subject,html:j}),{message:"Message envoyé !. Nous vous répondrons dans les plus brefs délais."}}catch(a){return console.error("SEND EMAIL ERROR:",a),{message:"Echec de l'envoi de votre message. Merci de réessayer."}}}(0,i.ensureServerEntryExports)([m]),(0,b.registerServerReference)(m,"6086cbf91dbdb5f5be8d8af32890fcc49fce2d0dd7",null);var n=a.i(26787);a.s(["605b3ea4a58c4ada87bbc7fa44affb8fe2d3711aab",()=>n.f,"6086cbf91dbdb5f5be8d8af32890fcc49fce2d0dd7",0,m],28120)}];

//# sourceMappingURL=_next-internal_server_app_contact_page_actions_mjs_0tjnksya87jyx._.js.map