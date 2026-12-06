import { unstable_noStore as noStore } from "next/cache";
import { supabase } from "./supabase";
import type {
  AboutPageContent,
  AccreditationPageContent,
  BenefitsPageContent,
  BlogPost,
  ClienteleItem,
  ContactPageContent,
  CsrInitiative,
  CsrPageContent,
  GalleryItem,
  GalleryPageContent,
  BlogPageContent,
  ClientelePageContent,
  HeroSlide,
  HomepageContent,
  PrivacyPageContent,
  ResellersPageContent,
  Service,
  SiteSettings,
} from "./cms-types";

export type {
  AboutPageContent,
  AccreditationPageContent,
  BenefitsPageContent,
  BlogPost,
  BlogPageContent,
  ClienteleItem,
  ClientelePageContent,
  ContactPageContent,
  CsrInitiative,
  CsrPageContent,
  GalleryItem,
  GalleryPageContent,
  HeroSlide,
  HomepageContent,
  PrivacyPageContent,
  ResellersPageContent,
  Service,
  SiteSettings,
};

type Row = { id: string; data: Record<string, unknown> | null };

function fromRow<T>(row: Row): T {
  return { ...(row.data ?? {}), id: row.id } as T;
}

/** Rows ordered by the document's `order` field; [] if the read fails. */
async function getOrdered<T>(table: string): Promise<T[]> {
  try {
    noStore();
    const { data, error } = await supabase
      .from(table)
      .select("id, data")
      .order("data->order", { ascending: true, nullsFirst: false });
    if (error) throw error;
    return (data as Row[]).map((r) => fromRow<T>(r));
  } catch {
    return [];
  }
}

const SINGLETON_ID = "default";

async function getSingleton<T>(table: string): Promise<T | null> {
  try {
    noStore();
    const { data, error } = await supabase
      .from(table)
      .select("id, data")
      .order("id", { ascending: true })
      .limit(5);
    if (error) throw error;
    const rows = data as Row[];
    const row = rows.find((r) => r.id === SINGLETON_ID) ?? rows[0];
    return row ? fromRow<T>(row) : null;
  } catch {
    return null;
  }
}

async function getBySlug<T>(table: string, slug: string): Promise<T | null> {
  try {
    noStore();
    const { data, error } = await supabase
      .from(table)
      .select("id, data")
      .eq("data->>slug", slug)
      .limit(1);
    if (error) throw error;
    const row = (data as Row[])[0];
    return row ? fromRow<T>(row) : null;
  } catch {
    return null;
  }
}

export const getSiteSettings = () => getSingleton<SiteSettings>("site_settings");
export const getHomepage = () => getSingleton<HomepageContent>("homepage");
export const getAboutPage = () => getSingleton<AboutPageContent>("about_page");
export const getAccreditationPage = () =>
  getSingleton<AccreditationPageContent>("accreditation_page");
export const getCsrPage = () => getSingleton<CsrPageContent>("csr_page");
export const getBenefitsPage = () =>
  getSingleton<BenefitsPageContent>("benefits_page");
export const getResellersPage = () =>
  getSingleton<ResellersPageContent>("resellers_page");
export const getContactPage = () =>
  getSingleton<ContactPageContent>("contact_page");
export const getPrivacyPage = () =>
  getSingleton<PrivacyPageContent>("privacy_page");
export const getGalleryPage = () =>
  getSingleton<GalleryPageContent>("gallery_page");
export const getBlogPage = () => getSingleton<BlogPageContent>("blog_page");
export const getClientelePage = () =>
  getSingleton<ClientelePageContent>("clientele_page");

export async function getHeroSlides(): Promise<HeroSlide[]> {
  const slides = await getOrdered<HeroSlide>("hero_slides");
  return slides.filter((s) => s.active !== false);
}

export async function getCsrInitiatives(): Promise<CsrInitiative[]> {
  const items = await getOrdered<CsrInitiative>("csr_initiatives");
  return items.filter((i) => i.active !== false);
}

export async function getServices(): Promise<Service[]> {
  const items = await getOrdered<Service>("services");
  return items.filter((s) => s.published !== false);
}

export async function getServiceBySlug(slug: string): Promise<Service | null> {
  const service = await getBySlug<Service>("services", slug);
  return service && service.published !== false ? service : null;
}

export async function getBlogPosts(): Promise<BlogPost[]> {
  const items = await getOrdered<BlogPost>("blog_posts");
  return items.filter((p) => p.published !== false);
}

export async function getBlogPostBySlug(slug: string): Promise<BlogPost | null> {
  const post = await getBySlug<BlogPost>("blog_posts", slug);
  return post && post.published !== false ? post : null;
}

export async function getGalleryItems(): Promise<GalleryItem[]> {
  const items = await getOrdered<GalleryItem>("gallery_items");
  return items.filter((i) => i.active !== false);
}

export async function getClientele(): Promise<ClienteleItem[]> {
  const items = await getOrdered<ClienteleItem>("clientele");
  return items.filter((i) => i.active !== false);
}

/** Insert a form submission. Visitors may insert but not read back, so the id is made here. */
async function submit(table: string, data: Record<string, unknown>): Promise<string> {
  const id = crypto.randomUUID();
  const clean = JSON.parse(JSON.stringify(data));
  const { error } = await supabase
    .from(table)
    .insert({ id, data: { ...clean, read: false } });
  if (error) throw new Error(error.message);
  return id;
}

export function submitContactMessage(data: {
  name: string;
  email: string;
  phone?: string;
  subject?: string;
  message: string;
  source?: string;
}): Promise<string> {
  return submit("contact_messages", data);
}

export function submitResellerApplication(data: {
  name: string;
  email: string;
  company?: string;
  country: string;
  phone?: string;
  message?: string;
}): Promise<string> {
  return submit("reseller_applications", data);
}
