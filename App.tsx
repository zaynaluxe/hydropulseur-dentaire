import React, { useState, useEffect } from 'react';
import { 
  CheckCircle, 
  Star, 
  ShieldCheck, 
  Truck, 
  RotateCcw, 
  Droplets, 
  ShoppingBag,
  Menu,
  Clock,
  ThumbsUp,
  User,
  Phone,
  MapPin,
  Minus,
  Plus,
  Loader2
} from 'lucide-react';

// --- Assets ---
const IMAGES = {
  main: "https://i.imgur.com/inTC43B.png",
  benefit1: "https://i.imgur.com/69VSydJ.png",
  benefit2_hero: "https://i.imgur.com/3CP3IC7.png", 
  benefit2_section: "https://i.imgur.com/J4UXYs8.jpeg", 
  benefit3_hero: "https://i.imgur.com/C9CgTwm.png", 
  benefit3_section: "https://i.imgur.com/e23T7FP.jpeg", 
  benefit4_hero: "https://i.imgur.com/mAy1eeV.png", 
  benefit4_section: "https://i.imgur.com/Fd4iDcr.jpeg" 
};

// --- Constants ---
const UNIT_PRICE = 249;
const GOOGLE_SCRIPT_URL = "https://script.google.com/macros/s/AKfycbzT4nPpyLgZUTxxVxS1JO2GXDjDmqq6sjZ4IBDLXAvuFys0EQGBU78T-tJeGQXZyAZPrA/exec";

// --- Types ---
interface Testimonial {
  name: string;
  rating: number;
  text: string;
  date: string;
}

interface FAQItem {
  question: string;
  answer: string;
}

// --- Components ---

const Header: React.FC = () => (
  <header className="sticky top-0 z-50 bg-white border-b border-gray-100 shadow-sm">
    <div className="bg-primary text-white text-center py-2 text-xs font-bold uppercase tracking-wider">
      Livraison Gratuite | Paiement à la Livraison
    </div>
    <div className="max-w-7xl mx-auto px-4 py-4 grid grid-cols-3 items-center">
      <div className="flex justify-start">
        <Menu className="w-6 h-6 text-gray-700 cursor-pointer hover:text-primary transition-colors" />
      </div>
      <div className="flex justify-center">
        <h1 className="text-2xl font-extrabold tracking-tight text-primary brand-font">ZIMZO</h1>
      </div>
      <div className="flex justify-end">
        <ShoppingBag className="w-6 h-6 text-gray-700 cursor-pointer hover:text-primary transition-colors" />
      </div>
    </div>
  </header>
);

