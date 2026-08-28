import { notFound } from "next/navigation";
import { Contact } from "@/components/Contact";
import { Collection } from "@/components/Collection";
import { Experience } from "@/components/Experience";
import { Footer } from "@/components/Footer";
import { Hero } from "@/components/Hero";
import { Journal } from "@/components/Journal";
import { Interiors } from "@/components/Interiors";
import { Navigation } from "@/components/Navigation";
import { Place } from "@/components/Place";
import { copy, isLocale } from "@/lib/i18n";

export default async function Home({params}:{params:Promise<{locale:string}>}){
 const {locale}=await params;
 if(!isLocale(locale)) notFound();
 const t=copy[locale];
 return <main dir={locale === "ar" ? "rtl" : "ltr"} lang={locale}>
   <Navigation locale={locale} t={t.nav}/><Hero locale={locale} t={t.hero}/><Experience t={t.experience}/><Collection locale={locale} t={t.collection}/><Place t={t.place}/><Interiors t={t.interiors}/><Journal t={t.journal}/><Contact t={t.contact}/><Footer t={t.footer}/>
 </main>
}
