import React from 'react';
import { CheckmarkIcon } from '@/components/common/Icons';
import EntryRequirementImage from "@/public/images/EntryRequirementImage.png";
import requireImage from "@/public/images/requireImage.png";
import CoursepageSlider from './CoursepageSlider';

interface Course {
  method_of_assesment: {
    title: string;
    header: string;
    time: string;
    exam_type: string;
    pass_mark: string;
    no_questions: string;
  };
}

interface AssessmentProps {
  course: Course;
}

const Modules: React.FC<AssessmentProps> = ({ course }) => {
  const assessment = course.method_of_assesment;

  if (!assessment) {
    return null; // Hide the entire section if assessment is not available
  }
  return (
    <div className="">
      {/* Entry Requirement */}
      <div className="">
        <div className="">
          <h2 className="text-base font-medium text-purple-800 uppercase">
            {course.method_of_assesment.title}
          </h2>
          <h1 className="text-lg sm:text-2xl font-semibold text-black-600 mt-3">
            {course.method_of_assesment.header}
          </h1>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mt-10">
            {/* Exam Time */}
            <div className="flex flex-col items-centerr bg-purple-700 p-3.5 rounded-lg">
              <svg width="28" height="28" viewBox="0 0 28 28" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M25.5716 13.9997C25.5716 20.3908 20.3908 25.5716 13.9997 25.5716C7.60867 25.5716 2.42773 20.3908 2.42773 13.9997C2.42773 7.60867 7.60867 2.42773 13.9997 2.42773C20.3908 2.42773 25.5716 7.60867 25.5716 13.9997Z" fill="#E1DAFA" stroke="#8743E4" />
                <path d="M13.9997 26.0716C20.6669 26.0716 26.0716 20.6669 26.0716 13.9997C26.0716 7.33253 20.6669 1.92773 13.9997 1.92773C7.33253 1.92773 1.92773 7.33253 1.92773 13.9997C1.92773 20.6669 7.33253 26.0716 13.9997 26.0716Z" stroke="#8743E4" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                <path d="M14 9.35742V14.0005L18.7173 19.4979" stroke="#8743E4" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
              <p className="text-base font-normal text-black-600 mt-5">{course.method_of_assesment.time}</p>
            </div>

            {/* Number of Questions */}
            <div className="flex flex-col items-centerr bg-purple-700 p-3.5 rounded-lg">
            <svg width="28" height="28" viewBox="0 0 28 28" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M20.9892 1.9668H8.58848C8.24202 1.96638 7.90235 2.06287 7.60787 2.24538L4.34473 4.27718L7.60787 6.30527C7.90235 6.48778 8.24202 6.58427 8.58848 6.58385H20.9892C21.5898 6.56681 22.1602 6.31621 22.579 5.88531C22.9979 5.45442 23.2322 4.87718 23.2322 4.27625C23.2322 3.67533 22.9979 3.09809 22.579 2.66719C22.1602 2.23629 21.5898 1.9857 20.9892 1.96866V1.9668Z" fill="white" />
                <path d="M14.0008 13.157C12.6135 12.1299 10.5297 10.334 4.56055 10.334V23.1934C10.5297 23.1934 12.6135 24.9912 14.0008 26.0164C15.3882 24.9893 17.472 23.1934 23.4411 23.1934V10.334C17.472 10.334 15.3882 12.1299 14.0008 13.157Z" fill="#E1DAFA" />
                <path d="M14.0008 13.157C12.6135 12.1299 10.5297 10.334 4.56055 10.334V23.1934C10.5297 23.1934 12.6135 24.9893 14.0008 26.0164V13.157Z" stroke="#8743E4" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" />
                <path d="M14 13.157C15.3892 12.1299 17.4711 10.334 23.4403 10.334V23.1934C17.4711 23.1934 15.3892 24.9893 14 26.0164V13.157Z" stroke="#8743E4" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" />
                <path d="M20.9892 1.9668H8.58848C8.24202 1.96638 7.90235 2.06287 7.60787 2.24538L4.34473 4.27718L7.60787 6.30527C7.90235 6.48778 8.24202 6.58427 8.58848 6.58385H20.9892C21.5898 6.56681 22.1602 6.31621 22.579 5.88531C22.9979 5.45442 23.2322 4.87718 23.2322 4.27625C23.2322 3.67533 22.9979 3.09809 22.579 2.66719C22.1602 2.23629 21.5898 1.9857 20.9892 1.96866V1.9668Z" stroke="#8743E4" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" />
                <path d="M17.6885 2.06641V6.58317" stroke="#8743E4" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" />
              </svg>
              <p className="text-base font-normal text-black-600 mt-5">{course.method_of_assesment.no_questions}</p>
            </div>

            {/* Pass Mark */}
            <div className="flex flex-col items-centerr bg-purple-700 p-3.5 rounded-lg">
            <svg width="28" height="28" viewBox="0 0 28 28" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M25.143 4.71484H2.85635C2.61006 4.71484 2.37387 4.81268 2.19972 4.98683C2.02557 5.16098 1.92773 5.39717 1.92773 5.64345V20.5012C1.92773 20.7475 2.02557 20.9837 2.19972 21.1579C2.37387 21.332 2.61006 21.4298 2.85635 21.4298H25.143C25.3893 21.4298 25.6255 21.332 25.7996 21.1579C25.9738 20.9837 26.0716 20.7475 26.0716 20.5012V5.64345C26.0716 5.52151 26.0476 5.40076 26.0009 5.28809C25.9543 5.17543 25.8859 5.07306 25.7996 4.98683C25.7134 4.9006 25.611 4.8322 25.4984 4.78553C25.3857 4.73886 25.265 4.71484 25.143 4.71484Z" fill="#E1DAFA" />
                <path d="M17.714 26.0727L15.8568 21.4297H12.1424L10.2852 26.0727H17.714Z" fill="white" />
                <path d="M11.8082 4.71484H2.85635C2.61006 4.71484 2.37387 4.81268 2.19972 4.98683C2.02557 5.16098 1.92773 5.39717 1.92773 5.64345V20.5012C1.92773 20.7475 2.02557 20.9837 2.19972 21.1579C2.37387 21.332 2.61006 21.4298 2.85635 21.4298H25.143C25.3893 21.4298 25.6255 21.332 25.7996 21.1579C25.9738 20.9837 26.0716 20.7475 26.0716 20.5012V11.3767" stroke="#8743E4" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" />
                <path d="M12.1424 21.4297L10.2852 26.0727" stroke="#8743E4" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" />
                <path d="M15.8564 21.4297L17.7137 26.0727" stroke="#8743E4" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" />
                <path d="M8.42773 26.0723H19.5711" stroke="#8743E4" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" />
                <path d="M15.8564 6.85009L19.5709 9.63592L26.0712 2.20703" stroke="#8743E4" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" />
              </svg>
              <p className="text-base font-normal text-black-600 mt-5">{course.method_of_assesment.pass_mark}</p>
            </div>

            {/* Exam Type */}
            <div className="flex flex-col items-centerr bg-purple-700 p-3.5 rounded-lg">
              <svg width="28" height="28" viewBox="0 0 28 28" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M1.92773 26.0716L9.35662 24.2144H24.2144C24.707 24.2144 25.1794 24.0187 25.5277 23.6704C25.876 23.3221 26.0716 22.8497 26.0716 22.3572V3.78496C26.0716 3.29239 25.876 2.82 25.5277 2.4717C25.1794 2.12341 24.707 1.92773 24.2144 1.92773H5.64218C5.14961 1.92773 4.67722 2.12341 4.32892 2.4717C3.98063 2.82 3.78496 3.29239 3.78496 3.78496V20.5L1.92773 26.0716Z" fill="#E1DAFA" />
                <path d="M16.5307 16.1106L10.959 17.1135L11.8876 11.4676L20.6723 2.72007C20.8448 2.54577 21.0502 2.4074 21.2765 2.31297C21.5028 2.21854 21.7456 2.16992 21.9909 2.16992C22.2361 2.16992 22.4789 2.21854 22.7053 2.31297C22.9316 2.4074 23.137 2.54577 23.3095 2.72007L25.2782 4.68872C25.4522 4.86138 25.5904 5.06679 25.6847 5.29311C25.779 5.51943 25.8275 5.76217 25.8275 6.00735C25.8275 6.25253 25.779 6.49527 25.6847 6.72159C25.5904 6.94791 25.4522 7.15333 25.2782 7.32598L16.5307 16.1106Z" fill="white" />
                <path d="M14.9283 1.92773H5.64218C5.14961 1.92773 4.67722 2.12341 4.32892 2.4717C3.98063 2.82 3.78496 3.29239 3.78496 3.78496V20.5L1.92773 26.0716L9.35662 24.2144H24.2144C24.707 24.2144 25.1794 24.0187 25.5277 23.6704C25.876 23.3221 26.0716 22.8497 26.0716 22.3572V13.0711" stroke="#8743E4" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" />
                <path d="M16.5306 16.1106L10.959 17.1135L11.8876 11.4676L20.6723 2.72007C20.8448 2.54577 21.0502 2.4074 21.2765 2.31297C21.5028 2.21854 21.7456 2.16992 21.9909 2.16992C22.2361 2.16992 22.4789 2.21854 22.7053 2.31297C22.9316 2.4074 23.137 2.54577 23.3095 2.72007L25.2782 4.68872C25.4522 4.86138 25.5904 5.06679 25.6847 5.29311C25.779 5.51943 25.8275 5.76217 25.8275 6.00735C25.8275 6.25253 25.779 6.49527 25.6847 6.72159C25.5904 6.94791 25.4522 7.15332 25.2782 7.32598L16.5306 16.1106Z" stroke="#8743E4" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" />
              </svg>
              <p className="text-base font-normal text-black-600 mt-5">{course.method_of_assesment.exam_type}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Modules;
