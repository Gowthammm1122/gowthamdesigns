'use server';

import { revalidatePath, updateTag } from 'next/cache';

export async function revalidateSanityWorks() {
  updateTag('works');
  revalidatePath('/');
  revalidatePath('/works');
  revalidatePath('/works/[slug]', 'page');
}
