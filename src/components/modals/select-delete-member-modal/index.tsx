import React, { useState } from "react";

// interface DeleteMemberTransferModalProps {
//   isOpen: boolean;
//   onClose: () => void;
//   defaultEmail?: string;
// }

// const DeleteMemberTransferModal: React.FC<DeleteMemberTransferModalProps> = ({
//   isOpen,
//   onClose,
// }) => {
//   const [transferOption, setTransferOption] = useState<"now" | "later">("now");
//   const [email, setEmail] = useState<string>("");

//   if (!isOpen) return null;

//   const handleNext = (): void => {
//     if (transferOption === "now" && !email) {
//       alert("Please enter an email address");
//       return;
//     }
//     console.log("Transfer option:", transferOption);
//     console.log("Email:", email);
//     onClose();
//   };

//   const handleOverlayClick = (e: React.MouseEvent): void => {
//     if (e.target === e.currentTarget) {
//       onClose();
//     }
//   };

//   return (
//     <div
//       className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50"
//       onClick={handleOverlayClick}
//     >
//       <div className="bg-white rounded-lg p-6 w-full max-w-md mx-4">
//         <div className="flex justify-between items-center mb-4">
//           <h2 className="text-lg font-semibold text-gray-900">Delete member</h2>
//           <button
//             onClick={onClose}
//             className="text-gray-400 hover:text-gray-600"
//           >
//             <svg
//               className="w-5 h-5"
//               fill="none"
//               stroke="currentColor"
//               viewBox="0 0 24 24"
//             >
//               <path
//                 strokeLinecap="round"
//                 strokeLinejoin="round"
//                 strokeWidth={2}
//                 d="M6 18L18 6M6 6l12 12"
//               />
//             </svg>
//           </button>
//         </div>

//         <p className="text-sm text-gray-600 mb-6">
//           Transfer this member's content to another team member?
//         </p>

//         <div className="space-y-4 mb-6">
//           {/* Transfer now option */}
//           <label className="flex items-start space-x-3 cursor-pointer">
//             <input
//               type="radio"
//               name="transferOption"
//               value="now"
//               checked={transferOption === "now"}
//               onChange={() => setTransferOption("now")}
//               className="mt-1 w-4 h-4 text-orange-500 focus:ring-orange-500"
//             />
//             <div className="flex-1">
//               <div className="flex items-center mb-1">
//                 <div className="w-4 h-4 flex items-center justify-center mr-2">
//                   {transferOption === "now" && (
//                     <svg
//                       className="w-3 h-3 text-orange-500"
//                       viewBox="0 0 12 12"
//                       fill="currentColor"
//                     >
//                       <circle cx="6" cy="6" r="6" />
//                     </svg>
//                   )}
//                 </div>
//                 <p className="font-medium text-gray-900">Transfer now</p>
//               </div>
//               <p className="text-sm text-gray-600 mb-3 ml-6">
//                 Multimedia content won't be transferred.
//               </p>
//               {transferOption === "now" && (
//                 <input
//                   type="email"
//                   value={email}
//                   onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
//                     setEmail(e.target.value)
//                   }
//                   placeholder="Enter email address"
//                   className="w-full ml-6 p-2.5 border border-gray-300 rounded-md focus:ring-2 focus:ring-orange-500 focus:border-transparent text-sm"
//                 />
//               )}
//             </div>
//           </label>

//           {/* Transfer later option */}
//           <label className="flex items-start space-x-3 cursor-pointer">
//             <input
//               type="radio"
//               name="transferOption"
//               value="later"
//               checked={transferOption === "later"}
//               onChange={() => setTransferOption("later")}
//               className="mt-1 w-4 h-4 text-orange-500 focus:ring-orange-500"
//             />
//             <div>
//               <div className="flex items-center mb-1">
//                 <div className="w-4 h-4 flex items-center justify-center mr-2">
//                   {transferOption === "later" && (
//                     <svg
//                       className="w-3 h-3 text-orange-500"
//                       viewBox="0 0 12 12"
//                       fill="currentColor"
//                     >
//                       <circle cx="6" cy="6" r="6" />
//                     </svg>
//                   )}
//                 </div>
//                 <p className="font-medium text-gray-900">Transfer later</p>
//               </div>
//               <p className="text-sm text-gray-600 ml-6">
//                 You can transfer content until Aug 11, 2026.
//               </p>
//             </div>
//           </label>
//         </div>

//         <button
//           onClick={handleNext}
//           className="w-full bg-orange-500 text-white py-3 rounded-lg hover:bg-orange-600 transition-colors font-medium"
//         >
//           Next
//         </button>
//       </div>
//     </div>
//   );
// };

// Demo Component
const DemoPage: React.FC = () => {
  const [, setShowModal] = useState<boolean>(false);

  return (
    <div className="p-8">
      <h1 className="text-2xl font-bold mb-6">Delete Member Transfer Modal</h1>

      <button
        className="bg-orange-500 text-white rounded px-6 py-3 hover:bg-orange-600 transition-colors"
        onClick={() => setShowModal(true)}
      >
        Open Delete Member Modal
      </button>

      {/* <DeleteMemberTransferModal
        isOpen={showModal}
        onClose={() => setShowModal(false)}
      /> */}

      <div className="mt-8 p-4 bg-gray-100 rounded-lg">
        <h2 className="text-lg font-semibold mb-3">Usage Example:</h2>
        <pre className="bg-white p-4 rounded text-sm overflow-x-auto">
          {`import { DeleteMemberTransferModal } from './modals';

const [showModal, setShowModal] = useState<boolean>(false);

<DeleteMemberTransferModal 
  isOpen={showModal}
  onClose={() => setShowModal(false)}
  defaultEmail="user@example.com"
/>`}
        </pre>

        <div className="mt-4">
          <h3 className="font-semibold mb-2">Props:</h3>
          <ul className="text-sm space-y-1">
            <li>
              <code className="bg-white px-2 py-1 rounded">
                isOpen: boolean
              </code>{" "}
              - Modal visibility
            </li>
            <li>
              <code className="bg-white px-2 py-1 rounded">
                onClose: () =&gt; void
              </code>{" "}
              - Close handler
            </li>
            <li>
              <code className="bg-white px-2 py-1 rounded">
                defaultEmail?: string
              </code>{" "}
              - Pre-filled email (optional)
            </li>
          </ul>
        </div>

        <div className="mt-4">
          <h3 className="font-semibold mb-2">Features:</h3>
          <ul className="text-sm space-y-1 list-disc list-inside">
            <li>Two transfer options: Transfer now or Transfer later</li>
            <li>
              Conditional email input (only shows when "Transfer now" selected)
            </li>
            <li>Form validation for email field</li>
            <li>Background overlay click to close</li>
            <li>Fully TypeScript typed</li>
          </ul>
        </div>
      </div>
    </div>
  );
};

export default DemoPage;
