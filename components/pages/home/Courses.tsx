"use client";

import { useEffect, useState } from "react";
import CourseCard from "@/components/common/CourseCard";
import SubHeading from "@/components/common/SubHeading";
import supabase from "@/utils/supabase";
import SkeletonCard from "@/components/common/SkeletonCard";

interface Tag {
  icon: string;
  text: string;
}

interface Course {
  id: number;
  title: string;
  sale_price: string;
  regular_price: string;
  image_url: string | null;
  slug: string;
  category_id: number;
  sub_title: string;
  tags: Tag[] | null;
  status: boolean;
  order_id: number;
}

const CourseSection: React.FC = () => {
  const [courses, setCourses] = useState<Course[]>([]);
  const [selectedCategory, setSelectedCategory] = useState<number>(1);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchCourses = async () => {
      setIsLoading(true);
      const { data, error } = await supabase
        .from("courses")
        .select("*")
        .eq("category_id", selectedCategory)
        .is("status", true)
        .order("order_id", { ascending: true });

      if (error) {
        console.error("Error fetching courses:", error);
      } else {
        setCourses(data || []);
      }
      setIsLoading(false);
    };
    fetchCourses();
  }, [selectedCategory]);

  const categories = [
    { id: 1, name: "PRINCE2 ®" },
    { id: 2, name: "PRINCE2 Agile" },
  ];

  return (
    <section className="container max-w-7xl mx-auto px-4 pt-20 lg:pt-[100px] " id="courses">
      <div className="text-center mb-8">
        <span className="bg-purple-50 text-purple-400 text-ms px-4 py-3 rounded-full">
          All training courses
        </span>
      </div>

      <SubHeading text="Explore our comprehensive offerings across project management" />

      {/* Dynamic navigation links */}
      <div className="flex justify-center gap-4 mb-10 pt-10">
        {categories.map((category) => (
          <button
            key={category.id}
            className={`py-2 px-4 border rounded shadow ${
              selectedCategory === category.id
                ? "bg-black-500 text-white border-black"
                : "bg-white text-black border-black"
            } font-semibold transition-all duration-300`}
            onClick={() => setSelectedCategory(category.id)}
          >
            {category.name}
          </button>
        ))}
      </div>

      {/* Display courses or skeletons */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {isLoading
          ? Array.from({ length: 3 }).map((_, index) => (
              <SkeletonCard key={index} />
            ))
          : courses.map((course) => (
              <CourseCard
                key={course.id}
                title={course.title}
                price={parseFloat(course.sale_price)}
                originalPrice={parseFloat(course.regular_price)}
                slug={course.slug}
                image={{ src: course.image_url || "/default-image.png" }}
                description={course.sub_title}
                tags={(course.tags || []).map((tag) => ({
                  icon: { src: `${tag.icon}` },
                  text: tag.text,
                }))}
              />
            ))}
      </div>
    </section>
  );
};

export default CourseSection;