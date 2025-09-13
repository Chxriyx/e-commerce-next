import React from "react";

interface IconProps {
  fill?: string;
  size?: number | string;
  height?: number | string;
  width?: number | string;
  [key: string]: any; // This allows additional props
}

export const SearchIcon: React.FC<IconProps> = ({ fill, size, height, width, ...props }) => {
  return (
    <svg width={width || size || 18} height={height || size || 18} viewBox="0 0 18 18" fill={fill || "none"} xmlns="http://www.w3.org/2000/svg">
      <g clipPath="url(#clip0_369_1220)">
        <path d="M7.80586 14.3725C11.4325 14.3725 14.3725 11.4325 14.3725 7.80586C14.3725 4.17922 11.4325 1.23926 7.80586 1.23926C4.17922 1.23926 1.23926 4.17922 1.23926 7.80586C1.23926 11.4325 4.17922 14.3725 7.80586 14.3725Z" stroke="#6D6D6D" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M16.7608 16.7608L12.582 12.582" stroke="#6D6D6D" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
      </g>
      <defs>
        <clipPath id="clip0_369_1220">
          <rect width="18" height="18" fill="white" />
        </clipPath>
      </defs>
    </svg>
  )
}

export const ArrowDown: React.FC<IconProps> = ({ fill, size, height, width, ...props }) => {
  return (
    <svg
      fill="none"
      height={size || height || 24}
      viewBox="0 0 24 24"
      width={size || width || 24}
      xmlns="http://www.w3.org/2000/svg"
      {...props}
    >
      <path
        d="m19.92 8.95-6.52 6.52c-.77.77-2.03.77-2.8 0L4.08 8.95"
        stroke={fill}
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeMiterlimit={10}
        strokeWidth={1.5}
      />
    </svg>
  );
};

// UpArrow
export const UpArrow: React.FC<IconProps> = ({ fill, size, height, width, ...props }) => {
  return (
    <svg
      width={size || width || 24}
      height={size || height || 24}
      viewBox="0 0 28 28"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      {...props}
    >
      <rect width="28" height="28" rx="4" fill="#C0BFF3" />
      <path d="M14 21.7606V6.2395" stroke={fill} stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" />
      <path d="M18.1778 10.4183L13.9991 6.2395L9.82031 10.4183" stroke={fill} stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" />
    </svg>
  );
};

export const ArrowRight: React.FC<IconProps> = ({ fill, size, height, width, ...props }) => {
  return (
    <svg
      fill="none"
      height={size || height || 24}
      viewBox="0 0 24 24"
      width={size || width || 24}
      xmlns="http://www.w3.org/2000/svg"
      {...props}
    >
      <path
        d="M9 18L15 12L9 6"
        stroke={"#252525" || fill}
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeMiterlimit={10}
        strokeWidth={2}
      />
    </svg>
  );
};

export const Phone: React.FC<IconProps> = ({ fill, size, height, width, ...props }) => {
  return (
    <svg
      fill="none"
      height={size || height || 24}
      viewBox="0 0 24 24"
      width={size || width || 24}
      xmlns="http://www.w3.org/2000/svg"
      {...props}
    >
      <path
        d="M16.5001 12.6901V14.9401C16.5009 15.1489 16.4581 15.3557 16.3745 15.5471C16.2908 15.7385 16.168 15.9103 16.0141 16.0515C15.8602 16.1927 15.6785 16.3002 15.4806 16.3671C15.2828 16.434 15.0731 16.4589 14.8651 16.4401C12.5572 16.1893 10.3403 15.4007 8.39257 14.1376C6.58044 12.9861 5.04407 11.4497 3.89257 9.63757C2.62506 7.68098 1.83625 5.45332 1.59007 3.13507C1.57133 2.92767 1.59598 2.71864 1.66245 2.52129C1.72892 2.32394 1.83575 2.14259 1.97615 1.98879C2.11654 1.83499 2.28743 1.7121 2.47792 1.62796C2.6684 1.54382 2.87433 1.50027 3.08257 1.50007H5.33257C5.69655 1.49649 6.04942 1.62538 6.32539 1.86272C6.60137 2.10006 6.78163 2.42966 6.83257 2.79007C6.92754 3.51012 7.10366 4.21712 7.35757 4.89757C7.45848 5.16602 7.48032 5.45776 7.4205 5.73823C7.36069 6.01871 7.22172 6.27616 7.02007 6.48007L6.06757 7.43257C7.13524 9.31023 8.68991 10.8649 10.5676 11.9326L11.5201 10.9801C11.724 10.7784 11.9814 10.6395 12.2619 10.5796C12.5424 10.5198 12.8341 10.5417 13.1026 10.6426C13.783 10.8965 14.49 11.0726 15.2101 11.1676C15.5744 11.219 15.9071 11.4025 16.145 11.6832C16.3828 11.9639 16.5092 12.3223 16.5001 12.6901Z"
        stroke={"#EEEEEE" || fill}
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeMiterlimit={10}
        strokeWidth={2}
      />
    </svg>
  );
};