const OrderForm: React.FC = () => {
  const [quantity, setQuantity] = useState(1);
  const [formData, setFormData] = useState({
    nom: '',
    telephone: '',
    ville: ''
  });
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');

  const totalPrice = quantity * UNIT_PRICE;

  const increment = () => setQuantity(prev => prev + 1);
  const decrement = () => setQuantity(prev => (prev > 1 ? prev - 1 : 1));

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.nom || !formData.telephone || !formData.ville) {
      alert("Veuillez remplir tous les champs.");
      return;
    }

    setStatus('loading');

    // Nettoyage et formatage du téléphone pour s'assurer qu'il commence par 0
    let cleanPhone = formData.telephone.trim();
    if (cleanPhone && !cleanPhone.startsWith('0')) {
      cleanPhone = '0' + cleanPhone;
    }

    // L'astuce de l'apostrophe (') au début force Google Sheets à traiter la valeur comme du TEXTE
    // et donc à ne pas supprimer le "0" au début s'il considère la colonne comme un nombre.
    const finalPhoneForSheet = "'" + cleanPhone;

    // Construction du payload JSON avec les clés correspondant EXACTEMENT aux colonnes de la Google Sheet
    // Colonnes : nom, telephone, ville, qte, date
    const payload = {
      nom: formData.nom,
      telephone: finalPhoneForSheet, 
      ville: formData.ville,
      qte: quantity, 
      date: new Date().toLocaleString('fr-FR'),
      total: totalPrice,
      produit: "Hydropulseur Dentaire Zimzo"
    };

    try {
      await fetch(GOOGLE_SCRIPT_URL, {
        method: 'POST',
        mode: 'no-cors',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(payload),
      });
      
      setStatus('success');
      setFormData({ nom: '', telephone: '', ville: '' });
      setQuantity(1);
    } catch (error) {
      console.error("Erreur d'envoi Google Sheets:", error);
      setStatus('error');
    }
  };

  if (status === 'success') {
    return (
      <div className="bg-green-50 p-8 rounded-2xl border-2 border-green-200 text-center space-y-4 animate-in fade-in zoom-in duration-500">
        <div className="flex justify-center">
          <CheckCircle className="w-16 h-16 text-green-500" />
        </div>
        <h3 className="text-2xl font-bold text-green-800 brand-font">Commande Réussie !</h3>
        <p className="text-green-700">Merci pour votre confiance. Notre équipe vous appellera dans les prochaines heures pour confirmer votre commande et l'adresse de livraison.</p>
        <button 
          onClick={() => setStatus('idle')}
          className="bg-green-600 text-white px-8 py-3 rounded-xl font-bold hover:bg-green-700 transition-all shadow-md active:scale-95"
        >
          Nouvelle Commande
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="bg-white p-6 rounded-2xl border-2 border-primary/20 shadow-xl space-y-5 text-left">
      <h3 className="text-lg font-bold text-gray-900 brand-font flex items-center gap-2">
        <ShoppingBag className="w-5 h-5 text-primary" /> Détails de votre commande :
      </h3>
      
      <div className="space-y-4">
        <div className="relative">
          <User className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
          <input 
            type="text" 
            name="nom"
            required
            value={formData.nom}
            onChange={handleInputChange}
            placeholder="Nom et Prénom" 
            className="w-full pl-10 pr-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-primary focus:border-transparent outline-none transition-all"
          />
        </div>
        <div className="relative">
          <Phone className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
          <input 
            type="tel" 
            name="telephone"
            required
            value={formData.telephone}
            onChange={handleInputChange}
            placeholder="Numéro de Téléphone (ex: 06...)" 
            className="w-full pl-10 pr-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-primary focus:border-transparent outline-none transition-all"
          />
        </div>
        <div className="relative">
          <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
          <input 
            type="text" 
            name="ville"
            required
            value={formData.ville}
            onChange={handleInputChange}
            placeholder="Votre Ville" 
            className="w-full pl-10 pr-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-primary focus:border-transparent outline-none transition-all"
          />
        </div>

        {/* Quantity Selection */}
        <div className="bg-gray-50 p-4 rounded-xl border border-gray-200 space-y-3">
          <div className="flex items-center justify-between">
            <span className="font-bold text-gray-700">Quantité désirée (qte) :</span>
            <div className="flex items-center gap-4">
              <button 
                onClick={decrement}
                className="w-10 h-10 flex items-center justify-center bg-white border border-gray-300 rounded-full hover:bg-gray-100 transition-colors shadow-sm active:scale-90"
                type="button"
              >
                <Minus className="w-5 h-5 text-gray-600" />
              </button>
              <span className="text-xl font-bold w-6 text-center">{quantity}</span>
              <button 
                onClick={increment}
                className="w-10 h-10 flex items-center justify-center bg-white border border-gray-300 rounded-full hover:bg-gray-100 transition-colors shadow-sm active:scale-90"
                type="button"
              >
                <Plus className="w-5 h-5 text-gray-600" />
              </button>
            </div>
          </div>
          
          <div className="pt-2 border-t border-gray-200 flex justify-between items-center">
            <span className="text-gray-500 font-medium">Total à payer :</span>
            <div className="text-right">
                <span className="text-2xl font-black text-primary">{totalPrice} DH</span>
                <p className="text-[10px] text-green-600 font-bold uppercase">Livraison Gratuite incluse</p>
            </div>
          </div>
        </div>
      </div>
      
      <button 
        type="submit"
        disabled={status === 'loading'}
        className="w-full bg-primary hover:bg-blue-700 text-white py-5 rounded-xl font-bold text-xl shadow-lg transform transition hover:scale-[1.01] active:scale-95 animate-cta flex items-center justify-center gap-3 disabled:opacity-70 disabled:cursor-not-allowed"
      >
        {status === 'loading' ? (
          <><Loader2 className="w-6 h-6 animate-spin" /> ENVOI EN COURS...</>
        ) : (
          <>COMMANDER MAINTENANT</>
        )}
      </button>

      {status === 'error' && (
        <p className="text-red-500 text-sm text-center font-bold bg-red-50 p-2 rounded-lg">Erreur de connexion. Veuillez réessayer.</p>
      )}

      <p className="text-center text-[10px] text-gray-400 font-medium italic">
        Paiement sécurisé à la réception du colis.
      </p>
    </form>
  );
};

