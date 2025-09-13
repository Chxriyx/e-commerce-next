// page.tsx
import BottomPriceCTA from '@/components/pages/course/BottomPriceCTA';
import { Hero } from '@/components/pages/course/Hero';
import StickySlider from '@/components/pages/course/StickySlider';
import supabase from '@/utils/supabase';
import { NextUIProvider } from '@nextui-org/react';
import { notFound } from 'next/navigation';
import { Metadata } from 'next';
export const revalidate = 0;

interface CoursePageProps {
  params: {
    slug: string;
  };
}

interface Course {
  title: string;
  sub_title: string;
  regular_price: string;
  sale_price: string;
  slug: string;
  status: boolean;
  image_url: string;
}

export async function generateMetadata({ params }: CoursePageProps): Promise<Metadata> {
  const { slug } = params;
  const { data: course, error } = await supabase
    .from('courses')
    .select('meta_title, meta_description, image_url')
    .eq('slug', slug)
    .single();

  if (!course || error) {
    console.error('Error fetching course metadata:', error?.message);
    return {
      title: 'Course Not Found',
      description: 'The requested course could not be found.',
      openGraph: {
        title: 'Course Not Found',
        description: 'The requested course could not be found.',   
        images: [{ url: '' }],     
      }
    };
  }

  return {
    title: course.meta_title || 'Course',
    description: course.meta_description || 'Course description',
    openGraph: {
      title: course.meta_title,
      description: course.meta_description,
      images: [{ url: course.image_url }],
    },
    other: {
      'og:description': course.meta_description || 'Course description',
      'og:image': course.image_url || '',
    },
  };
}

export default async function CoursePage({ params }: CoursePageProps) {
  const { slug } = params;

  const { data: course, error } = await supabase
    .from('courses')
    .select('*')
    .eq('slug', slug)
    .single();

  if (!course || error || !course.status) {
    console.error('Error fetching course:', error?.message);
    return notFound();
  }

  
  return (
    <NextUIProvider>
      <Hero
        course={course}
      />
      <StickySlider course={course} />
      <BottomPriceCTA  course={course}/>
    </NextUIProvider>
  );
}
