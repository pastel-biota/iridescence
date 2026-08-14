import {
  type DetailedHTMLProps,
  type FC,
  type InputHTMLAttributes,
  useEffect,
  useRef,
} from "react";

type Props = {
  onCancel: (e: Event) => void;
} & Omit<
  DetailedHTMLProps<InputHTMLAttributes<HTMLInputElement>, HTMLInputElement>,
  "type"
>;

export const InputFile: FC<Props> = ({ onCancel, ...props }) => {
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const input = inputRef.current;
    if (!input) return;

    const handleCancel = (e: Event) => {
      onCancel(e);
    };

    input.addEventListener("cancel", handleCancel);
    return () => {
      input.removeEventListener("cancel", handleCancel);
    };
  }, [onCancel]);

  return <input ref={inputRef} type="file" accept {...props} />;
};
