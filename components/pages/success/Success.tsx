"use client";
import { useCurrency } from '@/components/common/CurrencyContex';
import SuccessImage from '@/public/images/success.png';
import Image from 'next/image';
import { useSearchParams } from 'next/navigation';
import { Suspense, useEffect, useRef, useState } from 'react';
import SkeletonCard from './SkeltonCard';

/**
 * Page for displaying the success message after a course purchase
 * @return {ReactElement} The success page
 */
function Success() {
  const [showMore, setShowMore] = useState(false);
  const searchParams = useSearchParams();
  const sessionId = searchParams.get('session_id');
  const [session, setSession] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const initialRender = useRef(true); // Ref to track the initial render
  const [showMessage, setShowMessage] = useState(false);
  const { currencySymbol, setCurrency } = useCurrency();


  useEffect(() => {
    if (initialRender.current && sessionId) {
      initialRender.current = false; // Mark initial render as done
      setLoading(true);
      fetch(`${process.env.NEXT_PUBLIC_SITE_URL}/api/stripe/session/${sessionId}`)
        .then((res) => res.json())
        .then((data) => {
          if (data) {
            setSession(data);
          }
          setLoading(false);
        })
        .catch((error) => {
          console.error('Error fetching session:', error);
          setLoading(false);
        });
    }
  }, [sessionId]);

  if (loading) return (
   <SkeletonCard />
  );

  if (!session) return (<div className="min-h-screen flex flex-col items-center justify-center p-4 text-black-600"><p>No session found</p></div>);

  // handleClick
  const handleClick = (email: any) => {
    //check previous stripe_sessions and check user email exist and status is paid
    fetch(`${process.env.NEXT_PUBLIC_SITE_URL}/api/stripe/user/${email}`)
      .then((res) => res.json())
      .then((data) => {
        if (data && data.data === true) {
          window.location.href = `https://learning.prince2.org/member/login`;
        } else {
          setShowMessage(true);
        }
      })
      .catch((error) => {
        console.error('Error fetching user:', error);
        setLoading(false);
      });



    //else show popup
  };

  return (
    <section className=''>
      <div className={`min-h-screen flex flex-col items-center justify-center p-4 text-black-600  ${showMessage ? 'blur-sm' : ''}`}>
        <div className="container">
          <div className="flex justify-center">
            <Image src={SuccessImage} alt="success" />
          </div>
          <h1 className="text-3xl font-semibold text-center mt-10 text-black-600">Course Successfully Purchased!</h1>
          <p className="text-xl text-center mb-6 text-black-600 mt-6 lg:w-3/5 mx-auto">
            Congratulations on investing in your future! You've successfully enrolled in the
            <span className='font-bold ml-2'>{session.course_name}</span>
          </p>

          <div className="border border-gray-1000 rounded-lg p-4 mb-4 mt-7 lg:w-3/4 mx-auto overflow-x-scroll">
            <h2 className="text-base p-5 border-b border-b-gray-1000 font-semibold mb-2 text-ash-400">Your order information</h2>
            <div className="flex justify-between items-center mb-2 mx-6">
              <span className="text-ash-400 text-base font-medium">General Information</span>

              {
                session.payment_status === 'paid' ? <span className="bg-green-200 text-green-800 px-3 py-1 rounded-full text-sm">Paid</span> :
                  <span className="bg-yellow-200 text-yellow-800 px-3 py-1 rounded-full text-sm">Pending</span>
              }
            </div>
            <div className="space-y-4 text-ash-400 text-base mx-10">
              <li className="flex items-center gap-2">
                <div>
                  <svg width="18" height="18" viewBox="0 0 18 18" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <g clipPath="url(#clip0_1292_324)">
                      <path d="M15.5674 1.23926H2.43416C1.77477 1.23926 1.24023 1.7738 1.24023 2.43319V15.5664C1.24023 16.2258 1.77477 16.7603 2.43416 16.7603H15.5674C16.2268 16.7603 16.7613 16.2258 16.7613 15.5664V2.43319C16.7613 1.7738 16.2268 1.23926 15.5674 1.23926Z" stroke="#5D5D5D" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" />
                      <path d="M11.389 1.23926V7.2089C11.389 7.36723 11.3261 7.51907 11.2141 7.63101C11.1022 7.74297 10.9504 7.80586 10.792 7.80586H7.21025C7.05192 7.80586 6.90007 7.74297 6.78813 7.63101C6.67618 7.51907 6.61328 7.36723 6.61328 7.2089V1.23926" stroke="#5D5D5D" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" />
                      <path d="M10.791 13.7754H13.7758" stroke="#5D5D5D" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" />
                    </g>
                    <defs>
                      <clipPath id="clip0_1292_324">
                        <rect width="18" height="18" fill="white" />
                      </clipPath>
                    </defs>
                  </svg>
                </div>
                <p><span className="font-medium">Order reference:</span> {session.order_reference}</p>
              </li>
              <li className="flex items-center gap-2">
                <div>
                  <svg width="18" height="18" viewBox="0 0 18 18" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M15.5668 16.7603H4.22449C3.74952 16.7603 3.29399 16.5717 2.95813 16.2358C2.62228 15.9 2.43359 15.4444 2.43359 14.9694C2.43359 14.4945 2.62228 14.0389 2.95813 13.703C3.29399 13.3672 3.74952 13.1785 4.22449 13.1785H14.3729C14.6895 13.1785 14.9932 13.0527 15.2171 12.8288C15.441 12.605 15.5668 12.3013 15.5668 11.9846V2.43319C15.5668 2.11653 15.441 1.81286 15.2171 1.58895C14.9932 1.36505 14.6895 1.23926 14.3729 1.23926H4.22449C3.75767 1.23909 3.30924 1.42121 2.97473 1.7468C2.6402 2.07241 2.44605 2.51575 2.43359 2.98239V14.9217" stroke="#5D5D5D" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" />
                    <path d="M14.373 13.1787V16.7605" stroke="#5D5D5D" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </div>
                <p><span className="font-medium">Course Name:</span> {session.course_name}</p>
              </li>
              <li className="flex items-center gap-2">
                <div>
                  <svg width="18" height="18" viewBox="0 0 18 18" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M15.5674 2.73145H2.43416C1.77477 2.73145 1.24023 3.26599 1.24023 3.92537V14.0738C1.24023 14.7332 1.77477 15.2677 2.43416 15.2677H15.5674C16.2268 15.2677 16.7613 14.7332 16.7613 14.0738V3.92537C16.7613 3.26599 16.2268 2.73145 15.5674 2.73145Z" stroke="#5D5D5D" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" />
                    <path d="M1.24023 4.22363L8.23666 8.43132C8.45119 8.55727 8.72157 8.62624 9.00077 8.62624C9.27997 8.62624 9.55035 8.55727 9.76488 8.43132L16.7613 4.22363" stroke="#5D5D5D" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </div>
                <p><span className="font-medium">Email:</span> {session.email}</p>
              </li>
              <li className="flex items-center gap-2">
                <div>
                  <svg width="18" height="18" viewBox="0 0 18 18" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <g clip-path="url(#clip0_1292_358)">
                      <path d="M11.0912 16.1413C11.8249 16.6146 12.6993 16.8209 13.5672 16.7255C14.4351 16.63 15.2437 16.2386 15.857 15.617L16.3931 15.0928C16.6282 14.8523 16.7598 14.5295 16.7598 14.1933C16.7598 13.8571 16.6282 13.5341 16.3931 13.2938L14.1175 11.0419C13.879 10.8076 13.5582 10.6763 13.2239 10.6763C12.8896 10.6763 12.5687 10.8076 12.3303 11.0419C12.0899 11.277 11.767 11.4086 11.4308 11.4086C11.0945 11.4086 10.7717 11.277 10.5312 11.0419L6.95692 7.4676C6.83768 7.35009 6.74299 7.21005 6.67836 7.05563C6.61374 6.90121 6.58045 6.73547 6.58045 6.56807C6.58045 6.40065 6.61374 6.23492 6.67836 6.08049C6.74299 5.92607 6.83768 5.78603 6.95692 5.66852C7.19122 5.43012 7.3225 5.10922 7.3225 4.77495C7.3225 4.44068 7.19122 4.11978 6.95692 3.88137L4.69321 1.61764C4.45275 1.38258 4.12991 1.25098 3.7937 1.25098C3.45737 1.25098 3.13453 1.38258 2.89408 1.61764L2.36982 2.15379C1.74838 2.76706 1.35701 3.57565 1.2615 4.44357C1.16598 5.31149 1.37229 6.18582 1.84569 6.91953C4.31199 10.5543 7.4501 13.6843 11.0912 16.1413Z" stroke="#5D5D5D" stroke-width="1.2" stroke-linecap="round" stroke-linejoin="round" />
                    </g>
                    <defs>
                      <clipPath id="clip0_1292_358">
                        <rect width="18" height="18" fill="white" transform="matrix(-1 0 0 1 18 0)" />
                      </clipPath>
                    </defs>
                  </svg>
                </div>
                <p><span className="font-medium">Phone Number:</span> {session.phone}</p>
              </li>
            </div>
            {showMore && (
              <div>
                <ul className="space-y-4 my-4 mx-10 text-ash-400">
                  {/* <li className="flex items-center gap-2">
                    <div>
                      <svg width="18" height="18" viewBox="0 0 18 18" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <g clip-path="url(#clip0_1292_358)">
                          <path d="M11.0912 16.1413C11.8249 16.6146 12.6993 16.8209 13.5672 16.7255C14.4351 16.63 15.2437 16.2386 15.857 15.617L16.3931 15.0928C16.6282 14.8523 16.7598 14.5295 16.7598 14.1933C16.7598 13.8571 16.6282 13.5341 16.3931 13.2938L14.1175 11.0419C13.879 10.8076 13.5582 10.6763 13.2239 10.6763C12.8896 10.6763 12.5687 10.8076 12.3303 11.0419C12.0899 11.277 11.767 11.4086 11.4308 11.4086C11.0945 11.4086 10.7717 11.277 10.5312 11.0419L6.95692 7.4676C6.83768 7.35009 6.74299 7.21005 6.67836 7.05563C6.61374 6.90121 6.58045 6.73547 6.58045 6.56807C6.58045 6.40065 6.61374 6.23492 6.67836 6.08049C6.74299 5.92607 6.83768 5.78603 6.95692 5.66852C7.19122 5.43012 7.3225 5.10922 7.3225 4.77495C7.3225 4.44068 7.19122 4.11978 6.95692 3.88137L4.69321 1.61764C4.45275 1.38258 4.12991 1.25098 3.7937 1.25098C3.45737 1.25098 3.13453 1.38258 2.89408 1.61764L2.36982 2.15379C1.74838 2.76706 1.35701 3.57565 1.2615 4.44357C1.16598 5.31149 1.37229 6.18582 1.84569 6.91953C4.31199 10.5543 7.4501 13.6843 11.0912 16.1413Z" stroke="#5D5D5D" stroke-width="1.2" stroke-linecap="round" stroke-linejoin="round" />
                        </g>
                        <defs>
                          <clipPath id="clip0_1292_358">
                            <rect width="18" height="18" fill="white" transform="matrix(-1 0 0 1 18 0)" />
                          </clipPath>
                        </defs>
                      </svg>
                    </div>
                    <p><span className="font-medium">Payment Method:</span>  {session.payment_method}</p>
                  </li> */}
                </ul>
                <div className='my-4 mx-5 text-ash-400'>Payment Details</div>
                <ul className="space-y-4 my-4 mx-10 text-ash-400">

                  <li className='flex justify-between'>
                    Sub Total: <span>{currencySymbol}{session.sub_total}</span>
                  </li>
                  <li className='flex justify-between'>
                    Discount: <span>{currencySymbol}{session.discount}</span>
                  </li>
                  <li className='flex justify-between'>
                    Tax: <span>{currencySymbol}{session.tax}</span>
                  </li>
                  <li>
                    <hr className="my-4" />
                  </li>
                  <li className='flex justify-between'>
                    Total amount: <span>{currencySymbol}{session.total}</span>
                  </li>
                </ul>
              </div>
            )}
            <button
              onClick={() => setShowMore(!showMore)}
              className="absolute left-1/2 -translate-x-1/2 bg-white -mt-2.5 text-sm text-black-600 font-medium mx-auto rounded-full shadow-md px-4 py-2 flex items-center gap-3"
            >
              {showMore ? 'Show less' : 'Show more'}
              <svg
                className={`transform transition-transform duration-300 ${showMore ? 'rotate-180' : 'rotate-0'}`}
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path d="M7 13L12 18L17 13" stroke="black" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                <path d="M7 6L12 11L17 6" stroke="black" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </button>


          </div>

          <div className="flex flex-col sm:flex-row justify-center mt-12 gap-4 sm:gap-6">
            <a href="/" className="w-full sm:w-auto">
              <button className="w-full sm:w-max border border-black-600 py-2 px-6 rounded flex items-center gap-3 sm:gap-6">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M19 12H5" stroke="black" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" />
                  <path d="M12 5L5 12L12 19" stroke="black" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" />
                </svg>
                Return back to homepage
              </button>
            </a>
            <button className="w-full sm:w-max bg-black-600 text-white py-2 px-6 rounded flex items-center gap-3 sm:gap-6" onClick={() => handleClick(session.email)}>
              Proceed to dashboard
            </button>
          </div>

        </div>
      </div>
      {
        showMessage && (
          <div id="alert-additional-content-1" className=" mt-12 p-6 mb-4 rounded-xl bg-purple-50 fixed top-[120px] left-1/2 -translate-x-1/2  w-1/2 " role="alert">
            <div className="flex">
              <svg className="flex-shrink-0 w-12 h-12 me-2" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" fill="#995BF1" viewBox="0 0 20 20">
                <path d="M10 .5a9.5 9.5 0 1 0 9.5 9.5A9.51 9.51 0 0 0 10 .5ZM9.5 4a1.5 1.5 0 1 1 0 3 1.5 1.5 0 0 1 0-3ZM12 15H8a1 1 0 0 1 0-2h1v-3H8a1 1 0 0 1 0-2h2a1 1 0 0 1 1 1v4h1a1 1 0 0 1 0 2Z" />
              </svg>
              <div className="ml-5">
                <h1 className="text-3xl font-semibold text-black-600">Looks like you're a new user!</h1>
                <p className="text-xl mb-6 text-black-600 mt-6">
                  We have sent you an email with login details. Please check your email after clicking the "Login" button below.
                </p>
                <div className="flex gap-4">


                  <button className="w-max border border-black-600   py-2 px-6 rounded flex items-center gap-3"
                    onClick={() => {
                      setShowMessage(false);
                    }}
                  >
                    Dismiss
                  </button>

                  <button className="w-max bg-black-600 text-white py-2 px-6 rounded flex items-center gap-3"
                    onClick={() => {
                      window.location.href = `https://learning.prince2.org/member/login`
                    }}
                  >
                    Login
                    <svg className=" h-4 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M14 5l7 7m0 0l-7 7m7-7H3"></path></svg>

                  </button>

                </div>
              </div>
            </div>
          </div>
        )
      }
    </section>
  );
}


export default function Page() {
  return (
    <Suspense fallback={<div>Loading...</div>}>
      <Success />
    </Suspense>
  );
}
