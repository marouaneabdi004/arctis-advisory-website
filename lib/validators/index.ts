import { z } from 'zod';

export const ContactSchema = z.object({
  name: z.string().min(2, 'Le nom doit contenir au moins 2 caractères'),
  email: z.string().email('Adresse e-mail invalide'),
  phone: z.string().optional(),
  company: z.string().optional(),
  message: z.string().min(10, 'Le message doit contenir au moins 10 caractères'),
});

export type ContactInput = z.infer<typeof ContactSchema>;

export const ServiceSchema = z.object({
  title: z.string().min(3, 'Le titre doit contenir au moins 3 caractères'),
  slug: z.string().min(3, 'Le slug est requis'),
  description: z.string().min(10, 'La description doit être plus détaillée'),
  features: z.array(z.string()).min(1, 'Ajoutez au moins une fonctionnalité'),
  order: z.number().int().default(0),
  active: z.boolean().default(true),
});

export type ServiceInput = z.infer<typeof ServiceSchema>;

export const HomeContentSchema = z.object({
  heroTitle: z.string().min(5, 'Le titre principal doit être renseigné'),
  heroSubtitle: z.string().min(10, 'Le sous-titre doit être renseigné'),
  stats: z.array(
    z.object({
      label: z.string(),
      value: z.string(),
      description: z.string().optional(),
    })
  ),
  values: z.array(
    z.object({
      title: z.string(),
      description: z.string(),
    })
  ),
});

export type HomeContentInput = z.infer<typeof HomeContentSchema>;

export const LoginSchema = z.object({
  email: z.string().email('Adresse e-mail invalide'),
  password: z.string().min(6, 'Le mot de passe doit contenir au moins 6 caractères'),
});

export type LoginInput = z.infer<typeof LoginSchema>;