export const Hamburger: React.FC<IconProps> = ({ fill, size, height, width, ...props }) => {
  return (
    <svg
      fill="none"
      height={size || height || 34}
      viewBox="0 0 34 34"
      width={size || width || 34}
      xmlns="http://www.w3.org/2000/svg"
      {...props}
    >
      <path
        d="M24.0833 14.167H4.25"
        stroke={"black" || fill}
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeMiterlimit={10}
        strokeWidth={2}
      />
      <path
        d="M29.75 8.5H4.25"
        stroke={"black" || fill}
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeMiterlimit={10}
        strokeWidth={2}
      />
      <path
        d="M29.75 19.833H4.25"
        stroke={"black" || fill}
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeMiterlimit={10}
        strokeWidth={2}
      />
      <path
        d="M24.0833 25.5H4.25"
        stroke={"black" || fill}
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeMiterlimit={10}
        strokeWidth={2}
      />
    </svg>
  );
};

export const CloseButton: React.FC<IconProps> = ({ fill, size, height, width, ...props }) => {
  return (
    <svg
      fill="none"
      height={size || height || 24}
      viewBox="0 0 24 24"
      width={size || width || 24}
      xmlns="http://www.w3.org/2000/svg"
      {...props}
    >
      <path
        d="M22.3487 1.65137L1.65088 22.3492"
        stroke={"#000" || fill}
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeMiterlimit={10}
        strokeWidth={2}
      />
      <path
        d="M1.65088 1.65137L22.3487 22.3492"
        stroke={"#000" || fill}
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeMiterlimit={10}
        strokeWidth={2}
      />
    </svg>
  );
};

export const Share: React.FC<IconProps> = ({ fill, size, height, width, ...props }) => {
  return (
    <svg
      fill="none"
      height={size || height || 24}
      viewBox="0 0 24 24"
      width={size || width || 24}
      xmlns="http://www.w3.org/2000/svg"
      {...props}
    >
      <path
        d="M4.79795 14.2834C6.61127 14.2834 8.08126 12.8134 8.08126 11.0001C8.08126 9.18678 6.61127 7.7168 4.79795 7.7168C2.98463 7.7168 1.51465 9.18678 1.51465 11.0001C1.51465 12.8134 2.98463 14.2834 4.79795 14.2834Z"
        stroke={"white" || fill}
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeMiterlimit={10}
        strokeWidth={2}
      />
      <path
        d="M17.2013 20.4846C19.0145 20.4846 20.4846 19.0145 20.4846 17.2013C20.4846 15.388 19.0145 13.918 17.2013 13.918C15.388 13.918 13.918 15.388 13.918 17.2013C13.918 19.0145 15.388 20.4846 17.2013 20.4846Z"
        stroke={"white" || fill}
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeMiterlimit={10}
        strokeWidth={2}
      />
      <path
        d="M17.2013 8.08126C19.0145 8.08126 20.4846 6.61127 20.4846 4.79795C20.4846 2.98463 19.0145 1.51465 17.2013 1.51465C15.388 1.51465 13.918 2.98463 13.918 4.79795C13.918 6.61127 15.388 8.08126 17.2013 8.08126Z"
        stroke={"white" || fill}
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeMiterlimit={10}
        strokeWidth={2}
      />
      <path
        d="M7.73145 9.54014L14.2689 6.25684"
        stroke={"white" || fill}
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeMiterlimit={10}
        strokeWidth={2}
      />
      <path
        d="M7.73145 12.459L14.2689 15.7423"
        stroke={"white" || fill}
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeMiterlimit={10}
        strokeWidth={2}
      />
    </svg>
  );
};

export const CardDownArrow:React.FC<IconProps> = ({fill, size, height, width, ...props}) => {
  return (    
    <svg
      width={size || width || 24}
      height={size || height || 24}
      viewBox="0 0 28 28"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      {...props}
    >
      <rect width="28" height="28" rx="4" fill="#C0BFF3"/>
      <path d="M14 6.23946L14 21.7605" stroke={fill} stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
      <path d="M9.82121 17.5818L14 21.7605L18.1787 17.5818" stroke={fill} stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
    </svg>
  );
};

