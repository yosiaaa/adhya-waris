import { type LucideIcon } from "lucide-react";

import {
  InputGroup,
  InputGroupAddon,
  InputGroupInput,
} from "@/components/ui/input-group";

export function InputIcon({
  placeholder,
  icon: Icon,
}: {
  placeholder: string;
  icon: LucideIcon;
}) {
  return (
    <InputGroup className="max-w-xs rounded-xl">
      <InputGroupInput
        className="text-slate-500 text-sm leading-5"
        placeholder={placeholder}
      />
      {Icon && (
        <InputGroupAddon>
          <Icon />
        </InputGroupAddon>
      )}
    </InputGroup>
  );
}
