import HeroDrift from "@/components/sections/hero/HeroDrift";
import AboutLitStatement from "@/components/sections/about/AboutLitStatement";
import ProcessFillSteps from "@/components/sections/features/ProcessFillSteps";
import AboutParticleShape from "@/components/sections/about/AboutParticleShape";
import PricingGlassTiers from "@/components/sections/pricing/PricingGlassTiers";
import TestimonialPaperCarousel from "@/components/sections/testimonial/TestimonialPaperCarousel";
import FaqPaperAccordion from "@/components/sections/faq/FaqPaperAccordion";
import ContactInlineField from "@/components/sections/contact/ContactInlineField";
import ParticleDriftStage from "@/components/kit/ParticleDriftStage";
import LoaderParticleCount from "@/components/loaders/LoaderParticleCount";

export default function HomePage() {
  return (
    <>
      <ParticleDriftStage
        variant="drift"
      />

      <LoaderParticleCount
        brand="Elite Web"
        label="Se încarcă experiența 3D..."
        introDelay={1.4}
      />

      <div id="home" data-webild-section="HeroDrift" data-webild-section-id="HeroDrift-1" data-section="home">
        <HeroDrift
          title="Design care impresionează. Performanță care contează."
          description="Estetică 3D imersivă și cod optimizat pentru branduri care vor să domine piața."
          tags={[
            "Design 3D imersiv",
            "Performanță SEO",
            "Rată de conversie"
          ]}
          primaryButton={{
            text: "Solicită o ofertă",
            href: "mailto:behmu2003@gmail.com"
          }}
          introDelay={1.4}
        />
      </div>

      <div id="about" data-webild-section="AboutLitStatement" data-webild-section-id="AboutLitStatement-1" data-section="about">
        <AboutLitStatement
          tag="Despre Noi"
          title="Creăm experiențe digitale de lux și platforme 3D premium care transformă simplii vizitatori în clienți fideli pentru branduri de prestigiu."
          items={[
            {
              title: "10 ani experiență",
              description: "O echipă dedicată ce combină arhitectura web avansată, animațiile fluide și optimizarea SEO pentru a livra rezultate excepționale."
            },
            {
              title: "Peste 100 proiecte",
              description: "Am transformat prezența online pentru zeci de companii de top, oferind standarde cinematice și conversii net superioare."
            }
          ]}
          imageSrc="https://img.b2bpic.net/free-photo/3d-shapes-glowing-with-bright-holographic-colors_23-2151037275.jpg"
          imageAlt="3d shapes glowing with bright holographic colors"
          imageCaption="studiu design · bucurești"
        />
      </div>

      <div id="process" data-webild-section="ProcessFillSteps" data-webild-section-id="ProcessFillSteps-1" data-section="process">
        <ProcessFillSteps
          tag="Procesul nostru"
          title="Metodologia unei experiențe digitale de elită"
          items={[
            {
              title: "Consultare",
              description: "Analizăm obiectivele afacerii tale, definim arhitectura informațională și stabilim direcția estetică de lux a noului proiect."
            },
            {
              title: "Design 3D",
              description: "Proiectăm prototipuri interactive 3D și machete vizuale moderne, create special pentru a capta atenția și a genera conversii."
            },
            {
              title: "Dezvoltare",
              description: "Scriem cod curat, optimizat SEO, integrând animații fluide la 60fps pentru o navigare impecabilă pe orice dispozitiv."
            },
            {
              title: "Lansare",
              description: "Efectuăm teste riguroase de securitate și viteză, după care lansăm oficial platforma pregătită pentru succes comercial."
            }
          ]}
        />
      </div>

      <div id="model" data-webild-section="AboutParticleShape" data-webild-section-id="AboutParticleShape-1" data-section="model">
        <AboutParticleShape
          title="Design de calibru"
          description="Platforme digitale create pentru branduri premium care refuză orice compromis."
          note="Arhitectură 3D avansată și perfecțiune."
          hint="Explorează modelul"
          touchHint="Glisează pentru 3D"
          primaryButton={{
            text: "Vezi proiectele",
            href: "#contact"
          }}
        />
      </div>

      <div id="pricing" data-webild-section="PricingGlassTiers" data-webild-section-id="PricingGlassTiers-1" data-section="pricing">
        <PricingGlassTiers
          tag="Investiție"
          title="Pachete transparente"
          items={[
            {
              title: "Standard",
              price: "900€",
              period: "per proiect",
              description: "Prezență digitală impecabilă pentru proiecte aflate la început.",
              features: [
                "Până la 5 pagini",
                "Design responsive",
                "SEO de bază",
                "Formular contact"
              ],
              button: {
                text: "Alege pachetul",
                href: "mailto:behmu2003@gmail.com"
              }
            },
            {
              title: "Mediu",
              price: "1200€",
              period: "per proiect",
              description: "Soluție completă pentru afaceri în plină consolidare.",
              features: [
                "Până la 8 pagini",
                "Animații avansate",
                "SEO extins",
                "Blog / Sistem CMS"
              ],
              button: {
                text: "Alege pachetul",
                href: "mailto:behmu2003@gmail.com"
              }
            },
            {
              title: "Premium",
              price: "1900€",
              period: "per proiect",
              description: "Experiență 3D personalizată pentru liderii de piață.",
              features: [
                "Experiență 3D interactivă",
                "Design custom de la zero",
                "Optimizare avansată",
                "Suport prioritar"
              ],
              button: {
                text: "Alege pachetul",
                href: "mailto:behmu2003@gmail.com"
              }
            }
          ]}
        />
      </div>

      <div id="testimonial" data-webild-section="TestimonialPaperCarousel" data-webild-section-id="TestimonialPaperCarousel-1" data-section="testimonial">
        <TestimonialPaperCarousel
          tag="Testimoniale"
          title="Ce spun partenerii noștri"
          items={[
            {
              quote: "Elite Web mi-a transformat complet prezența online. Experiența 3D a dublat rata noastră de conversie.",
              name: "Cristina Popescu",
              role: "CEO, Luxe Estate",
              imageSrc: "https://img.b2bpic.net/free-photo/blonde-business-woman-working_23-2149100282.jpg",
              imageAlt: "Blonde business woman working"
            },
            {
              quote: "Design de clasă mondială. Atenția acordată detaliilor vizuale și viteza excelentă de încărcare sunt impresionante.",
              name: "Bogdan Munteanu",
              role: "Fondator, FinTech Flow",
              imageSrc: "https://img.b2bpic.net/free-photo/closeup-confident-middle-aged-business-leader_1262-4820.jpg",
              imageAlt: "Closeup of Confident Middle-aged Business Leader"
            },
            {
              quote: "Profesionalism desăvârșit și livrare rapidă înainte de termen. Recomand cu încredere pachetul Premium.",
              name: "Raluca Stoica",
              role: "Director, Tech Vision",
              imageSrc: "https://img.b2bpic.net/free-photo/portrait-saleswoman-suit-working-office-sitting-front-laptop-businesswoman-preparing_1258-194631.jpg",
              imageAlt: "Portrait of saleswoman in suit working in office sitting in front of laptop businesswoman preparing"
            },
            {
              quote: "Cea mai bună investiție făcută în identitatea digitală a brandului nostru auto. Rezultatele au întrecut așteptările.",
              name: "Florin Marin",
              role: "Manager, Auto Elite",
              imageSrc: "https://img.b2bpic.net/free-photo/good-portrait-photo-senior-businessman-spacious-room-with-plants-holding-reading-documents_146671-14551.jpg",
              imageAlt: "Good portrait. Photo of senior businessman in the spacious room with plants behind. Holding and reading documents"
            },
            {
              quote: "Design minimalist cinematic care convertește vizitatorii în clienți fideli încă din primele secunde.",
              name: "Irina Tudor",
              role: "Fondator, Foodie Lab",
              imageSrc: "https://img.b2bpic.net/free-photo/serious-woman-with-glasses-one-hand-hip_1187-3139.jpg",
              imageAlt: "Serious woman with glasses and one hand on hip"
            }
          ]}
        />
      </div>

      <div id="faq" data-webild-section="FaqPaperAccordion" data-webild-section-id="FaqPaperAccordion-1" data-section="faq">
        <FaqPaperAccordion
          title="Întrebări frecvente"
          items={[
            {
              title: "Cât durează realizarea unui site web?",
              description: "De obicei, dezvoltarea unui proiect durează între 3 și 6 săptămâni, în funcție de pachetul ales și complexitatea 3D."
            },
            {
              title: "Oferiți servicii de mentenanță?",
              description: "Da, punem la dispoziție pachete lunare de mentenanță, securitate și optimizare continuă."
            },
            {
              title: "Acceptați plata în mai multe tranșe?",
              description: "Da, lucrăm pe bază de avans la semnare și tranșe stabilite de comun acord pe parcursul etapelor de dezvoltare."
            },
            {
              title: "Ce include pachetul Premium de 1900€?",
              description: "Pachetul Premium de 1900€ include o experiență 3D interactivă completă, design pe comandă, animații avansate și suport prioritar."
            },
            {
              title: "Cum optimizați site-ul pentru SEO?",
              description: "Implementăm structuri tehnice curate, viteze mari de încărcare și meta-etichete optimizate pentru o poziționare excelentă în Google."
            }
          ]}
        />
      </div>

      <div id="contact" data-webild-section="ContactInlineField" data-webild-section-id="ContactInlineField-1" data-section="contact">
        <ContactInlineField
          title="Să discutăm."
          namePlaceholder="Numele tău"
          emailPlaceholder="Adresă email"
          buttonText="Trimite mesaj"
          successText="Îți mulțumim! Te vom contacta în cel mai scurt timp."
          errorText="Te rugăm să introduci o adresă de email validă."
          recipientEmail="behmu2003@gmail.com"
        />
      </div>
    </>
  );
}