export const CheckmarkIcon: React.FC<IconProps> = ({ fill, size, height, width, ...props }) => {
  return (
    <svg width={width || size || 18} height={height || size || 18} viewBox="0 0 18 18" fill={fill || "none"} xmlns="http://www.w3.org/2000/svg" {...props}>
      <path
        d="M1.23828 10.8509L4.49819 15.0422C4.60819 15.1851 4.74915 15.3013 4.91046 15.382C5.07177 15.4626 5.24926 15.5057 5.4296 15.5079C5.60703 15.51 5.78269 15.4724 5.94381 15.3982C6.10492 15.3238 6.24744 15.2144 6.361 15.078L16.7617 2.49219"
        stroke="#252525"
        strokeWidth="1.71"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}

export const CheckmarkIconPrimary: React.FC<IconProps> = ({ fill, size, height, width, ...props }) => {
  return (
    <svg width={width || size || 18} height={height || size || 18} viewBox="0 0 18 18" fill={fill || "none"} xmlns="http://www.w3.org/2000/svg" {...props}>
      <path
        d="M1.23828 10.8509L4.49819 15.0422C4.60819 15.1851 4.74915 15.3013 4.91046 15.382C5.07177 15.4626 5.24926 15.5057 5.4296 15.5079C5.60703 15.51 5.78269 15.4724 5.94381 15.3982C6.10492 15.3238 6.24744 15.2144 6.361 15.078L16.7617 2.49219"
        stroke="#8743E4"
        strokeWidth="1.71"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}

export const Days: React.FC<IconProps> = ({ fill, size, height, width, ...props }) => {
  return (
    <svg
      width={width || size || 42}
      height={height || size || 42}
      viewBox="0 0 42 42"
      fill={fill || "none"}
      xmlns="http://www.w3.org/2000/svg"
      {...props}
    >
      <rect width="42" height="42" rx="4" fill="#CABCF6" />
      <path
        d="M9.4717 32.5279C9.12341 32.1797 8.92773 31.7072 8.92773 31.2147V18.2141H33.0716V31.2147C33.0716 31.7072 32.8759 32.1797 32.5276 32.5279C32.1794 32.8761 31.7069 33.0719 31.2144 33.0719H10.785C10.2924 33.0719 9.82 32.8761 9.4717 32.5279Z"
        fill="#E1DAFA"
      />
      <path
        d="M9.4717 12.2578C9.82 11.9095 10.2924 11.7139 10.785 11.7139H31.2144C31.7069 11.7139 32.1794 11.9095 32.5276 12.2578C32.8759 12.6061 33.0716 13.0785 33.0716 13.5711V18.2141H8.92773V13.5711C8.92773 13.0785 9.12341 12.6061 9.4717 12.2578Z"
        fill="white"
      />
      <path
        d="M10.785 11.7139C10.2924 11.7139 9.82 11.9095 9.4717 12.2578C9.12341 12.6061 8.92773 13.0785 8.92773 13.5711V31.2147C8.92773 31.7072 9.12341 32.1797 9.4717 32.5279C9.82 32.8762 10.2924 33.0719 10.785 33.0719H31.2144C31.7069 33.0719 32.1794 32.8762 32.5276 32.5279C32.8759 32.1797 33.0716 31.7072 33.0716 31.2147V13.5711C33.0716 13.0785 32.8759 12.6061 32.5276 12.2578C32.1794 11.9095 31.7069 11.7139 31.2144 11.7139H27.5"
        stroke="#8743E4"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M8.92773 18.2141H33.0716"
        stroke="#8743E4"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M14.5 8.92798V14.4996"
        stroke="#8743E4"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M27.5 8.92798V14.4996"
        stroke="#8743E4"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M14.5 11.7139H23.7861"
        stroke="#8743E4"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
};


export const Certification: React.FC<IconProps> = ({ fill, size, height, width, ...props }) => {
  return (
    <svg
      width={width || size || 42}
      height={height || size || 42}
      viewBox="0 0 42 42"
      fill={fill || "none"}
      xmlns="http://www.w3.org/2000/svg"
      {...props}
    >
      <rect width="42" height="42" rx="4" fill="#CABCF6" />
      <path
        d="M11.1489 32.1308C12.3756 32.1308 13.37 31.1364 13.37 29.9097C13.37 28.683 12.3756 27.6885 11.1489 27.6885C9.92217 27.6885 8.92773 28.683 8.92773 29.9097C8.92773 31.1364 9.92217 32.1308 11.1489 32.1308Z"
        fill="white"
      />
      <path
        d="M20.9997 10.5391L33.0716 15.7695L20.9997 21L8.92773 15.7695L20.9997 10.5391Z"
        fill="#E1DAFA"
      />
      <path
        d="M14.4163 23.8467C14.4163 23.8467 16.4093 26.4842 20.9983 26.4842C25.5873 26.4842 27.5911 23.8467 27.5911 23.8467L27.5898 18.1558H14.4043L14.4163 23.8467Z"
        fill="#E1DAFA"
      />
      <path
        d="M20.9997 10.5391L33.0716 15.7695L20.9997 21L8.92773 15.7695L20.9997 10.5391Z"
        stroke="#8743E4"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M14.4043 18.1558L14.4163 23.8467C14.4163 23.8467 16.4093 26.4842 20.9983 26.4842C25.5873 26.4842 27.5911 23.8467 27.5911 23.8467L27.5898 18.1558"
        stroke="#8743E4"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M11.1484 27.6885V16.7483"
        stroke="#8743E4"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M11.1489 32.1308C12.3756 32.1308 13.37 31.1364 13.37 29.9097C13.37 28.683 12.3756 27.6885 11.1489 27.6885C9.92217 27.6885 8.92773 28.683 8.92773 29.9097C8.92773 31.1364 9.92217 32.1308 11.1489 32.1308Z"
        stroke="#8743E4"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
};


export const Hours: React.FC<IconProps> = ({ fill, size, height, width, ...props }) => {
  return (
    <svg
      width={width || size || 42}
      height={height || size || 42}
      viewBox="0 0 42 42"
      fill={fill || "none"}
      xmlns="http://www.w3.org/2000/svg"
      {...props}
    >
      <rect width="42" height="42" rx="4" fill="#CABCF6" />
      <path
        d="M20.9997 33.0719C27.6669 33.0719 33.0716 27.6672 33.0716 20.9999C33.0716 14.3328 27.6669 8.92798 20.9997 8.92798C14.3325 8.92798 8.92773 14.3328 8.92773 20.9999C8.92773 27.6672 14.3325 33.0719 20.9997 33.0719Z"
        fill="#E1DAFA"
      />
      <path
        d="M20.9997 33.0719C27.6669 33.0719 33.0716 27.6672 33.0716 20.9999C33.0716 14.3328 27.6669 8.92798 20.9997 8.92798C14.3325 8.92798 8.92773 14.3328 8.92773 20.9999C8.92773 27.6672 14.3325 33.0719 20.9997 33.0719Z"
        stroke="#8743E4"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M21 16.3569V21L25.7173 26.4974"
        stroke="#8743E4"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
};


export const Material: React.FC<IconProps> = ({ fill, size, height, width, ...props }) => {
  return (
    <svg
      width={width || size || 42}
      height={height || size || 42}
      viewBox="0 0 42 42"
      fill={fill || "none"}
      xmlns="http://www.w3.org/2000/svg"
      {...props}
    >
      <rect width="42" height="42" rx="4" fill="#CABCF6" />
      <path
        d="M13.571 33.0719H29.3574V27.5002H13.571C12.8321 27.5002 12.1236 27.7938 11.6011 28.3162C11.0787 28.8386 10.7852 29.5472 10.7852 30.2861C10.7852 31.0249 11.0787 31.7335 11.6011 32.256C12.1236 32.7784 12.8321 33.0719 13.571 33.0719Z"
        fill="white"
      />
      <path
        d="M11.6023 28.3174C11.0797 28.8393 10.7858 29.5474 10.7852 30.286V11.6395C10.8045 10.9136 11.1066 10.224 11.6269 9.71749C12.1473 9.21101 12.8448 8.92772 13.571 8.92798H29.3574C29.8499 8.92798 30.3223 9.12365 30.6706 9.47195C31.0189 9.82024 31.2146 10.2926 31.2146 10.7852V25.643C31.2146 26.1355 31.0189 26.6079 30.6706 26.9562C30.3223 27.3045 29.8499 27.5002 29.3574 27.5002H13.571C12.8324 27.5009 12.1243 27.7948 11.6023 28.3174Z"
        fill="#E1DAFA"
      />
      <path
        d="M31.2146 33.0719H13.571C12.8321 33.0719 12.1236 32.7784 11.6011 32.2559C11.0787 31.7335 10.7852 31.0249 10.7852 30.286C10.7852 29.5472 11.0787 28.8386 11.6011 28.3162C12.1236 27.7937 12.8321 27.5002 13.571 27.5002H29.3574C29.8499 27.5002 30.3223 27.3045 30.6706 26.9562C31.0189 26.6079 31.2146 26.1355 31.2146 25.643V10.7852C31.2146 10.2926 31.0189 9.82024 30.6706 9.47195C30.3223 9.12365 29.8499 8.92798 29.3574 8.92798H13.571C12.8448 8.92772 12.1473 9.21101 11.6269 9.71749C11.1066 10.224 10.8045 10.9136 10.7852 11.6395V30.2117"
        stroke="#8743E4"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M29.3574 27.5002V33.0719"
        stroke="#8743E4"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
};


export const Modules: React.FC<IconProps> = ({ fill, size, height, width, ...props }) => {
  return (
    <svg
      width={width || size || 42}
      height={height || size || 42}
      viewBox="0 0 42 42"
      fill={fill || "none"}
      xmlns="http://www.w3.org/2000/svg"
      {...props}
    >
      <rect width="42" height="42" rx="4" fill="#CABCF6" />
      <path
        d="M18.2138 8.92798H8.92773V27.5002H31.2144C31.707 27.5002 32.1794 27.3045 32.5277 26.9562C32.876 26.6079 33.0716 26.1355 33.0716 25.643V8.92798H23.7855C23.0467 8.92798 22.3381 9.22149 21.8156 9.74393C21.2932 10.2664 20.9997 10.975 20.9997 11.7138C20.9997 10.975 20.7062 10.2664 20.1837 9.74393C19.6613 9.22149 18.9527 8.92798 18.2138 8.92798Z"
        fill="#E1DAFA"
      />
      <path
        d="M26.5708 31.2146C27.8022 31.2146 28.9832 30.7254 29.8539 29.8547C30.7247 28.9839 31.2138 27.8029 31.2138 26.5715C31.2138 25.3401 30.7247 24.1591 29.8539 23.2884C28.9832 22.4176 27.8022 21.9285 26.5708 21.9285C25.3394 21.9285 24.1584 22.4176 23.2877 23.2884C22.4169 24.1591 21.9277 25.3401 21.9277 26.5715C21.9277 27.8029 22.4169 28.9839 23.2877 29.8547C24.1584 30.7254 25.3394 31.2146 26.5708 31.2146Z"
        fill="white"
      />
      <path
        d="M26.5708 31.2146C27.8022 31.2146 28.9832 30.7254 29.8539 29.8547C30.7247 28.9839 31.2138 27.8029 31.2138 26.5715C31.2138 25.3401 30.7247 24.1591 29.8539 23.2884C28.9832 22.4176 27.8022 21.9285 26.5708 21.9285C25.3394 21.9285 24.1584 22.4176 23.2877 23.2884C22.4169 24.1591 21.9277 25.3401 21.9277 26.5715C21.9277 27.8029 22.4169 28.9839 23.2877 29.8547C24.1584 30.7254 25.3394 31.2146 26.5708 31.2146Z"
        stroke="#8743E4"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M33.0724 33.0719L29.8594 29.8589"
        stroke="#8743E4"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M20.9997 11.7138C20.9997 10.975 20.7062 10.2664 20.1837 9.74393C19.6613 9.22149 18.9527 8.92798 18.2138 8.92798H8.92773V27.5002H18.2138"
        stroke="#8743E4"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M33.0719 21.9285V8.92798H23.7858C23.047 8.92798 22.3384 9.22149 21.816 9.74393C21.2935 10.2664 21 10.975 21 11.7138"
        stroke="#8743E4"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M21 11.7139V20.0714"
        stroke="#8743E4"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
};


export const Exam: React.FC<IconProps> = ({ fill, size, height, width, ...props }) => {
  return (
    <svg
      width={width || size || 42}
      height={height || size || 42}
      viewBox="0 0 42 42"
      fill={fill || "none"}
      xmlns="http://www.w3.org/2000/svg"
      {...props}
    >
      <rect width="42" height="42" rx="4" fill="#CABCF6" />
      <path
        d="M27.9882 8.96704H15.5875C15.241 8.96662 14.9014 9.06312 14.6069 9.24563L11.3438 11.2774L14.6069 13.3055C14.9014 13.488 15.241 13.5845 15.5875 13.5841H27.9882C28.5889 13.5671 29.1592 13.3165 29.5781 12.8856C29.9969 12.4547 30.2312 11.8774 30.2312 11.2765C30.2312 10.6756 29.9969 10.0983 29.5781 9.66744C29.1592 9.23654 28.5889 8.98594 27.9882 8.9689V8.96704Z"
        fill="white"
      />
      <path
        d="M20.9989 20.1567C19.6115 19.1297 17.5277 17.3337 11.5586 17.3337V30.1931C17.5277 30.1931 19.6115 31.9909 20.9989 33.0161C22.3862 31.9891 24.47 30.1931 30.4391 30.1931V17.3337C24.47 17.3337 22.3862 19.1297 20.9989 20.1567Z"
        fill="#E1DAFA"
      />
      <path
        d="M20.9989 20.1567C19.6115 19.1297 17.5277 17.3337 11.5586 17.3337V30.1931C17.5277 30.1931 19.6115 31.9891 20.9989 33.0161V20.1567Z"
        stroke="#8743E4"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M21 20.1567C22.3892 19.1297 24.4711 17.3337 30.4403 17.3337V30.1931C24.4711 30.1931 22.3892 31.9891 21 33.0161V20.1567Z"
        stroke="#8743E4"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M27.9882 8.96704H15.5875C15.241 8.96662 14.9014 9.06312 14.6069 9.24563L11.3438 11.2774L14.6069 13.3055C14.9014 13.488 15.241 13.5845 15.5875 13.5841H27.9882C28.5889 13.5671 29.1592 13.3165 29.5781 12.8856C29.9969 12.4547 30.2312 11.8774 30.2312 11.2765C30.2312 10.6756 29.9969 10.0983 29.5781 9.66744C29.1592 9.23654 28.5889 8.98594 27.9882 8.9689V8.96704Z"
        stroke="#8743E4"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M24.6875 9.06738V13.5841"
        stroke="#8743E4"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
};


export const Training: React.FC<IconProps> = ({ fill, size, height, width, ...props }) => {
  return (
    <svg
      width={width || size || 42}
      height={height || size || 42}
      viewBox="0 0 42 42"
      fill={fill || "none"}
      xmlns="http://www.w3.org/2000/svg"
      {...props}
    >
      <rect width="42" height="42" rx="4" fill="#CABCF6" />
      <path
        d="M10.5807 27.593C14.5901 28.1368 18.2793 30.0768 20.9997 33.0718C23.7201 30.0768 27.4094 28.1368 31.4187 27.593C31.8751 27.5425 32.2966 27.3248 32.6018 26.9818C32.9071 26.6388 33.0744 26.1949 33.0717 25.7358V10.7852C33.0716 10.5193 33.0145 10.2566 32.9042 10.0147C32.7939 9.77285 32.6329 9.55749 32.4322 9.38318C32.2315 9.20887 31.9957 9.07969 31.7407 9.00435C31.4858 8.92902 31.2176 8.9093 30.9544 8.94651C27.1206 9.58281 23.6133 11.4935 20.9997 14.3696C18.3861 11.4935 14.8789 9.58281 11.045 8.94651C10.7818 8.9093 10.5136 8.92902 10.2587 9.00435C10.0038 9.07969 9.76795 9.20887 9.56723 9.38318C9.36652 9.55749 9.20556 9.77285 9.09524 10.0147C8.98492 10.2566 8.92781 10.5193 8.92777 10.7852V25.7358C8.92498 26.1949 9.09237 26.6388 9.39762 26.9818C9.70287 27.3248 10.1243 27.5425 10.5807 27.593Z"
        fill="#E1DAFA"
      />
      <path
        d="M20.9997 33.0718C18.2793 30.0768 14.5901 28.1368 10.5807 27.593C10.1243 27.5425 9.70287 27.3248 9.39762 26.9818C9.09237 26.6388 8.92498 26.1949 8.92777 25.7358V10.7852C8.92781 10.5193 8.98492 10.2566 9.09524 10.0147C9.20556 9.77285 9.36652 9.55749 9.56724 9.38318C9.76795 9.20887 10.0038 9.07969 10.2587 9.00435C10.5136 8.92902 10.7818 8.9093 11.045 8.94651C14.8789 9.58281 18.3861 11.4935 20.9997 14.3696V33.0718Z"
        stroke="#8743E4"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M21 33.0718C23.7204 30.0768 27.4097 28.1368 31.419 27.593C31.8754 27.5425 32.2968 27.3248 32.6021 26.9818C32.9073 26.6388 33.0747 26.1949 33.0719 25.7358V10.7852C33.0719 10.5193 33.0148 10.2566 32.9045 10.0147C32.7942 9.77285 32.6332 9.55749 32.4325 9.38318C32.2318 9.20887 31.996 9.07969 31.741 9.00435C31.4861 8.92902 31.2179 8.9093 30.9547 8.94651C27.1209 9.58281 23.6136 11.4935 21 14.3696V33.0718Z"
        stroke="#8743E4"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
};

export const OfficalExam: React.FC<IconProps> = ({ fill, size, height, width, ...props }) => {
  return (
    <svg
      width={width || size || 42}
      height={height || size || 42}
      viewBox="0 0 42 42"
      fill={fill || "none"}
      xmlns="http://www.w3.org/2000/svg"
      {...props}
    >
      <rect width="42" height="42" rx="4" fill="#CABCF6" />
      <path
        d="M9.34378 24.9189C9.61392 25.2229 9.98708 25.4161 10.3913 25.4612C13.0281 25.8185 15.5254 26.8603 17.6344 28.4829C17.9687 28.806 18.8342 29.4505 19.6124 29.4561C20.3924 29.4561 21.2616 28.806 21.5996 28.4829C23.7109 26.8606 26.2099 25.8189 28.8483 25.4612C29.2528 25.4166 29.6264 25.2238 29.8971 24.9199C30.1677 24.616 30.3161 24.2226 30.3137 23.8157V10.5737C30.3136 10.3382 30.263 10.1054 30.1652 9.89118C30.0675 9.67692 29.9249 9.48615 29.747 9.33174C29.5692 9.17733 29.3603 9.0629 29.1345 8.99616C28.9086 8.92942 28.6711 8.91195 28.4379 8.94491C25.0419 9.5081 21.9351 11.2002 19.6198 13.7477C17.3047 11.2013 14.1987 9.50985 10.8036 8.94676C10.5704 8.9138 10.3328 8.93128 10.107 8.99802C9.88112 9.06475 9.67223 9.17919 9.4944 9.3336C9.31658 9.488 9.17397 9.67878 9.07622 9.89304C8.97846 10.1073 8.92784 10.34 8.92776 10.5755V23.8175C8.92541 24.224 9.0736 24.617 9.34378 24.9207V24.9189Z"
        fill="#E1DAFA"
      />
      <path
        d="M20.9414 34.0006V23.3215C20.9414 22.7058 21.186 22.1153 21.6214 21.68C22.0567 21.2446 22.6472 21 23.2629 21C23.8786 21 24.4691 21.2446 24.9045 21.68C25.3399 22.1153 25.5845 22.7058 25.5845 23.3215V28.4289H29.2989C30.284 28.4289 31.2288 28.8202 31.9254 29.5168C32.622 30.2134 33.0134 31.1582 33.0134 32.1433V34.0006"
        fill="white"
      />
      <path
        d="M20.9414 33.0719V23.3215C20.9414 22.7058 21.186 22.1153 21.6214 21.68C22.0567 21.2446 22.6472 21 23.2629 21C23.8786 21 24.4691 21.2446 24.9045 21.68C25.3399 22.1153 25.5845 22.7058 25.5845 23.3215V28.4289H29.2989C30.284 28.4289 31.2288 28.8202 31.9254 29.5168C32.622 30.2134 33.0134 31.1582 33.0134 32.1433V33.0719"
        stroke="#8743E4"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M19.6198 13.7478C17.3047 11.2014 14.1987 9.50994 10.8036 8.94686C10.5704 8.9139 10.3328 8.93138 10.107 8.99811C9.88112 9.06485 9.67223 9.17929 9.49441 9.33369C9.31658 9.4881 9.17398 9.67888 9.07622 9.89314C8.97847 10.1074 8.92784 10.3401 8.92777 10.5756V23.8176C8.92527 24.2243 9.07343 24.6174 9.34368 24.9213C9.61392 25.2251 9.98711 25.4182 10.3913 25.4631C13.0281 25.8204 15.5254 26.8623 17.6344 28.4848"
        stroke="#8743E4"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M19.6211 18.8791V13.7476"
        stroke="#8743E4"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M28.8477 25.4612C29.2522 25.4166 29.6258 25.2238 29.8964 24.9199C30.167 24.616 30.3155 24.2226 30.313 23.8157V10.5737C30.313 10.3382 30.2623 10.1054 30.1646 9.89118C30.0668 9.67692 29.9242 9.48615 29.7464 9.33174C29.5686 9.17733 29.3597 9.0629 29.1338 8.99616C28.908 8.92942 28.6704 8.91195 28.4372 8.94491C25.0413 9.50823 21.9345 11.2003 19.6191 13.7477"
        stroke="#8743E4"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
};

export const Live: React.FC<IconProps> = ({ fill, size, height, width, ...props }) => {
  return (
    <svg
      width={width || size || 42}
      height={height || size || 42}
      viewBox="0 0 42 42"
      fill={fill || "none"}
      xmlns="http://www.w3.org/2000/svg"
      {...props}
    >
      <rect width="42" height="42" rx="4" fill="#CABCF6" />
      <path
        d="M17.3105 24.2767V17.7232C17.3105 16.9662 18.1917 16.4877 18.9086 16.8554L25.2992 20.1321C26.0369 20.5104 26.0369 21.4896 25.2992 21.8678L18.9086 25.1446C18.1917 25.5122 17.3105 25.0337 17.3105 24.2767Z"
        fill="white"
        stroke="#8743E4"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M9.13154 19.4009C9.07178 19.8855 9.04102 20.3791 9.04102 20.8799C9.04102 21.3807 9.07178 21.8743 9.13154 22.3589"
        stroke="#8743E4"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M13.7852 11.3403C14.175 11.0463 14.5871 10.7728 15.0208 10.5224C15.4545 10.2721 15.8973 10.0519 16.3469 9.86133"
        stroke="#8743E4"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M9.98242 16.2258C10.173 15.7762 10.3931 15.3334 10.6435 14.8997C10.8939 14.466 11.1674 14.0539 11.4614 13.6641"
        stroke="#8743E4"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M21.0233 8.92822C27.6155 8.92822 32.9595 14.333 32.9595 21.0002C32.9595 27.6674 27.6155 33.0721 21.0233 33.0721C16.4806 33.0721 12.5307 30.5056 10.5137 26.728"
        stroke="#8743E4"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
};


export const Facebook: React.FC<IconProps> = ({ size, height, width, ...props }) => {
  return (
    <svg
      width={width || size || 24}
      height={height || size || 24}
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      xmlnsXlink="http://www.w3.org/1999/xlink"
      {...props}
    >
      <rect width="24" height="24" fill="url(#pattern0_1426_2605)" />
      <defs>
        <pattern id="pattern0_1426_2605" patternContentUnits="objectBoundingBox" width="1" height="1">
          <use xlinkHref="#image0_1426_2605" transform="scale(0.0104167)" />
        </pattern>
        <image
          id="image0_1426_2605"
          width="96"
          height="96"
          xlinkHref="data:image/png;base64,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"
        />
      </defs>
    </svg>
  );
};


export const Search: React.FC<IconProps> = ({ fill, size, height, width, ...props }) => {
  return (
    <svg
      fill="none"
      height={size || height || 24}
      viewBox="0 0 24 24"
      width={size || width || 24}
      xmlns="http://www.w3.org/2000/svg"
      {...props}
    >
      <g clipPath="url(#clip0_1804_2317)">
        <path
          d="M10.4077 19.1649C15.2439 19.1649 19.1644 15.2444 19.1644 10.4082C19.1644 5.57191 15.2439 1.65137 10.4077 1.65137C5.57142 1.65137 1.65088 5.57191 1.65088 10.4082C1.65088 15.2444 5.57142 19.1649 10.4077 19.1649Z"
          stroke={fill || "#252525"}
          strokeWidth="1.71"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M22.3489 22.3489L16.7764 16.7764"
          stroke={fill || "#252525"}
          strokeWidth="1.71"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </g>
      <defs>
        <clipPath id="clip0_1804_2317">
          <rect width="24" height="24" fill="white" />
        </clipPath>
      </defs>
    </svg>
  );
};

export const Arrow: React.FC<IconProps> = ({ fill, size, height, width, ...props }) => {
  return (
    <svg
      fill="none"
      height={size || height || 24}
      viewBox="0 0 24 24"
      width={size || width || 24}
      xmlns="http://www.w3.org/2000/svg"
      {...props}
    >
      <path
        d="M14 8L18 12L14 16"
        stroke={fill || "black"}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M5 12L18 12"
        stroke={fill || "black"}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
};
