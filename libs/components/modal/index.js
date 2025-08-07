import { Dialog, Transition } from '@headlessui/react';
import { useOutsideClick } from '@libs/helpers/useOutsideClick';
import { useRef } from 'react';

export const ModalBg = ({ show, onClose }) => {
  return (
    <Transition
      show={show}
      enter="transition-opacity duration-300"
      enterFrom="opacity-0 z-50 fixed"
      enterTo="opacity-100 z-50 fixed"
      leave="transition-opacity duration-300"
      leaveFrom="opacity-100 z-50 fixed"
      leaveTo="opacity-0 z-50 fixed"
    >
      <div
        onClick={onClose}
        className="z-50 bg-black-rgba fixed inset-0 outline-none focus:outline-none"
      />
    </Transition>
  );
};

export const ModalContent = ({ show, onClose, children, closeX }) => {
  const ref = useRef();
  useOutsideClick(ref, onClose);
  return (
    <Transition 
      show={show}
      enter="transition-opacity duration-300"
      enterFrom="opacity-0 z-50 fixed"
      enterTo="opacity-100 z-50 fixed"
      leave="transition-opacity duration-300"
      leaveFrom="opacity-100 z-50 fixed"
      leaveTo="opacity-0 z-50 fixed"
    >
      <Dialog open={show} onClose={onClose}>
      <div
        style={{ zIndex: 80 }}
        className={`fixed inset-0 flex items-center justify-center`}
      >
      <div
          ref={show ? ref : null}
          className="relative max-h-screen overflow-x-hidden overflow-y-auto hide-scroll rounded-xl bg-white text-blacksy-2"
        >
          {children}
          {closeX && (
            <button
              className="absolute text-blacksy-4 text-xl font-semibold top-3 md:top-3 right-4 md:right-5"
              onClick={onClose}
              type="button"
            >
              X
            </button>
          )}
        </div>
      </div>
      </Dialog>
    </Transition>
  );
};

export const Modal = ({
  show,
  onClose,
  children,
  withHead,
  headTitle,
  closeX,
}) => {
  return (
    <>
      <ModalBg show={show} onClose={onClose} />
      <ModalContent
        show={show}
        onClose={onClose}
        withHead={withHead}
        headTitle={headTitle}
        closeX={closeX}
      >
        {children}
      </ModalContent>
    </>
  );
};
