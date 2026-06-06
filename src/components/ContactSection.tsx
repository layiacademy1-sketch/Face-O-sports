import { useState, ChangeEvent, FormEvent } from "react";
import { Mail, Phone, MapPin, Send, CheckCircle2, MessageSquare, HelpCircle } from "lucide-react";
import { ContactMessage } from "../types";

export default function ContactSection() {
  const [formData, setFormData] = useState<ContactMessage>({
    name: "",
    email: "",
    phone: "",
    role: "Sportif",
    message: ""
  });
  
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [validationError, setValidationError] = useState("");

  const handleInputChange = (
    e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (validationError) setValidationError("");
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!formData.name.trim() || !formData.email.trim() || !formData.message.trim()) {
      setValidationError("Veuillez remplir tous les champs obligatoires (Nom, Email, Message).");
      return;
    }

    setIsSubmitting(true);
    
    // Simulate real database saving or email trigger
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSubmitted(true);
      // Reset form
      setFormData({
        name: "",
        email: "",
        phone: "",
        role: "Sportif",
        message: ""
      });
    }, 1200);
  };

  return (
    <section id="contact" className="py-24 bg-white text-slate-900 relative">
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        <div className="grid lg:grid-cols-12 gap-12 items-stretch">
          
          {/* Informational Column (Left) */}
          <div className="lg:col-span-5 flex flex-col justify-between space-y-8">
            <div className="space-y-6">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-blue-50 text-[#0038A8] text-xs font-mono font-bold uppercase tracking-widest">
                <HelpCircle size={12} className="text-[#0038A8] animate-pulse" />
                REJOIGNEZ LE MOUVEMENT
              </span>

              <h2 className="text-3xl md:text-5xl font-black text-slate-900 tracking-tight leading-none uppercase">
                Vous êtes sportif, club ou passionné ?
              </h2>

              <p className="text-slate-650 leading-relaxed text-sm md:text-base">
                Vous souhaitez partager votre parcours, présenter votre club ou proposer une interview ? Contactez{' '}
                <strong className="text-[#0038A8] font-bold">FACE O’ SPORTS</strong>.
                Notre équipe est toujours en quête d'histoires fortes et de profils singuliers motivés par le sport local.
              </p>

              {/* Quick bullet help points */}
              <div className="space-y-3 pt-2 text-xs md:text-sm text-slate-600">
                <div className="flex items-center gap-2.5">
                  <div className="w-5 h-5 rounded-full bg-[#0038A8]/10 text-[#0038A8] flex items-center justify-center font-bold text-[10px]">✓</div>
                  <span>Proposez un profil d'athlète (hier ou aujourd'hui)</span>
                </div>
                <div className="flex items-center gap-2.5">
                  <div className="w-5 h-5 rounded-full bg-[#0038A8]/10 text-[#0038A8] flex items-center justify-center font-bold text-[10px]">✓</div>
                  <span>Couverture de tournois et d'événements locaux</span>
                </div>
                <div className="flex items-center gap-2.5">
                  <div className="w-5 h-5 rounded-full bg-[#0038A8]/10 text-[#0038A8] flex items-center justify-center font-bold text-[10px]">✓</div>
                  <span>Partenariats médias et collaborations de clubs</span>
                </div>
              </div>
            </div>

            {/* Micro details contact card */}
            <div className="p-6 rounded-2xl bg-slate-50 border border-slate-100/80 space-y-4">
              <div className="flex items-center gap-3.5">
                <div className="p-2.5 rounded-xl bg-[#0038A8] text-white shadow-sm">
                  <Mail size={18} />
                </div>
                <div>
                  <p className="text-[10px] font-mono font-bold text-slate-400 uppercase tracking-widest">EMAIL DE COMPAGNE</p>
                  <p className="text-sm font-bold text-slate-800">contact@faceosports.fr</p>
                </div>
              </div>

              <div className="flex items-center gap-3.5">
                <div className="p-2.5 rounded-xl bg-[#0038A8] text-white shadow-sm">
                  <MapPin size={18} />
                </div>
                <div>
                  <p className="text-[10px] font-mono font-bold text-slate-400 uppercase tracking-widest">RÉGION ANCRE</p>
                  <p className="text-sm font-bold text-slate-800">Le Havre & Environs (76600)</p>
                </div>
              </div>
            </div>
          </div>

          {/* Interactive Form Column (Right) */}
          <div className="lg:col-span-7 flex">
            <div className="w-full bg-white text-slate-900 rounded-3xl p-6 md:p-8 shadow-sm border border-slate-200 flex flex-col justify-center">
              
              {isSubmitted ? (
                // Success animate block
                <div className="text-center py-10 px-4 space-y-6 animate-fade-in self-center justify-self-center">
                  <div className="w-16 h-16 rounded-full bg-[#0038A8] text-white flex items-center justify-center mx-auto shadow-lg shadow-blue-900/10">
                    <CheckCircle2 size={36} />
                  </div>
                  <div className="space-y-2">
                    <h3 className="text-2xl font-black uppercase tracking-tight text-slate-900">Message reçu !</h3>
                    <p className="text-sm text-slate-650 max-w-md mx-auto leading-relaxed">
                      Merci pour votre message. L'équipe de <strong>FACE O' SPORTS</strong> étudiera vos propositions avec grand intérêt sous 48 heures. Continuons à faire vivre la passion locale !
                    </p>
                  </div>
                  <button
                    onClick={() => setIsSubmitted(false)}
                    className="mt-4 px-6 py-2.5 rounded-xl bg-slate-100 text-slate-700 font-bold text-xs uppercase tracking-wider hover:bg-slate-200 transition-all cursor-pointer"
                  >
                    Envoyer un autre message
                  </button>
                </div>
              ) : (
                // Normal Form rendering
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div className="flex items-center gap-2 mb-2">
                    <MessageSquare className="text-[#0038A8]" size={18} />
                    <h3 className="font-bold text-lg text-slate-900">Nous écrire directement</h3>
                  </div>

                  {validationError && (
                    <div className="p-3.5 rounded-xl bg-red-50 border border-red-200 text-red-700 text-xs">
                      {validationError}
                    </div>
                  )}

                  <div className="grid sm:grid-cols-2 gap-4">
                    {/* Nom */}
                    <div className="space-y-1.5 animate-slide-up">
                      <label htmlFor="name" className="block text-[10px] uppercase font-mono tracking-widest text-slate-500 font-bold">
                        Votre nom complet <span className="text-red-500">*</span>
                      </label>
                      <input
                        type="text"
                        id="name"
                        name="name"
                        required
                        value={formData.name}
                        onChange={handleInputChange}
                        placeholder="Ex: Jean-Marc"
                        className="w-full bg-slate-50 text-slate-900 pl-4 pr-3 py-3 rounded-xl border border-slate-200 focus:outline-none focus:border-[#0038A8] text-sm transition-colors"
                      />
                    </div>

                    {/* Catégorie */}
                    <div className="space-y-1.5">
                      <label htmlFor="role" className="block text-[10px] uppercase font-mono tracking-widest text-slate-500 font-bold">
                        Vous êtes :
                      </label>
                      <select
                        id="role"
                        name="role"
                        value={formData.role}
                        onChange={handleInputChange}
                        className="w-full bg-slate-50 text-slate-900 pl-4 pr-3 py-3 rounded-xl border border-slate-200 focus:outline-none focus:border-[#0038A8] text-sm transition-colors cursor-pointer"
                      >
                        <option value="Sportif">Sportif / Athlète</option>
                        <option value="Club">Club / Association sportive</option>
                        <option value="Passionné">Passionné(e) de sport</option>
                        <option value="Autre">Autre contributeur</option>
                      </select>
                    </div>
                  </div>

                  <div className="grid sm:grid-cols-2 gap-4">
                    {/* Email */}
                    <div className="space-y-1.5">
                      <label htmlFor="email" className="block text-[10px] uppercase font-mono tracking-widest text-slate-500 font-bold">
                        Votre email <span className="text-red-500">*</span>
                      </label>
                      <input
                        type="email"
                        id="email"
                        name="email"
                        required
                        value={formData.email}
                        onChange={handleInputChange}
                        placeholder="Ex: jean-marc@adresse.fr"
                        className="w-full bg-slate-50 text-slate-900 pl-4 pr-3 py-3 rounded-xl border border-slate-200 focus:outline-none focus:border-[#0038A8] text-sm transition-colors"
                      />
                    </div>

                    {/* Téléphone */}
                    <div className="space-y-1.5">
                      <label htmlFor="phone" className="block text-[10px] uppercase font-mono tracking-widest text-slate-500 font-bold">
                        Votre téléphone (Optionnel)
                      </label>
                      <input
                        type="tel"
                        id="phone"
                        name="phone"
                        value={formData.phone}
                        onChange={handleInputChange}
                        placeholder="Ex: 06 12 34 56 78"
                        className="w-full bg-slate-50 text-slate-900 pl-4 pr-3 py-3 rounded-xl border border-slate-200 focus:outline-none focus:border-[#0038A8] text-sm transition-colors"
                      />
                    </div>
                  </div>

                  {/* Message */}
                  <div className="space-y-1.5">
                    <label htmlFor="message" className="block text-[10px] uppercase font-mono tracking-widest text-slate-500 font-bold">
                      Décrivez votre parcours / proposition <span className="text-red-500">*</span>
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      required
                      rows={4}
                      value={formData.message}
                      onChange={handleInputChange}
                      placeholder="Expliquez-nous brièvement pourquoi vous souhaitez contacter l'équipe de FACE O’ SPORTS..."
                      className="w-full bg-slate-50 text-slate-900 p-4 rounded-xl border border-slate-200 focus:outline-none focus:border-[#0038A8] text-sm transition-colors resize-none"
                    />
                  </div>

                  {/* Submit Button */}
                  <div className="text-right pt-2">
                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="w-full md:w-auto px-8 py-3.5 rounded-xl bg-[#0038A8] hover:bg-black text-white font-bold text-xs uppercase tracking-widest shadow-sm cursor-pointer disabled:opacity-50 transition-all flex items-center justify-center gap-2"
                    >
                      {isSubmitting ? (
                        <>
                          <div className="h-4 w-4 rounded-full border-2 border-white border-t-transparent animate-spin" />
                          <span>Envoi en cours...</span>
                        </>
                      ) : (
                        <>
                          <Send size={12} className="fill-white" />
                          <span>Nous contacter</span>
                        </>
                      )}
                    </button>
                  </div>
                </form>
              )}

            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
