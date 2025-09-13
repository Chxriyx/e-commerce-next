import React from 'react';
import { Modal, ModalContent, ModalBody, ModalFooter, Button } from "@nextui-org/react";

interface SuccessModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const SuccessModal: React.FC<SuccessModalProps> = ({ isOpen, onClose }) => {
  return (
    <Modal 
      isOpen={isOpen} 
      onClose={onClose}
      classNames={{
        base: "bg-white",
        body: "py-6",
      }}
    >
      <ModalContent>
        {(onClose) => (
          <>
            <ModalBody>
              <div className="flex items-center justify-center">
                <div className="rounded-full bg-green-100 p-4">
                  <svg className="w-12 h-12 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7">
                      <animate
                        attributeName="stroke-dasharray"
                        from="0 100"
                        to="100 100"
                        dur="0.8s"
                        fill="freeze"
                      />
                    </path>
                  </svg>
                </div>
              </div>
              <p className="text-center mt-4 text-lg font-semibold">Form Submitted Successfully!</p>
              <p className="text-center mt-2 text-gray-600">
                We will get back to you shortly. If you have any further questions, feel free to contact us.
              </p>
            </ModalBody>
            <ModalFooter className="justify-center">
              <Button 
                color="primary" 
                onPress={onClose}
                className="bg-black-500 text-white"
              >
                Close
              </Button>
            </ModalFooter>
          </>
        )}
      </ModalContent>
    </Modal>
  );
};

export default SuccessModal;
