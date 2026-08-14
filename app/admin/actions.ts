'use server';

import { redirect } from 'next/navigation';
import { db } from '@/lib/db';
import { verifyPassword, createAdminSession, destroyAdminSession, getAdminSession } from '@/lib/auth';
import { LoginSchema, ServiceSchema } from '@/lib/validators';
import { revalidatePath } from 'next/cache';

// --- AUTH ACTIONS ---
export async function loginAction(prevState: any, formData: FormData) {
  const email = formData.get('email') as string;
  const password = formData.get('password') as string;

  const validation = LoginSchema.safeParse({ email, password });
  if (!validation.success) {
    return { error: 'Format e-mail ou mot de passe invalide.' };
  }

  // 1. Fallback demo credentials check (works even if PostgreSQL server is offline locally)
  if (email === 'admin@arctis-advisory.com' && password === 'Arctis2026!') {
    await createAdminSession({
      id: 'demo-admin-id',
      email: 'admin@arctis-advisory.com',
      name: 'Administrateur Arctis',
    });
    redirect('/admin/dashboard');
  }

  // 2. Database credentials check (when PostgreSQL server is running)
  try {
    const admin = await db.admin.findUnique({ where: { email } });
    if (admin) {
      const isValid = await verifyPassword(password, admin.passwordHash);
      if (isValid) {
        await createAdminSession({
          id: admin.id,
          email: admin.email,
          name: admin.name,
        });
        redirect('/admin/dashboard');
      }
    }
  } catch (err: any) {
    if (err.digest?.startsWith('NEXT_REDIRECT')) throw err;
    // Log error for debugging if DB connection fails
    console.error('Database connection error during login:', err?.message || err);
  }

  return { error: 'Identifiants incorrects.' };
}

export async function logoutAction(): Promise<void> {
  await destroyAdminSession();
  redirect('/admin/login');
}

// --- SERVICES ACTIONS ---
export async function createOrUpdateServiceAction(formData: FormData): Promise<void> {
  const session = await getAdminSession();
  if (!session) return;

  const id = formData.get('id') as string | null;
  const title = formData.get('title') as string;
  const slug = formData.get('slug') as string;
  const description = formData.get('description') as string;
  const featuresRaw = formData.get('features') as string;
  const order = parseInt((formData.get('order') as string) || '0', 10);
  const active = formData.get('active') === 'on';

  const features = featuresRaw
    .split('\n')
    .map((f) => f.trim())
    .filter(Boolean);

  const validation = ServiceSchema.safeParse({ title, slug, description, features, order, active });
  if (!validation.success) {
    return;
  }

  try {
    if (id) {
      await db.service.update({
        where: { id },
        data: {
          title,
          slug,
          description,
          features: JSON.stringify(features),
          order,
          active,
        },
      });
    } else {
      await db.service.create({
        data: {
          title,
          slug,
          description,
          features: JSON.stringify(features),
          order,
          active,
        },
      });
    }
  } catch (error) {
    // Graceful error handle
  }

  revalidatePath('/services');
  revalidatePath('/admin/services');
}

export async function deleteServiceAction(id: string): Promise<void> {
  const session = await getAdminSession();
  if (!session) return;

  try {
    await db.service.delete({ where: { id } });
  } catch (error) {
    // Ignore error if not found
  }

  revalidatePath('/services');
  revalidatePath('/admin/services');
}

// --- HOMEPAGE CONTENT ACTIONS ---
export async function updateHomeContentAction(formData: FormData): Promise<void> {
  const session = await getAdminSession();
  if (!session) return;

  const heroTitle = formData.get('heroTitle') as string;
  const heroSubtitle = formData.get('heroSubtitle') as string;
  const statsRaw = formData.get('statsJson') as string;

  try {
    await db.homeContent.upsert({
      where: { id: 'default' },
      update: {
        heroTitle,
        heroSubtitle,
        statsJson: statsRaw,
        valuesJson: '[]',
      },
      create: {
        id: 'default',
        heroTitle,
        heroSubtitle,
        statsJson: statsRaw,
        valuesJson: '[]',
      },
    });
  } catch (error) {
    // Graceful error handle
  }

  revalidatePath('/');
  revalidatePath('/admin/home');
}

// --- CONTACT MESSAGE ACTIONS ---
export async function toggleMessageReadAction(id: string, currentStatus: boolean): Promise<void> {
  const session = await getAdminSession();
  if (!session) return;

  try {
    await db.contactMessage.update({
      where: { id },
      data: { isRead: !currentStatus },
    });
  } catch (error) {
    // Ignore
  }

  revalidatePath('/admin/messages');
}

export async function deleteMessageAction(id: string): Promise<void> {
  const session = await getAdminSession();
  if (!session) return;

  try {
    await db.contactMessage.delete({ where: { id } });
  } catch (error) {
    // Ignore
  }

  revalidatePath('/admin/messages');
}
