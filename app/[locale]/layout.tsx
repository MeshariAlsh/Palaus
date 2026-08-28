import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { isLocale } from "@/lib/i18n";
import { LocaleAttributes } from "@/components/LocaleAttributes";

export const dynamicParams = false;
export function generateStaticParams(){ return [{locale:"en"},{locale:"ar"}]; }

export async function generateMetadata({params}:{params:Promise<{locale:string}>}):Promise<Metadata>{
  const {locale}=await params;
  return locale === "ar" ? {
    title:"Palaus — مساكن استثنائية",
    description:"مفهوم رقمي فاخر لمجموعة من المساكن المعمارية الاستثنائية."
  } : {
    title:"Palaus — Exceptional Residences",
    description:"A luxury real estate portfolio concept showcasing rare architectural residences."
  };
}

export default async function LocaleLayout({children,params}:{children:React.ReactNode;params:Promise<{locale:string}>}){
  const {locale}=await params;
  if(!isLocale(locale)) notFound();
  return <><LocaleAttributes locale={locale}/><div className={`locale-shell locale-${locale}`} data-locale={locale}>{children}</div></>;
}
