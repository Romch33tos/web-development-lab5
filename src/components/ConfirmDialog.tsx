import { useEffect, useRef, type MouseEvent } from 'react';

type ConfirmDialogProps = {
  isOpen: boolean;
  title: string;
  onConfirm: () => void;
  onCancel: () => void;
};

export function ConfirmDialog({ isOpen, title, onConfirm, onCancel }: ConfirmDialogProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (isOpen) {
      dialog.showModal();
    } else {
      dialog.close();
    }
  }, [isOpen]);

  function handleBackdropClick(e: MouseEvent<HTMLDialogElement>) {
    if (e.target === dialogRef.current) {
      onCancel();
    }
  }

  return (
    <dialog
      ref={dialogRef}
      className="modal-dialog"
      onCancel={onCancel}
      onClick={handleBackdropClick}
    >
      <div className="alert">
        <p className="alert__title">{title}</p>
        <div className="alert__buttons">
          <button className="alert__btn" type="button" onClick={onCancel}>
            Нет
          </button>
          <button
            className="alert__btn alert__btn--accent"
            type="button"
            onClick={onConfirm}
            autoFocus
          >
            Да
          </button>
        </div>
      </div>
    </dialog>
  );
}