const Hero: React.FC = () => {
  const allImages = [IMAGES.main, IMAGES.benefit1, IMAGES.benefit2_hero, IMAGES.benefit3_hero, IMAGES.benefit4_hero];
  const [activeImage, setActiveImage] = useState(IMAGES.main);

  return (
    <section className="bg-white py-12 lg:py-20">
      <div className="max-w-7xl mx-auto px-4 grid lg:grid-cols-2 gap-12 items-center">
        {/* Visual Part */}
        <div className="relative group">
          <div className="rounded-2xl overflow-hidden bg-gray-50 aspect-square flex items-center justify-center border border-gray-100 transition-all duration-300">
            <img 
              src={activeImage} 
              alt="Hydropulseur Dentaire Zimzo" 
              className="w-full h-full object-contain p-4 transition-all duration-500"
            />
          </div>
          <div className="grid grid-cols-5 gap-2 mt-4">
            {allImages.map((img, i) => (
              <div 
                key={i} 
                onClick={() => setActiveImage(img)}
                className={`rounded-lg overflow-hidden border-2 cursor-pointer transition-all aspect-square bg-gray-50 ${activeImage === img ? 'border-primary' : 'border-transparent hover:border-blue-200'}`}
              >
                <img src={img} alt={`Miniature ${i}`} className="w-full h-full object-cover" />
              </div>
            ))}
          </div>
        </div>

        {/* Content Part */}
        <div className="space-y-6">
          <div className="flex items-center gap-2 mb-2">
            <div className="flex text-yellow-400">
              {[...Array(5)].map((_, i) => <Star key={i} className="w-4 h-4 fill-current" />)}
            </div>
            <span className="text-sm font-medium text-gray-500 underline">128 avis vérifiés</span>
          </div>
          
          <h2 className="text-3xl md:text-5xl font-black text-gray-900 leading-tight brand-font">
            Obtenez un nettoyage de dentiste... <br/>
            <span className="text-primary italic">sans sortir de chez vous !</span>
          </h2>
          
          <p className="text-lg text-gray-600 leading-relaxed italic">
            Votre brosse à dents ne nettoie que 60% de vos dents. L'Hydropulseur Portable 4-en-1 élimine la plaque là où le fil dentaire ne passe pas.
          </p>

          <div className="bg-blue-50 p-4 rounded-xl border border-blue-100 flex items-center gap-4">
            <div className="text-3xl font-bold text-primary">{UNIT_PRICE} DH</div>
            <div className="text-lg text-gray-400 line-through">400 DH</div>
            <div className="bg-red-500 text-white text-xs font-bold px-2 py-1 rounded">-38%</div>
          </div>

          <OrderForm />

          <div className="grid grid-cols-3 gap-4 pt-4">
            <div className="flex flex-col items-center text-center gap-1">
              <ShieldCheck className="w-6 h-6 text-green-600" />
              <span className="text-[10px] font-bold uppercase">Garantie 1 An</span>
            </div>
            <div className="flex flex-col items-center text-center gap-1">
              <Truck className="w-6 h-6 text-blue-600" />
              <span className="text-[10px] font-bold uppercase">Livraison 24/48h</span>
            </div>
            <div className="flex flex-col items-center text-center gap-1">
              <RotateCcw className="w-6 h-6 text-orange-600" />
              <span className="text-[10px] font-bold uppercase">Satisfait ou Remboursé</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

const ProblemSolution: React.FC = () => (
  <section className="py-20 bg-gray-900 text-white">
    <div className="max-w-4xl mx-auto px-4 text-center">
      <h3 className="text-3xl font-bold mb-8 brand-font">Le saviez-vous ?</h3>
      <div className="grid md:grid-cols-2 gap-12 items-center">
        <div className="space-y-4">
          <div className="text-5xl font-black text-red-500">60%</div>
          <p className="text-xl text-gray-300">C'est tout ce que nettoie une brosse à dents classique. Les 40% restants se transforment en tartre, caries et gingivites.</p>
        </div>
        <div className="space-y-4 border-l border-gray-700 pl-8">
          <div className="text-5xl font-black text-green-500">99.9%</div>
          <p className="text-xl text-gray-300">De la plaque dentaire est éliminée grâce à la puissance du jet pulsé de notre hydropulseur portable.</p>
        </div>
      </div>
    </div>
  </section>
);

const Benefits: React.FC = () => {
  const benefits = [
    { 
      title: "Sourire Éclatant", 
      desc: "Élimine les taches de café, thé et tabac en profondeur.", 
      icon: <Star className="w-8 h-8"/>,
      image: IMAGES.benefit1
    },
    { 
      title: "Gencives Saines", 
      desc: "Masse les gencives pour stimuler la circulation sanguine.", 
      icon: <Droplets className="w-8 h-8"/>,
      image: IMAGES.benefit2_section
    },
    { 
      title: "Haleine Fraiche", 
      desc: "Élimine les bactéries responsables des mauvaises odeurs.", 
      icon: <ThumbsUp className="w-8 h-8"/>,
      image: IMAGES.benefit3_section
    },
    { 
      title: "Spécial Appareils", 
      desc: "Idéal pour les bagues et implants où le fil ne passe pas.", 
      icon: <ShieldCheck className="w-8 h-8"/>,
      image: IMAGES.benefit4_section
    },
  ];

  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4">
        <h3 className="text-3xl font-bold text-center mb-16 brand-font">Pourquoi choisir l'Hydropulseur Zimzo ?</h3>
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {benefits.map((b, i) => (
            <div key={i} className="flex flex-col h-full rounded-2xl bg-gray-50 hover:bg-white hover:shadow-xl transition-all group overflow-hidden border border-transparent hover:border-blue-100">
              <div className="p-8 pb-4">
                <div className="text-primary mb-6 transform group-hover:scale-110 transition-transform">{b.icon}</div>
                <h4 className="text-xl font-bold mb-4 brand-font">{b.title}</h4>
                <p className="text-gray-600 italic text-sm mb-6">{b.desc}</p>
              </div>
              <div className="mt-auto px-6 pb-6">
                <img 
                  src={b.image} 
                  alt={b.title} 
                  className="w-full h-48 object-cover rounded-xl shadow-sm transform transition group-hover:scale-[1.03]" 
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

const Features: React.FC = () => (
  <section id="features" className="py-20 bg-gray-50 overflow-hidden">
    <div className="max-w-7xl mx-auto px-4">
      <div className="grid lg:grid-cols-2 gap-16 items-center">
        <div>
          <h3 className="text-3xl font-bold mb-8 brand-font">Une technologie avancée pour votre hygiène</h3>
          <ul className="space-y-6">
            <li className="flex gap-4">
              <div className="flex-shrink-0 w-12 h-12 rounded-full bg-blue-100 flex items-center justify-center text-primary font-bold">1</div>
              <div>
                <h4 className="font-bold text-lg brand-font">3 Modes de Pression</h4>
                <p className="text-gray-600">Soft (Gencives sensibles), Normal (Nettoyage quotidien) et Pulse (Massage revitalisant).</p>
              </div>
            </li>
            <li className="flex gap-4">
              <div className="flex-shrink-0 w-12 h-12 rounded-full bg-blue-100 flex items-center justify-center text-primary font-bold">2</div>
              <div>
                <h4 className="font-bold text-lg brand-font">4 Embouts Inclus</h4>
                <p className="text-gray-600">Standard, Orthodontique (bagues), Parodontal (poches) et Gratte-langue.</p>
              </div>
            </li>
            <li className="flex gap-4">
              <div className="flex-shrink-0 w-12 h-12 rounded-full bg-blue-100 flex items-center justify-center text-primary font-bold">3</div>
              <div>
                <h4 className="font-bold text-lg brand-font">100% Étanche (IPX7)</h4>
                <p className="text-gray-600">Utilisez-le en toute sécurité sous la douche pour un gain de temps maximal.</p>
              </div>
            </li>
            <li className="flex gap-4">
              <div className="flex-shrink-0 w-12 h-12 rounded-full bg-blue-100 flex items-center justify-center text-primary font-bold">4</div>
              <div>
                <h4 className="font-bold text-lg brand-font">Autonomie 21 Jours</h4>
                <p className="text-gray-600">Batterie rechargeable par USB. Parfait pour les voyages et déplacements.</p>
              </div>
            </li>
          </ul>
        </div>
        <div className="relative">
          <img 
            src={IMAGES.main} 
            alt="Product Details" 
            className="rounded-3xl shadow-2xl relative z-10 bg-white p-8"
          />
          <div className="absolute -top-10 -right-10 w-40 h-40 bg-blue-100 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-pulse"></div>
          <div className="absolute -bottom-10 -left-10 w-40 h-40 bg-purple-100 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-pulse"></div>
        </div>
      </div>
    </div>
  </section>
);

const SocialProof: React.FC = () => {
  const reviews: Testimonial[] = [
    { name: "Sami B.", rating: 5, date: "Il y a 2 jours", text: "Franchement bluffé par la puissance. J'ai des bagues et c'est le seul truc qui nettoie vraiment tout. Livraison rapide à Casa." },
    { name: "Leila M.", rating: 5, date: "Il y a 5 jours", text: "Mes gencives ne saignent plus. Le mode Soft est super doux. Je recommande vivement." },
    { name: "Youssef T.", rating: 4, date: "Il y a 1 semaine", text: "Top pour le prix. Réservoir suffisant pour un lavage complet. Produit de qualité." },
  ];

  return (
    <section id="reviews" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4">
        <h3 className="text-3xl font-bold text-center mb-16 brand-font">Ce que disent nos clients</h3>
        <div className="grid md:grid-cols-3 gap-8">
          {reviews.map((r, i) => (
            <div key={i} className="p-6 rounded-xl border border-gray-100 shadow-sm">
              <div className="flex text-yellow-400 mb-4">
                {[...Array(r.rating)].map((_, i) => <Star key={i} className="w-4 h-4 fill-current" />)}
              </div>
              <p className="text-gray-700 italic mb-6">"{r.text}"</p>
              <div className="flex justify-between items-center text-sm font-medium">
                <span className="text-gray-900">{r.name}</span>
                <span className="text-gray-400">{r.date}</span>
              </div>
              <div className="flex items-center gap-1 mt-2 text-green-600 text-[10px] font-bold uppercase">
                <CheckCircle className="w-3 h-3" /> Achat Vérifié
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

const FAQ: React.FC = () => {
  const faqs: FAQItem[] = [
    { question: "Est-ce que ça fait mal aux gencives ?", answer: "Non. Si vous avez les gencives sensibles, commencez par le mode 'Soft'. L'eau est beaucoup plus douce que le fil dentaire qui peut parfois couper." },
    { question: "Convient-il aux appareils dentaires ?", answer: "Absolument ! C'est l'outil indispensable. L'embout orthodontique spécial permet de nettoyer autour des brackets sans effort." },
    { question: "Comment se recharge-t-il ?", answer: "Il se branche simplement via le câble USB fourni. Une charge complète de 4h dure environ 3 semaines en utilisation normale." },
    { question: "Quelle est la capacité du réservoir ?", answer: "Le réservoir fait 220ml, ce qui est idéal pour un nettoyage complet des dents du haut et du bas sans avoir à le remplir 3 fois." },
  ];

  return (
    <section id="faq" className="py-20 bg-gray-50">
      <div className="max-w-3xl mx-auto px-4">
        <h3 className="text-3xl font-bold text-center mb-12 brand-font">Questions Fréquentes</h3>
        <div className="space-y-6">
          {faqs.map((faq, i) => (
            <div key={i} className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
              <h4 className="font-bold text-gray-900 text-lg mb-3 flex items-start gap-3 brand-font">
                <span className="mt-1.5 flex-shrink-0 w-2 h-2 bg-primary rounded-full"></span>
                {faq.question}
              </h4>
              <p className="text-gray-600 leading-relaxed pl-5 border-l-2 border-blue-50 ml-1 italic">
                {faq.answer}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

const Footer: React.FC = () => (
  <footer className="bg-white border-t border-gray-100 py-12">
    <div className="max-w-7xl mx-auto px-4 grid md:grid-cols-4 gap-8">
      <div className="space-y-4">
        <h4 className="text-xl font-bold text-primary brand-font">ZIMZO</h4>
        <p className="text-sm text-gray-500 leading-relaxed italic">Spécialiste de l'hygiène dentaire connectée et innovante pour un sourire radieux au quotidien.</p>
      </div>
      <div>
        <h5 className="font-bold mb-4 brand-font">Support</h5>
        <ul className="text-sm text-gray-600 space-y-2">
          <li><a href="#" className="hover:text-primary">Contactez-nous</a></li>
          <li><a href="#" className="hover:text-primary">Suivi de commande</a></li>
          <li><a href="#" className="hover:text-primary">FAQ</a></li>
        </ul>
      </div>
      <div>
        <h5 className="font-bold mb-4 brand-font">Légal</h5>
        <ul className="text-sm text-gray-600 space-y-2">
          <li><a href="#" className="hover:text-primary">Mentions Légales</a></li>
          <li><a href="#" className="hover:text-primary">Politique de Confidentialité</a></li>
          <li><a href="#" className="hover:text-primary">CGV</a></li>
        </ul>
      </div>
      <div>
        <h5 className="font-bold mb-4 brand-font">Paiement Sécurisé</h5>
        <div className="flex gap-2">
           <img src="https://upload.wikimedia.org/wikipedia/commons/5/5e/Visa_Inc._logo.svg" alt="Visa" className="h-4" />
           <img src="https://upload.wikimedia.org/wikipedia/commons/2/2a/Mastercard-logo.svg" alt="Mastercard" className="h-6" />
        </div>
      </div>
    </div>
    <div className="mt-12 text-center text-xs text-gray-400">
      © 2024 Zimzo Dentaire. Tous droits réservés.
    </div>
  </footer>
);

const FloatingCTA: React.FC = () => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const toggleVisibility = () => {
      if (window.pageYOffset > 500) {
        setIsVisible(true);
      } else {
        setIsVisible(false);
      }
    };
    window.addEventListener("scroll", toggleVisibility);
    return () => window.removeEventListener("scroll", toggleVisibility);
  }, []);

  if (!isVisible) return null;

  return (
    <div className="fixed bottom-4 left-4 right-4 z-50 md:hidden animate-slideUp">
      <button className="w-full bg-primary text-white py-4 rounded-xl font-bold shadow-2xl flex items-center justify-center gap-2">
        COMMANDER - {UNIT_PRICE} DH <ShoppingBag className="w-5 h-5" />
      </button>
    </div>
  );
};

const App: React.FC = () => {
  return (
    <div className="min-h-screen">
      <Header />
      <Hero />
      <div className="bg-primary/10 py-3 text-center text-primary font-bold text-sm italic">
        🔥 Plus que 14 articles en stock à ce prix !
      </div>
      <ProblemSolution />
      <Benefits />
      <Features />
      <section className="py-20 bg-white">
        <div className="max-w-5xl mx-auto px-4 text-center">
            <h3 className="text-3xl font-bold mb-8 italic brand-font">"Comme un détartrage tous les matins"</h3>
            <div className="aspect-video rounded-3xl overflow-hidden shadow-2xl bg-gray-100">
                 <img src={IMAGES.benefit1} alt="Video Demo Placeholder" className="w-full h-full object-cover" />
            </div>
        </div>
      </section>
      <SocialProof />
      <FAQ />
      
      {/* Final Conversion Section */}
      <section className="py-20 bg-primary">
        <div className="max-w-4xl mx-auto px-4 text-center text-white">
          <h3 className="text-4xl font-bold mb-6 italic brand-font">Prêt à transformer votre hygiène ?</h3>
          <p className="text-xl mb-10 opacity-90 italic">Rejoignez des milliers de marocains qui ont déjà adopté l'hydropulseur Zimzo.</p>
          <div className="bg-white p-8 rounded-3xl shadow-2xl inline-block text-gray-900 max-w-md w-full text-left">
            <div className="flex justify-between items-center mb-6">
                <span className="font-bold text-xl brand-font">Offre Zimzo</span>
                <span className="bg-red-500 text-white px-3 py-1 rounded-full text-xs font-bold">-38%</span>
            </div>
            <div className="flex items-center gap-4 mb-8">
                <div className="text-4xl font-black text-primary">{UNIT_PRICE} DH</div>
                <div className="text-xl text-gray-400 line-through">400 DH</div>
            </div>
            <OrderForm />
            <div className="mt-4 flex items-center justify-center gap-2 text-sm text-gray-500 font-medium">
                <Clock className="w-4 h-4" /> Expire dans 14h : 22m : 10s
            </div>
          </div>
        </div>
      </section>

      <Footer />
      <FloatingCTA />
    </div>
  );
}

export default App;